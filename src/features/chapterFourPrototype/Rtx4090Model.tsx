import { memo, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SpecimenDiagnostics } from './annotationTypes';
import { releaseGltfMount, retainGltfMount } from './webglUtils';
import { resolvePublicUrl } from '../../utils/publicUrl';

export const RTX_4090_MODEL_URL = resolvePublicUrl('media/ch04/rtx-4090-fe-opt.glb');

export function preloadRtx4090Model(): void {
  useGLTF.preload(RTX_4090_MODEL_URL, false, true);
}

// Level horizontal PC orientation:
// -X = I/O bracket, +X = Fan_Back flow-through, +Y = Backplate (RTX 4090 upright),
// +Z = GEFORCE RTX spine & 12VHPWR upright, -Z = PCIe fingers, -Y = Intake Fan_Front.
const LEVEL_HORIZONTAL_QUAT = new THREE.Quaternion().setFromRotationMatrix(
  new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 0, 1),
  ),
);

// Subtle cinematic pitch (+22° forward toward viewer) and editorial roll (-4.5°).
const SHOWCASE_TILT_QUAT = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(
    THREE.MathUtils.degToRad(22),
    0,
    THREE.MathUtils.degToRad(-4.5),
    'XYZ',
  ),
);

export const REST_ORIENTATION_QUAT = SHOWCASE_TILT_QUAT.clone().multiply(LEVEL_HORIZONTAL_QUAT);

export const NORMALIZED_TARGET_WIDTH = 2.16;
const RAW_MAX_AXIS_EXTENT = 318.88782;
const NORMALIZED_SCALE = NORMALIZED_TARGET_WIDTH / RAW_MAX_AXIS_EXTENT;
export const FAN_ANIMATION_TIME_SCALE = 0.22;

function applySatinMetalRefinement(scene: THREE.Object3D): void {
  scene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) {
      return;
    }
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of materials) {
      if (!(mat instanceof THREE.MeshStandardMaterial) || mat.userData.siliconSatinTuned) {
        continue;
      }
      const isRadiator = mat.name.startsWith('radiator_');
      if (isRadiator) {
        mat.metalness = 0.78;
        mat.roughness = 1.0;
        mat.envMapIntensity = 0.62;
        mat.customProgramCacheKey = () => 'silicon-satin-radiator-v1';
        mat.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <roughnessmap_fragment>',
            '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.64, 0.48);',
          );
        };
      } else if (mat.name === 'main_material') {
        mat.metalness = 0.88;
        mat.roughness = 1.0;
        mat.envMapIntensity = 0.78;
        mat.customProgramCacheKey = () => 'silicon-satin-main-v1';
        mat.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <roughnessmap_fragment>',
            '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.50, 0.34);',
          );
        };
      }
      mat.userData.siliconSatinTuned = true;
      mat.needsUpdate = true;
    }
  });
}

const TRACKED_COMPONENTS = [
  'Fan_Front',
  'Fan_Back',
  'Metal_Case',
  'Plastic_Cover',
  'Radiator',
  'IO_Plate',
  'Ports',
  'Pin_Connector',
  'Fan_Holders',
  'VRM',
  'PCB',
] as const;

export type Rtx4090Diagnostics = SpecimenDiagnostics;

interface Rtx4090ModelProps {
  readonly modelUrl: string;
  readonly fanAnimationActive: boolean;
  readonly reducedMotion: boolean;
  readonly onDiagnostics: (diag: SpecimenDiagnostics) => void;
}

