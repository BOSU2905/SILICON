import { memo, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SpecimenDiagnostics } from './annotationTypes';
import { releaseGltfMount, retainGltfMount } from './webglUtils';
import { resolvePublicUrl } from '../../utils/publicUrl';

export const GPU_PCB_MODEL_URL = resolvePublicUrl('media/ch04/gpu-architecture-pcb-opt.glb');

// Subtle showcase tilt presenting the horizontal PCB substrate (+Y up, -X I/O left, +Z PCIe front)
const PCB_SHOWCASE_TILT_QUAT = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(
    THREE.MathUtils.degToRad(16),
    0,
    THREE.MathUtils.degToRad(-3.5),
    'XYZ',
  ),
);

const PCB_TRACKED_GROUPS = [
  'Plane_1_Mat_1_0',
  'Plane_1_2_Mat_1_1_0',
  'Cube_72_Mat_2_0',
  'Cube_999_107_OctGlossy4_0',
  'Cylinder_30_OctUniversal5_0',
  'Boole_1_OctGlossy1_0',
  'Boole_OctUniversal3_1_0',
] as const;

function applyPcbDarkroomRefinement(scene: THREE.Object3D): void {
  scene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) {
      return;
    }
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of materials) {
      if (!(mat instanceof THREE.MeshStandardMaterial) || mat.userData.siliconPcbTuned) {
        continue;
      }

      if (mat.name === 'Mat_1_1') {
        // Polished central silicon die wafer
        mat.metalness = 0.22;
        mat.roughness = 0.16;
        mat.envMapIntensity = 0.96;
      } else if (mat.name === 'material' || mat.name === 'Mat_1') {
        // Textured PCB substrate & copper/silkscreen layers
        mat.envMapIntensity = 0.72;
      } else if (mat.metalness >= 0.5) {
        // Satin darkroom clamp for ultra-gloss Octane metals (I/O plate, caps, package ring)
        mat.roughness = Math.max(mat.roughness, mat.name === 'Mat_2' ? 0.24 : 0.28);
        mat.envMapIntensity = 0.74;
      } else {
        // Matte black epoxy IC packages, ferrite inductors, and headers
        mat.roughness = Math.max(mat.roughness, 0.34);
        mat.envMapIntensity = 0.65;
      }

      for (const tex of [mat.map, mat.roughnessMap, mat.metalnessMap]) {
        if (tex) {
          tex.anisotropy = 8;
        }
      }

      mat.userData.siliconPcbTuned = true;
      mat.needsUpdate = true;
    }
  });
}

interface GpuPcbModelProps {
  readonly modelUrl: string;
  readonly onDiagnostics: (diag: SpecimenDiagnostics) => void;
}

export const GpuPcbModel = memo(function GpuPcbModel({
  modelUrl,
  onDiagnostics,
}: GpuPcbModelProps) {
  // useDraco = false, useMeshOpt = true (local bundled decoder)
  const gltf = useGLTF(modelUrl, false, true);
  const { gl, scene, camera, invalidate } = useThree();
  const centerOffsetGroupRef = useRef<THREE.Group>(null);
  const orientedGroupRef = useRef<THREE.Group>(null);
  const compiledSceneUrlRef = useRef<string | null>(null);

  const onDiagnosticsRef = useRef(onDiagnostics);
  onDiagnosticsRef.current = onDiagnostics;

  const presentNodes = useMemo(() => {
    const found: string[] = [];
    for (const name of PCB_TRACKED_GROUPS) {
      if (gltf.scene.getObjectByName(name)) {
        found.push(name);
      }
    }
    return found;
  }, [gltf]);

  useLayoutEffect(() => {
    applyPcbDarkroomRefinement(gltf.scene);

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

    if (compiledSceneUrlRef.current !== modelUrl) {
      compiledSceneUrlRef.current = modelUrl;
      gl.compile(scene, camera);
    }

    invalidate();

    const rafId = requestAnimationFrame(() => {
      onDiagnosticsRef.current({
        ready: true,
        presentNodes,
        fanNodes: [],
        animationNames: [],
        animationDurationSec: 0,
        boundsSize: [+sizeVec.x.toFixed(3), +sizeVec.y.toFixed(3), +sizeVec.z.toFixed(3)],
        centerDistanceFromOrigin: +verifyCenter.length().toFixed(4),
        memoryGeometries: gl.info.memory.geometries,
        memoryTextures: gl.info.memory.textures,
      });
    });

    return () => cancelAnimationFrame(rafId);
  }, [gltf, gl, scene, camera, modelUrl, invalidate, presentNodes]);

  useEffect(() => {
    retainGltfMount(modelUrl);
    invalidate();

    return () => {
      releaseGltfMount(modelUrl, gltf.scene, (url) => useGLTF.clear(url));
    };
  }, [gltf, modelUrl, invalidate]);

  return (
    <group ref={centerOffsetGroupRef}>
      <group ref={orientedGroupRef} quaternion={PCB_SHOWCASE_TILT_QUAT}>
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
});