export const Rtx4090Model = memo(function Rtx4090Model({
  modelUrl,
  fanAnimationActive,
  reducedMotion,
  onDiagnostics,
}: Rtx4090ModelProps) {
  // useDraco = false (no external Draco CDN), useMeshOpt = true (bundled decoder)
  const gltf = useGLTF(modelUrl, false, true);
  const { gl, scene, camera, invalidate } = useThree();
  const centerOffsetGroupRef = useRef<THREE.Group>(null);
  const orientedGroupRef = useRef<THREE.Group>(null);
  const compiledSceneUrlRef = useRef<string | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionRef = useRef<THREE.AnimationAction | null>(null);
  const fanActiveRef = useRef(fanAnimationActive && !reducedMotion);
  fanActiveRef.current = fanAnimationActive && !reducedMotion;

  const onDiagnosticsRef = useRef(onDiagnostics);
  onDiagnosticsRef.current = onDiagnostics;

  const trackedSummary = useMemo(() => {
    const present: string[] = [];
    const fans: string[] = [];
    for (const name of TRACKED_COMPONENTS) {
      const obj = gltf.scene.getObjectByName(name);
      if (obj) {
        present.push(name);
        if (name === 'Fan_Front' || name === 'Fan_Back') {
          fans.push(name);
        }
      }
    }
    const animationNames = gltf.animations.map((clip) => clip.name);
    const animationDurationSec = gltf.animations[0] ? +gltf.animations[0].duration.toFixed(2) : 0;
    return { present, fans, animationNames, animationDurationSec };
  }, [gltf]);

  // Tune runtime satin metals and center once deterministically on GLTF scene load.
  useLayoutEffect(() => {
    applySatinMetalRefinement(gltf.scene);

    const offsetGroup = centerOffsetGroupRef.current;
    const orientedGroup = orientedGroupRef.current;
    if (!offsetGroup || !orientedGroup) {
      return;
    }

    offsetGroup.position.set(0, 0, 0);
    offsetGroup.updateWorldMatrix(true, true);

    const box = new THREE.Box3().setFromObject(orientedGroup);
    const sizeVec = new THREE.Vector3();
    const centerVec = new THREE.Vector3();
    box.getSize(sizeVec);
    box.getCenter(centerVec);

    offsetGroup.position.set(-centerVec.x, -centerVec.y, -centerVec.z);
    offsetGroup.updateWorldMatrix(true, true);

    const verifyBox = new THREE.Box3().setFromObject(offsetGroup);
    const verifyCenter = new THREE.Vector3();
    verifyBox.getCenter(verifyCenter);

    // Precompile PBR satin shaders once behind darkroom/curtain to prevent mid-transition stalls
    if (compiledSceneUrlRef.current !== modelUrl) {
      compiledSceneUrlRef.current = modelUrl;
      gl.compile(scene, camera);
    }

    invalidate();

    const rafId = requestAnimationFrame(() => {
      onDiagnosticsRef.current({
        ready: true,
        presentNodes: trackedSummary.present,
        fanNodes: trackedSummary.fans,
        animationNames: trackedSummary.animationNames,
        animationDurationSec: trackedSummary.animationDurationSec,
        boundsSize: [+sizeVec.x.toFixed(3), +sizeVec.y.toFixed(3), +sizeVec.z.toFixed(3)],
        centerDistanceFromOrigin: +verifyCenter.length().toFixed(4),
        memoryGeometries: gl.info.memory.geometries,
        memoryTextures: gl.info.memory.textures,
      });
    });

    return () => cancelAnimationFrame(rafId);
  }, [gltf, gl, scene, camera, modelUrl, invalidate, trackedSummary]);

  // StrictMode-safe animation mixer and true-unmount GPU disposal
  useEffect(() => {
    retainGltfMount(modelUrl);

    const mixer = new THREE.AnimationMixer(gltf.scene);
    mixerRef.current = mixer;

    if (gltf.animations.length > 0) {
      const action = mixer.clipAction(gltf.animations[0]);
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.timeScale = FAN_ANIMATION_TIME_SCALE;
      actionRef.current = action;
      if (fanActiveRef.current) {
        action.paused = false;
        action.play();
      } else {
        action.paused = true;
      }
    }

    invalidate();

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(gltf.scene);
      mixerRef.current = null;
      actionRef.current = null;
      releaseGltfMount(modelUrl, gltf.scene, (url) => useGLTF.clear(url));
    };
  }, [gltf, modelUrl, invalidate]);

  useEffect(() => {
    const action = actionRef.current;
    if (!action) {
      return;
    }
    if (fanAnimationActive && !reducedMotion) {
      action.paused = false;
      action.play();
    } else {
      action.paused = true;
    }
    invalidate();
  }, [fanAnimationActive, reducedMotion, invalidate]);

  useFrame((_, delta) => {
    if (fanActiveRef.current && mixerRef.current) {
      mixerRef.current.update(Math.min(delta, 0.05));
      invalidate();
    }
  });

  return (
    <group ref={centerOffsetGroupRef}>
      <group ref={orientedGroupRef} quaternion={REST_ORIENTATION_QUAT} scale={NORMALIZED_SCALE}>
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
});
