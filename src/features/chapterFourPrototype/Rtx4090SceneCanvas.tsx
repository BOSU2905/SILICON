import { Suspense, memo, useEffect, useRef, type MutableRefObject } from 'react';
import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { gsap } from '../../motion/gsapSetup';
import type {
  AnnotationProjectionFrame,
  HardwareSpecimenConfig,
  ProjectedAnnotationPoint,
  ProjectedProductBounds,
  ScreenRect,
  SpecimenDiagnostics,
} from './annotationTypes';
import { GpuPcbModel } from './GpuPcbModel';
import { GroundingContactShadow } from './GroundingContactShadow';
import {
  getOrBuildMeshBvhEntry,
  raycastMeshesClosestHitBvh,
  type MeshBvhEntry,
} from './meshOcclusionBvh';
import { Rtx4090Model } from './Rtx4090Model';
import { SiliconPipeline3D } from './silicon/SiliconPipeline3D';
import type { SiliconStoryRuntimeState } from './silicon/siliconGuidedStory';
import { StudioDarkroomEnvironment } from './StudioDarkroomEnvironment';

export interface CameraTelemetry {
  readonly distance: number;
  readonly azimuthDeg: number;
  readonly polarDeg: number;
  readonly elevationDeg: number;
}

export interface ResetAnimationOptions {
  readonly immediate?: boolean;
  readonly onStart?: () => void;
  readonly onComplete?: () => void;
}

export interface CameraMotionOptions {
  readonly duration?: number;
  readonly ease?: string;
  readonly immediate?: boolean;
  readonly clearanceBoost?: number;
  readonly onStart?: () => void;
  readonly onComplete?: () => void;
}

export interface SceneRigController {
  setIntroCameraPose: (
    pos: readonly [number, number, number],
    target: readonly [number, number, number],
  ) => void;
  setLightingScale: (
    envIntensity: number,
    keyIntensity: number,
    rimIntensity: number,
    counterRimIntensity?: number,
    shadowOpacity?: number,
  ) => void;
  setSpecimenTransform: (scale: number, yOffset: number) => void;
  resetCamera: () => void;
  animateResetToHero: (options?: ResetAnimationOptions) => void;
  animateCameraTo: (
    pos: readonly [number, number, number],
    target: readonly [number, number, number],
    options?: CameraMotionOptions,
  ) => void;
  cancelResetAnimation: () => void;
  invalidateFrame: () => void;
  forceProjectAnnotations: () => void;
  setHighlightedNodes: (nodeNames: readonly string[], immediate?: boolean) => void;
  clearHighlightedNodes: (immediate?: boolean) => void;
  getMemoryStats: () => { readonly geometries: number; readonly textures: number };
}

interface Rtx4090SceneCanvasProps {
  readonly specimen: HardwareSpecimenConfig | null;
  readonly modelReady: boolean;
  readonly hasActiveAnnotation: boolean;
  readonly controlsEnabled: boolean;
  readonly siliconMode?: boolean;
  readonly siliconStoryRef?: MutableRefObject<SiliconStoryRuntimeState>;
  readonly fanAnimationActive: boolean;
  readonly reducedMotion: boolean;
  readonly controllerRef: MutableRefObject<SceneRigController | null>;
  readonly onDiagnostics: (diag: SpecimenDiagnostics) => void;
  readonly onProjectAnnotations: (frame: AnnotationProjectionFrame) => void;
  readonly onCameraChange: (telemetry: CameraTelemetry) => void;
  readonly onContextLost: () => void;
}

export const INTRO_START_CAMERA_POS = [2.15, 1.92, 4.35] as const;
export const HERO_CAMERA_POS = [1.45, 1.45, 3.18] as const;
export const HERO_CAMERA_TARGET = [0, 0, 0] as const;
export const FAN_PORTAL_TARGET = [0.668, 0.072, 0.137] as const;
export const FAN_PORTAL_CAMERA_POS = [0.75, 1.24, 0.78] as const;

export const MIN_ZOOM_DISTANCE = 1.25;
export const MAX_ZOOM_DISTANCE = 6.8;

const BASE_HEMI_INTENSITY = 0.36;
export const BASE_KEY_INTENSITY = 1.24;
export const BASE_RIM_INTENSITY = 1.08;
export const BASE_COUNTER_RIM_INTENSITY = 0.56;
export const BASE_SHADOW_OPACITY = 0.88;

const DARK_DIM_COLOR = new THREE.Color('#090a0e');
const SUBTLE_LIFT_COLOR = new THREE.Color('#d8ddd4');

interface HighlightMaterialEntry {
  readonly mesh: THREE.Mesh;
  readonly orig: THREE.Material | THREE.Material[];
  readonly mat: THREE.MeshStandardMaterial;
  readonly didClone: boolean;
  readonly baseColor: THREE.Color;
  readonly baseEmissive: THREE.Color;
  readonly baseEmissiveIntensity: number;
  readonly baseEnvMapIntensity: number;
  readonly hasEmissiveMap: boolean;
  startColor: THREE.Color;
  targetColor: THREE.Color;
  startEmissive: THREE.Color;
  targetEmissive: THREE.Color;
  startEmissiveInt: number;
  targetEmissiveInt: number;
  startEnvInt: number;
  targetEnvInt: number;
}

const DPR_RANGE: [number, number] = [1, 1.75];
const CANVAS_CAMERA_CONFIG = {
  position: [HERO_CAMERA_POS[0], HERO_CAMERA_POS[1], HERO_CAMERA_POS[2]] as [number, number, number],
  fov: 34,
  near: 0.05,
  far: 100,
};
const CANVAS_GL_CONFIG: THREE.WebGLRendererParameters = {
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
};
const KEY_LIGHT_POS: [number, number, number] = [3.2, 5.6, 4.4];
const RIM_LIGHT_POS: [number, number, number] = [-4.6, 2.8, -4.4];
const COUNTER_RIM_LIGHT_POS: [number, number, number] = [4.4, 0.6, 3.4];

let canvasMountCounter = 0;

export function getCanvasMountCount(): number {
  return canvasMountCounter;
}

interface SceneRigBridgeProps {
  readonly specimen: HardwareSpecimenConfig | null;
  readonly modelReady: boolean;
  readonly hasActiveAnnotation: boolean;
  readonly controlsEnabled: boolean;
  readonly siliconMode: boolean;
  readonly reducedMotion: boolean;
  readonly controllerRef: MutableRefObject<SceneRigController | null>;
  readonly specimenGroupRef: MutableRefObject<THREE.Group | null>;
  readonly hemiLightRef: MutableRefObject<THREE.HemisphereLight | null>;
  readonly keyLightRef: MutableRefObject<THREE.DirectionalLight | null>;
  readonly rimLightRef: MutableRefObject<THREE.DirectionalLight | null>;
  readonly counterRimLightRef: MutableRefObject<THREE.DirectionalLight | null>;
  readonly shadowMatRef: MutableRefObject<THREE.MeshBasicMaterial | null>;
  readonly onProjectAnnotations: (frame: AnnotationProjectionFrame) => void;
  readonly onCameraChange: (telemetry: CameraTelemetry) => void;
}

const SceneRigBridge = memo(function SceneRigBridge({
  specimen,
  modelReady,
  hasActiveAnnotation,
  controlsEnabled,
  siliconMode,
  reducedMotion,
  controllerRef,
  specimenGroupRef,
  hemiLightRef,
  keyLightRef,
  rimLightRef,
  counterRimLightRef,
  shadowMatRef,
  onProjectAnnotations,
  onCameraChange,
}: SceneRigBridgeProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, scene, gl, size, invalidate } = useThree();

  const specimenRef = useRef(specimen);
  specimenRef.current = specimen;

  const modelReadyRef = useRef(modelReady);
  modelReadyRef.current = modelReady;

  const hasActiveAnnotationRef = useRef(hasActiveAnnotation);
  hasActiveAnnotationRef.current = hasActiveAnnotation;

  const onProjectRef = useRef(onProjectAnnotations);
  onProjectRef.current = onProjectAnnotations;

  const onCameraChangeRef = useRef(onCameraChange);
  onCameraChangeRef.current = onCameraChange;

  const controlsEnabledRef = useRef(controlsEnabled);
  controlsEnabledRef.current = controlsEnabled;

  const siliconModeRef = useRef(siliconMode);
  siliconModeRef.current = siliconMode;

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const cameraTweenRef = useRef<gsap.core.Tween | null>(null);
  const isResettingRef = useRef(false);

  const highlightTweenRef = useRef<gsap.core.Tween | null>(null);
  const highlightEntriesRef = useRef<HighlightMaterialEntry[]>([]);
  const highlightEntriesSpecimenRef = useRef<string | null>(null);

  // Coordinated GSAP camera-distance zoom state (zero React state updates, zero per-frame allocations)
  const zoomTweenRef = useRef<gsap.core.Tween | null>(null);
  const zoomTargetDistRef = useRef<number | null>(null);
  const zoomProxyRef = useRef({ dist: 0 });
  const zoomDirScratch = useRef(new THREE.Vector3());

  const scratchVec = useRef(new THREE.Vector3());
  const scratchEdgeVec = useRef(new THREE.Vector3());
  const worldAnchorScratch = useRef(new THREE.Vector3());
  const rayDirScratch = useRef(new THREE.Vector3());
  const groupToViewMat = useRef(new THREE.Matrix4());
  const sizeRef = useRef(size);
  sizeRef.current = size;
  const lastProjectionSig = useRef('');
  const lastInputSigRef = useRef('');
  const prevVisibleMapRef = useRef(new Map<string, boolean>());

  // Cached BVH mesh list & local-space 8-corner OBB hulls per specimen
  const meshCacheRef = useRef<{
    specimenId: string;
    entries: MeshBvhEntry[];
  } | null>(null);

  const hullCacheRef = useRef<{
    specimenId: string;
    meshes: readonly (readonly THREE.Vector3[])[];
  } | null>(null);

  const ensureMeshCache = (): MeshBvhEntry[] => {
    const currentSpecimen = specimenRef.current;
    if (!currentSpecimen || !modelReadyRef.current) {
      return [];
    }
    const activeId = currentSpecimen.specimenId;
    const cached = meshCacheRef.current;
    if (cached && cached.specimenId === activeId && cached.entries.length > 0) {
      return cached.entries;
    }

    const group = specimenGroupRef.current;
    if (!group) {
      return [];
    }

    const entries: MeshBvhEntry[] = [];
    group.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || obj instanceof THREE.InstancedMesh || !obj.geometry) {
        return;
      }
      let ancestor: THREE.Object3D | null = obj;
      while (ancestor && ancestor !== group) {
        if (
          !ancestor.visible ||
          ancestor.name === 'SiliconLogicalPipeline' ||
          ancestor.userData?.excludeFromOcclusion === true
        ) {
          return;
        }
        ancestor = ancestor.parent;
      }
      entries.push(getOrBuildMeshBvhEntry(obj));
    });

    if (entries.length > 0) {
      meshCacheRef.current = { specimenId: activeId, entries };
    }
    return entries;
  };

  const matchesAnnotationNode = (
    obj: THREE.Object3D,
    componentNodeName: string,
    rootGroup: THREE.Object3D,
  ): boolean => {
    const basePrefix = componentNodeName.replace(
      /_(?:main_material|radiator_2|Oct[A-Za-z0-9]+|Mat_[0-9_]+)_[0-9]+$/,
      '',
    );
    let cur: THREE.Object3D | null = obj;
    while (cur && cur !== rootGroup) {
      if (
        cur.name === componentNodeName ||
        (basePrefix.length >= 3 && cur.name === basePrefix)
      ) {
        return true;
      }
      cur = cur.parent;
    }
    return false;
  };

  const isAnchorOccluded = (
    worldAnchor: THREE.Vector3,
    componentNodeName: string,
    entries: readonly MeshBvhEntry[],
    rootGroup: THREE.Object3D,
    prevVisible: boolean,
  ): boolean => {
    if (entries.length === 0) {
      return false;
    }
    const rayDir = rayDirScratch.current.subVectors(worldAnchor, camera.position);
    const distToAnchor = rayDir.length();
    if (distToAnchor < 1e-4) {
      return false;
    }

    rayDir.multiplyScalar(1 / distToAnchor);
    const hit = raycastMeshesClosestHitBvh(
      entries,
      camera.position,
      rayDir,
      0.01,
      distToAnchor + 0.02,
    );

    if (!hit) {
      return false;
    }

    const marginBehindHit = distToAnchor - hit.distance;
    const isSelf = matchesAnnotationNode(hit.mesh, componentNodeName, rootGroup);
    // Hysteresis between visible/occluded transitions prevents flickering near silhouette/bevel edges
    const threshold = isSelf
      ? prevVisible
        ? 0.095
        : 0.065
      : prevVisible
        ? 0.022
        : 0.008;

    return marginBehindHit > threshold;
  };

  const restoreHighlightMaterials = () => {
    if (highlightTweenRef.current) {
      highlightTweenRef.current.kill();
      highlightTweenRef.current = null;
    }
    const entries = highlightEntriesRef.current;
    for (let i = 0; i < entries.length; i += 1) {
      const e = entries[i];
      if (!e.didClone) {
        e.mat.color.copy(e.baseColor);
        e.mat.emissive.copy(e.baseEmissive);
        e.mat.emissiveIntensity = e.baseEmissiveIntensity;
        e.mat.envMapIntensity = e.baseEnvMapIntensity;
      }
      e.mesh.material = e.orig;
      if (e.didClone) {
        e.mat.dispose();
      }
    }
    highlightEntriesRef.current = [];
    highlightEntriesSpecimenRef.current = null;
  };

  const ensureHighlightEntries = (): HighlightMaterialEntry[] => {
    const activeSpecimen = specimenRef.current;
    const group = specimenGroupRef.current;
    if (!activeSpecimen || !modelReadyRef.current || !group) {
      return [];
    }
    if (
      highlightEntriesSpecimenRef.current === activeSpecimen.specimenId &&
      highlightEntriesRef.current.length > 0
    ) {
      return highlightEntriesRef.current;
    }

    restoreHighlightMaterials();

    const meshEntries = ensureMeshCache();
    const matRefCounts = new Map<THREE.Material, number>();
    for (let i = 0; i < meshEntries.length; i += 1) {
      const raw = meshEntries[i].mesh.material;
      const mat = Array.isArray(raw) ? raw[0] : raw;
      if (mat) {
        matRefCounts.set(mat, (matRefCounts.get(mat) ?? 0) + 1);
      }
    }

    const built: HighlightMaterialEntry[] = [];
    for (let i = 0; i < meshEntries.length; i += 1) {
      const mesh = meshEntries[i].mesh;
      const orig = mesh.material;
      const rawMat = Array.isArray(orig) ? orig[0] : orig;
      if (!(rawMat instanceof THREE.MeshStandardMaterial)) {
        continue;
      }
      const isShared = (matRefCounts.get(rawMat) ?? 1) > 1;
      let mat = rawMat;
      let didClone = false;
      if (isShared && !Array.isArray(orig)) {
        const cloned = rawMat.clone();
        // Preserve custom satin shaders & cache keys identically without triggering recompile
        cloned.onBeforeCompile = rawMat.onBeforeCompile;
        cloned.customProgramCacheKey = rawMat.customProgramCacheKey;
        mesh.material = cloned;
        mat = cloned;
        didClone = true;
      }

      const baseColor = mat.color.clone();
      const baseEmissive = mat.emissive.clone();
      built.push({
        mesh,
        orig,
        mat,
        didClone,
        baseColor,
        baseEmissive,
        baseEmissiveIntensity: mat.emissiveIntensity,
        baseEnvMapIntensity: mat.envMapIntensity,
        hasEmissiveMap: Boolean(mat.emissiveMap),
        startColor: baseColor.clone(),
        targetColor: baseColor.clone(),
        startEmissive: baseEmissive.clone(),
        targetEmissive: baseEmissive.clone(),
        startEmissiveInt: mat.emissiveIntensity,
        targetEmissiveInt: mat.emissiveIntensity,
        startEnvInt: mat.envMapIntensity,
        targetEnvInt: mat.envMapIntensity,
      });
    }

    highlightEntriesRef.current = built;
    highlightEntriesSpecimenRef.current = activeSpecimen.specimenId;
    return built;
  };

  const applyHighlightNodes = (nodeNames: readonly string[], immediate = false) => {
    const group = specimenGroupRef.current;
    if (!group) {
      return;
    }
    if (nodeNames.length === 0 && highlightEntriesRef.current.length === 0) {
      return;
    }
    const entries = ensureHighlightEntries();
    if (entries.length === 0) {
      return;
    }

    if (highlightTweenRef.current) {
      highlightTweenRef.current.kill();
      highlightTweenRef.current = null;
    }

    const hasFilter = nodeNames.length > 0;
    for (let i = 0; i < entries.length; i += 1) {
      const e = entries[i];
      e.startColor.copy(e.mat.color);
      e.startEmissive.copy(e.mat.emissive);
      e.startEmissiveInt = e.mat.emissiveIntensity;
      e.startEnvInt = e.mat.envMapIntensity;

      if (!hasFilter) {
        e.targetColor.copy(e.baseColor);
        e.targetEmissive.copy(e.baseEmissive);
        e.targetEmissiveInt = e.baseEmissiveIntensity;
        e.targetEnvInt = e.baseEnvMapIntensity;
        continue;
      }

      const isMatched = nodeNames.some((name) => matchesAnnotationNode(e.mesh, name, group));
      if (isMatched) {
        e.targetColor.copy(e.baseColor);
        e.targetEnvInt = Math.min(1.5, Math.max(0.28, e.baseEnvMapIntensity * 1.32));
        if (!e.hasEmissiveMap && e.baseEmissiveIntensity < 0.05) {
          e.targetEmissive.copy(SUBTLE_LIFT_COLOR);
          e.targetEmissiveInt = 0.085;
        } else {
          e.targetEmissive.copy(e.baseEmissive);
          e.targetEmissiveInt = e.baseEmissiveIntensity;
        }
      } else {
        e.targetColor.copy(e.baseColor).lerp(DARK_DIM_COLOR, 0.56);
        e.targetEnvInt = e.baseEnvMapIntensity * 0.34;
        e.targetEmissive.copy(e.baseEmissive);
        e.targetEmissiveInt = e.baseEmissiveIntensity * 0.25;
      }
    }

    const commitBlend = (t: number) => {
      for (let i = 0; i < entries.length; i += 1) {
        const e = entries[i];
        e.mat.color.copy(e.startColor).lerp(e.targetColor, t);
        e.mat.emissive.copy(e.startEmissive).lerp(e.targetEmissive, t);
        e.mat.emissiveIntensity = THREE.MathUtils.lerp(e.startEmissiveInt, e.targetEmissiveInt, t);
        e.mat.envMapIntensity = THREE.MathUtils.lerp(e.startEnvInt, e.targetEnvInt, t);
      }
      invalidate();
    };

    if (immediate) {
      commitBlend(1);
      if (!hasFilter) {
        restoreHighlightMaterials();
      }
      return;
    }

    const proxy = { t: 0 };
    highlightTweenRef.current = gsap.to(proxy, {
      t: 1,
      duration: 0.38,
      ease: 'power2.out',
      onUpdate: () => commitBlend(proxy.t),
      onComplete: () => {
        highlightTweenRef.current = null;
        commitBlend(1);
        if (!hasFilter) {
          restoreHighlightMaterials();
        }
      },
    });
  };

  const ensureHullCache = () => {
    const currentSpecimen = specimenRef.current;
    if (!currentSpecimen || !modelReadyRef.current) {
      return [];
    }
    const activeId = currentSpecimen.specimenId;
    const cached = hullCacheRef.current;
    if (cached && cached.specimenId === activeId && cached.meshes.length > 0) {
      return cached.meshes;
    }

    const group = specimenGroupRef.current;
    if (!group) {
      return [];
    }

    group.updateMatrixWorld(true);
    const invGroup = new THREE.Matrix4().copy(group.matrixWorld).invert();
    const toGroupLocal = new THREE.Matrix4();
    const localMeshes: THREE.Vector3[][] = [];

    group.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || obj instanceof THREE.InstancedMesh || !obj.geometry) {
        return;
      }
      let ancestor: THREE.Object3D | null = obj;
      while (ancestor && ancestor !== group) {
        if (
          !ancestor.visible ||
          ancestor.name === 'SiliconLogicalPipeline' ||
          ancestor.userData?.excludeFromOcclusion === true
        ) {
          return;
        }
        ancestor = ancestor.parent;
      }
      if (!obj.geometry.boundingBox) {
        obj.geometry.computeBoundingBox();
      }
      const bb = obj.geometry.boundingBox;
      if (!bb || bb.isEmpty()) {
        return;
      }

      toGroupLocal.multiplyMatrices(invGroup, obj.matrixWorld);
      const corners: THREE.Vector3[] = [
        new THREE.Vector3(bb.min.x, bb.min.y, bb.min.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.max.x, bb.min.y, bb.min.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.min.x, bb.max.y, bb.min.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.max.x, bb.max.y, bb.min.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.min.x, bb.min.y, bb.max.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.max.x, bb.min.y, bb.max.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.min.x, bb.max.y, bb.max.z).applyMatrix4(toGroupLocal),
        new THREE.Vector3(bb.max.x, bb.max.y, bb.max.z).applyMatrix4(toGroupLocal),
      ];
      localMeshes.push(corners);
    });

    if (localMeshes.length > 0) {
      hullCacheRef.current = { specimenId: activeId, meshes: localMeshes };
    }
    return localMeshes;
  };

  const BOX_EDGE_PAIRS: readonly (readonly [number, number])[] = [
    [0, 1], [1, 3], [3, 2], [2, 0],
    [4, 5], [5, 7], [7, 6], [6, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  const computeProjectedProductBounds = (
    width: number,
    height: number,
  ): ProjectedProductBounds | null => {
    const group = specimenGroupRef.current;
    if (!group) {
      return null;
    }
    const meshes = ensureHullCache();
    if (meshes.length === 0) {
      return null;
    }

    camera.updateMatrixWorld();
    group.updateMatrixWorld();
    const mv = groupToViewMat.current.multiplyMatrices(
      camera.matrixWorldInverse,
      group.matrixWorld,
    );
    const nearZ = -camera.near - 0.01;
    const meshRects: ScreenRect[] = [];
    const viewPts: [number, number, number][] = [
      [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0],
      [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0],
    ];

    let prodLeft = Infinity;
    let prodTop = Infinity;
    let prodRight = -Infinity;
    let prodBottom = -Infinity;

    const projectViewPointToRect = (
      vx: number,
      vy: number,
      vz: number,
      boxAcc: { minX: number; minY: number; maxX: number; maxY: number },
    ) => {
      const p = scratchEdgeVec.current.set(vx, vy, vz).applyMatrix4(camera.projectionMatrix);
      const sx = THREE.MathUtils.clamp((p.x * 0.5 + 0.5) * width, 0, width);
      const sy = THREE.MathUtils.clamp((-p.y * 0.5 + 0.5) * height, 0, height);
      if (sx < boxAcc.minX) boxAcc.minX = sx;
      if (sy < boxAcc.minY) boxAcc.minY = sy;
      if (sx > boxAcc.maxX) boxAcc.maxX = sx;
      if (sy > boxAcc.maxY) boxAcc.maxY = sy;
    };

    for (let m = 0; m < meshes.length; m += 1) {
      const corners = meshes[m];
      let anyInFront = false;
      let anyBehind = false;

      for (let c = 0; c < 8; c += 1) {
        const v = scratchVec.current.copy(corners[c]).applyMatrix4(mv);
        viewPts[c][0] = v.x;
        viewPts[c][1] = v.y;
        viewPts[c][2] = v.z;
        if (v.z <= nearZ) {
          anyInFront = true;
        } else {
          anyBehind = true;
        }
      }

      if (!anyInFront) {
        continue;
      }

      const acc = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };

      for (let c = 0; c < 8; c += 1) {
        if (viewPts[c][2] <= nearZ) {
          projectViewPointToRect(viewPts[c][0], viewPts[c][1], viewPts[c][2], acc);
        }
      }

      if (anyBehind) {
        for (let e = 0; e < BOX_EDGE_PAIRS.length; e += 1) {
          const [i0, i1] = BOX_EDGE_PAIRS[e];
          const a = viewPts[i0];
          const b = viewPts[i1];
          const aFront = a[2] <= nearZ;
          const bFront = b[2] <= nearZ;
          if (aFront !== bFront) {
            const denom = b[2] - a[2];
            const t = Math.abs(denom) > 1e-6 ? (nearZ - a[2]) / denom : 0.5;
            projectViewPointToRect(
              a[0] + (b[0] - a[0]) * t,
              a[1] + (b[1] - a[1]) * t,
              nearZ,
              acc,
            );
          }
        }
      }

      const rw = acc.maxX - acc.minX;
      const rh = acc.maxY - acc.minY;
      if (rw > 2 && rh > 2) {
        meshRects.push({
          left: Math.round(acc.minX),
          top: Math.round(acc.minY),
          right: Math.round(acc.maxX),
          bottom: Math.round(acc.maxY),
          width: Math.round(rw),
          height: Math.round(rh),
        });
        if (acc.minX < prodLeft) prodLeft = acc.minX;
        if (acc.minY < prodTop) prodTop = acc.minY;
        if (acc.maxX > prodRight) prodRight = acc.maxX;
        if (acc.maxY > prodBottom) prodBottom = acc.maxY;
      }
    }

    if (!Number.isFinite(prodLeft) || prodRight <= prodLeft || prodBottom <= prodTop) {
      return null;
    }

    const rLeft = Math.round(prodLeft);
    const rTop = Math.round(prodTop);
    const rRight = Math.round(prodRight);
    const rBottom = Math.round(prodBottom);
    const rW = Math.max(1, rRight - rLeft);
    const rH = Math.max(1, rBottom - rTop);

    return {
      left: rLeft,
      top: rTop,
      right: rRight,
      bottom: rBottom,
      width: rW,
      height: rH,
      centerX: Math.round(rLeft + rW * 0.5),
      centerY: Math.round(rTop + rH * 0.5),
      meshRects,
    };
  };

  const cancelZoomTween = () => {
    if (zoomTweenRef.current) {
      zoomTweenRef.current.kill();
      zoomTweenRef.current = null;
    }
    zoomTargetDistRef.current = null;
  };

  const projectNow = (force = false): boolean => {
    if (siliconModeRef.current) {
      return false;
    }
    const activeSpecimen = specimenRef.current;
    const group = specimenGroupRef.current;
    if (!activeSpecimen || !modelReadyRef.current || !group) {
      return false;
    }
    const width = sizeRef.current.width;
    const height = sizeRef.current.height;
    if (width <= 0 || height <= 0) {
      return false;
    }

    camera.updateMatrixWorld();

    const activeFlag = hasActiveAnnotationRef.current ? 1 : 0;
    const cm = camera.matrixWorld.elements;
    const pm = camera.projectionMatrix.elements;
    const gm = group.matrixWorld.elements;
    const inputSig = `${activeSpecimen.specimenId}|${width}x${height}|${activeFlag}|${cm[0].toFixed(4)},${cm[5].toFixed(4)},${cm[10].toFixed(4)},${cm[12].toFixed(4)},${cm[13].toFixed(4)},${cm[14].toFixed(4)}|${pm[0].toFixed(4)},${pm[5].toFixed(4)}|${gm[0].toFixed(4)},${gm[12].toFixed(4)},${gm[13].toFixed(4)},${gm[14].toFixed(4)}`;

    if (!force && inputSig === lastInputSigRef.current) {
      return false;
    }
    lastInputSigRef.current = inputSig;

    const meshEntries = ensureMeshCache();
    const activeAnnotations = activeSpecimen.annotations;
    const points: ProjectedAnnotationPoint[] = new Array(activeAnnotations.length);
    let sig = `${activeSpecimen.specimenId}@${width}x${height}|${activeFlag}:`;

    for (let i = 0; i < activeAnnotations.length; i += 1) {
      const ann = activeAnnotations[i];
      const worldAnchor = worldAnchorScratch.current
        .set(ann.anchor[0], ann.anchor[1], ann.anchor[2])
        .applyMatrix4(group.matrixWorld);
      const v = scratchVec.current.copy(worldAnchor).project(camera);

      const x = (v.x * 0.5 + 0.5) * width;
      const y = (-v.y * 0.5 + 0.5) * height;
      const inViewport =
        v.z >= -1 && v.z <= 1 && x >= 0 && x <= width && y >= 0 && y <= height;
      const prevVisible = prevVisibleMapRef.current.get(ann.id) ?? true;
      const occluded = inViewport
        ? isAnchorOccluded(worldAnchor, ann.componentNodeName, meshEntries, group, prevVisible)
        : false;
      const visible = inViewport && !occluded;
      prevVisibleMapRef.current.set(ann.id, visible);

      const rx = Math.round(x * 10) / 10;
      const ry = Math.round(y * 10) / 10;
      sig += `${rx},${ry},${visible ? 1 : 0},${inViewport ? 1 : 0},${occluded ? 1 : 0};`;

      points[i] = {
        id: ann.id,
        x: rx,
        y: ry,
        visible,
        inViewport,
        occluded,
        depth: +v.z.toFixed(4),
      };
    }

    const productBounds = hasActiveAnnotationRef.current
      ? computeProjectedProductBounds(width, height)
      : null;
    if (productBounds) {
      sig += `pb:${productBounds.left},${productBounds.top},${productBounds.right},${productBounds.bottom};`;
    } else {
      sig += 'pb:null;';
    }

    if (force || sig !== lastProjectionSig.current) {
      lastProjectionSig.current = sig;
      onProjectRef.current({
        specimenId: activeSpecimen.specimenId,
        viewportWidth: width,
        viewportHeight: height,
        points,
        productBounds,
      });
    }
    return true;
  };

  const emitTelemetry = () => {
    if (siliconModeRef.current) {
      return;
    }
    const controls = controlsRef.current;
    if (!controls) {
      return;
    }
    const polarDeg = +THREE.MathUtils.radToDeg(controls.getPolarAngle()).toFixed(1);
    onCameraChangeRef.current({
      distance: +controls.getDistance().toFixed(3),
      azimuthDeg: +THREE.MathUtils.radToDeg(controls.getAzimuthalAngle()).toFixed(1),
      polarDeg,
      elevationDeg: +(90 - polarDeg).toFixed(1),
    });
  };

  const snapCameraNow = (
    pos: readonly [number, number, number],
    target: readonly [number, number, number],
  ) => {
    cancelZoomTween();
    camera.position.set(pos[0], pos[1], pos[2]);
    const controls = controlsRef.current;
    if (controls) {
      controls.target.set(target[0], target[1], target[2]);
      const prevDamp = controls.enableDamping;
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = prevDamp;
    } else {
      camera.lookAt(target[0], target[1], target[2]);
    }
    invalidate();
    emitTelemetry();
    projectNow();
  };

  const snapToHeroNow = () => {
    const active = specimenRef.current;
    if (!active) {
      return;
    }
    snapCameraNow(active.heroCameraPos, active.heroCameraTarget);
  };

  const runSphericalCameraTween = (
    destPos: readonly [number, number, number],
    destTarget: readonly [number, number, number],
    options: CameraMotionOptions = {},
  ) => {
    const {
      duration: requestedDuration,
      ease = 'power2.inOut',
      immediate = false,
      clearanceBoost: customClearance,
      onStart,
      onComplete,
    } = options;

    cancelZoomTween();
    if (cameraTweenRef.current) {
      cameraTweenRef.current.kill();
      cameraTweenRef.current = null;
    }

    const controls = controlsRef.current;
    if (!controls || immediate) {
      isResettingRef.current = false;
      snapCameraNow(destPos, destTarget);
      onComplete?.();
      return;
    }

    const startTarget = controls.target.clone();
    const startOffset = camera.position.clone().sub(startTarget);
    const startSph = new THREE.Spherical().setFromVector3(startOffset);

    const endTarget = new THREE.Vector3(destTarget[0], destTarget[1], destTarget[2]);
    const endOffset = new THREE.Vector3(destPos[0], destPos[1], destPos[2]).sub(endTarget);
    const endSph = new THREE.Spherical().setFromVector3(endOffset);

    const deltaTheta = Math.atan2(
      Math.sin(endSph.theta - startSph.theta),
      Math.cos(endSph.theta - startSph.theta),
    );
    const deltaPhi = endSph.phi - startSph.phi;
    const targetTheta = startSph.theta + deltaTheta;

    const angDelta = Math.hypot(deltaTheta, deltaPhi);
    const radDelta = Math.abs(endSph.radius - startSph.radius) / 3.0;
    const tgtDelta = startTarget.distanceTo(endTarget);
    const travel = Math.min(1, angDelta / Math.PI + radDelta * 0.45 + tgtDelta * 0.5);

    if (travel < 0.004) {
      isResettingRef.current = false;
      snapCameraNow(destPos, destTarget);
      onComplete?.();
      return;
    }

    const duration = requestedDuration ?? +(0.9 + travel * 0.5).toFixed(3);
    const clearanceBoost =
      customClearance ?? (startSph.radius < 2.4 && angDelta > Math.PI * 0.45 ? 0.65 : 0);

    isResettingRef.current = true;
    controls.enabled = false;
    controls.enableDamping = false;
    controls.update();
    onStart?.();

    const proxy = { t: 0 };
    const curSph = new THREE.Spherical();
    const curTarget = new THREE.Vector3();
    const curPos = new THREE.Vector3();

    cameraTweenRef.current = gsap.to(proxy, {
      t: 1,
      duration,
      ease,
      onUpdate: () => {
        const k = proxy.t;
        curSph.radius =
          THREE.MathUtils.lerp(startSph.radius, endSph.radius, k) +
          Math.sin(Math.PI * k) * clearanceBoost;
        curSph.phi = THREE.MathUtils.clamp(
          THREE.MathUtils.lerp(startSph.phi, endSph.phi, k),
          0.01,
          Math.PI - 0.01,
        );
        curSph.theta = THREE.MathUtils.lerp(startSph.theta, targetTheta, k);
        curTarget.lerpVectors(startTarget, endTarget, k);

        curPos.setFromSpherical(curSph).add(curTarget);
        camera.position.copy(curPos);
        controls.target.copy(curTarget);
        camera.lookAt(curTarget);
        controls.update();

        invalidate();
      },
      onComplete: () => {
        cameraTweenRef.current = null;
        isResettingRef.current = false;
        snapCameraNow(destPos, destTarget);
        controls.enableDamping = !reducedMotionRef.current;
        controls.enabled = controlsEnabledRef.current;
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.enabled = controlsEnabled && !isResettingRef.current;
    }
  }, [controlsEnabled]);

  // Coordinated GSAP wheel-zoom controller (owns camera distance exclusively; OrbitControls owns orbit)
  useEffect(() => {
    const domEl = gl.domElement;

    const applyZoomDistance = (nextDist: number) => {
      const controls = controlsRef.current;
      if (!controls || isResettingRef.current) {
        return;
      }
      const dir = zoomDirScratch.current.copy(camera.position).sub(controls.target);
      if (dir.lengthSq() < 1e-8) {
        return;
      }
      dir.setLength(nextDist);
      camera.position.copy(controls.target).add(dir);
      invalidate();
    };

    const handleWheel = (event: WheelEvent) => {
      const controls = controlsRef.current;
      if (!controls) {
        return;
      }
      if (!controlsEnabledRef.current || isResettingRef.current) {
        if (isResettingRef.current) {
          event.preventDefault();
        }
        return;
      }

      event.preventDefault();

      let deltaY = event.deltaY;
      if (event.deltaMode === 1) {
        deltaY *= 32;
      } else if (event.deltaMode === 2) {
        deltaY *= 320;
      }
      const clampedDelta = THREE.MathUtils.clamp(deltaY, -240, 240);
      if (Math.abs(clampedDelta) < 0.01) {
        return;
      }

      const active = specimenRef.current;
      if (!active) {
        return;
      }
      const currentDist = camera.position.distanceTo(controls.target);
      const baseTarget = zoomTargetDistRef.current ?? currentDist;
      const factor = Math.exp(clampedDelta * 0.00145);
      const nextTarget = THREE.MathUtils.clamp(
        baseTarget * factor,
        active.minZoomDistance,
        active.maxZoomDistance,
      );

      if (reducedMotionRef.current) {
        cancelZoomTween();
        applyZoomDistance(nextTarget);
        controls.update();
        return;
      }

      zoomTargetDistRef.current = nextTarget;

      if (zoomTweenRef.current) {
        zoomTweenRef.current.kill();
        zoomTweenRef.current = null;
      }

      zoomProxyRef.current.dist = currentDist;
      zoomTweenRef.current = gsap.to(zoomProxyRef.current, {
        dist: nextTarget,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: () => {
          applyZoomDistance(zoomProxyRef.current.dist);
        },
        onComplete: () => {
          zoomTweenRef.current = null;
          zoomTargetDistRef.current = null;
        },
      });
    };

    domEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      domEl.removeEventListener('wheel', handleWheel);
      cancelZoomTween();
    };
  }, [camera, gl, invalidate]);

  useEffect(() => {
    controllerRef.current = {
      setIntroCameraPose: (pos, target) => {
        cancelZoomTween();
        if (cameraTweenRef.current) {
          cameraTweenRef.current.kill();
          cameraTweenRef.current = null;
          isResettingRef.current = false;
        }
        snapCameraNow(pos, target);
      },
      setLightingScale: (
        envIntensity,
        keyIntensity,
        rimIntensity,
        counterRimIntensity = rimIntensity * 0.55,
        shadowOpacity = BASE_SHADOW_OPACITY,
      ) => {
        scene.environmentIntensity = envIntensity;
        if (hemiLightRef.current) {
          hemiLightRef.current.intensity = BASE_HEMI_INTENSITY * (0.25 + 0.75 * envIntensity);
        }
        if (keyLightRef.current) {
          keyLightRef.current.intensity = keyIntensity;
        }
        if (rimLightRef.current) {
          rimLightRef.current.intensity = rimIntensity;
        }
        if (counterRimLightRef.current) {
          counterRimLightRef.current.intensity = counterRimIntensity;
        }
        if (shadowMatRef.current) {
          shadowMatRef.current.opacity = shadowOpacity;
        }
        invalidate();
      },
      setSpecimenTransform: (scale, yOffset) => {
        const group = specimenGroupRef.current;
        if (group) {
          group.scale.setScalar(scale);
          group.position.set(0, yOffset, 0);
          group.updateMatrixWorld(true);
          projectNow(true);
          invalidate();
        }
      },
      resetCamera: () => {
        cancelZoomTween();
        if (cameraTweenRef.current) {
          cameraTweenRef.current.kill();
          cameraTweenRef.current = null;
        }
        isResettingRef.current = false;
        snapToHeroNow();
      },
      animateResetToHero: (options) => {
        const active = specimenRef.current;
        if (!active) {
          return;
        }
        runSphericalCameraTween(active.heroCameraPos, active.heroCameraTarget, options);
      },
      animateCameraTo: (pos, target, options) => {
        runSphericalCameraTween(pos, target, options);
      },
      cancelResetAnimation: () => {
        cancelZoomTween();
        if (cameraTweenRef.current) {
          cameraTweenRef.current.kill();
          cameraTweenRef.current = null;
        }
        if (isResettingRef.current) {
          isResettingRef.current = false;
          const controls = controlsRef.current;
          if (controls) {
            controls.enableDamping = !reducedMotionRef.current;
            controls.enabled = controlsEnabledRef.current;
          }
        }
      },
      invalidateFrame: () => {
        invalidate();
      },
      forceProjectAnnotations: () => {
        projectNow(true);
      },
      setHighlightedNodes: (nodeNames, immediate = false) => {
        applyHighlightNodes(nodeNames, immediate);
      },
      clearHighlightedNodes: (immediate = false) => {
        if (immediate) {
          restoreHighlightMaterials();
          invalidate();
        } else {
          applyHighlightNodes([], false);
        }
      },
      getMemoryStats: () => ({
        geometries: gl.info.memory.geometries,
        textures: gl.info.memory.textures,
      }),
    };

    return () => {
      cancelZoomTween();
      if (cameraTweenRef.current) {
        cameraTweenRef.current.kill();
        cameraTweenRef.current = null;
      }
      restoreHighlightMaterials();
      isResettingRef.current = false;
      controllerRef.current = null;
    };
  }, [
    camera,
    gl,
    scene,
    invalidate,
    controllerRef,
    specimenGroupRef,
    hemiLightRef,
    keyLightRef,
    rimLightRef,
    counterRimLightRef,
    shadowMatRef,
  ]);

  useEffect(() => {
    hullCacheRef.current = null;
    meshCacheRef.current = null;
    restoreHighlightMaterials();
    prevVisibleMapRef.current.clear();
    lastProjectionSig.current = '';
    lastInputSigRef.current = '';
    emitTelemetry();
    if (specimen && modelReady && !siliconMode) {
      projectNow(true);
      invalidate();
    }
    return () => {
      restoreHighlightMaterials();
    };
  }, [size.width, size.height, specimen, modelReady]);

  useEffect(() => {
    if (!siliconMode) {
      hullCacheRef.current = null;
      meshCacheRef.current = null;
      restoreHighlightMaterials();
      prevVisibleMapRef.current.clear();
      lastProjectionSig.current = '';
      lastInputSigRef.current = '';
      emitTelemetry();
      if (specimen && modelReady) {
        projectNow(true);
        invalidate();
      }
    } else {
      invalidate();
    }
  }, [siliconMode]);

  useEffect(() => {
    if (specimen && modelReady && hasActiveAnnotation && !siliconMode) {
      projectNow(true);
    }
  }, [hasActiveAnnotation, specimen, modelReady, siliconMode]);

  useFrame(() => {
    if (specimen && modelReady && !siliconModeRef.current) {
      if (projectNow(false)) {
        emitTelemetry();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={Boolean(specimen) && controlsEnabled && !isResettingRef.current}
      enablePan={false}
      enableZoom={false}
      enableRotate
      enableDamping={!reducedMotion}
      dampingFactor={0.075}
      rotateSpeed={0.88}
      minDistance={specimen?.minZoomDistance ?? MIN_ZOOM_DISTANCE}
      maxDistance={specimen?.maxZoomDistance ?? MAX_ZOOM_DISTANCE}
      minAzimuthAngle={-Infinity}
      maxAzimuthAngle={Infinity}
      minPolarAngle={0.01}
      maxPolarAngle={Math.PI - 0.01}
    />
  );
});

export const Rtx4090SceneCanvas = memo(function Rtx4090SceneCanvas({
  specimen,
  modelReady,
  hasActiveAnnotation,
  controlsEnabled,
  siliconMode = false,
  siliconStoryRef,
  fanAnimationActive,
  reducedMotion,
  controllerRef,
  onDiagnostics,
  onProjectAnnotations,
  onCameraChange,
  onContextLost,
}: Rtx4090SceneCanvasProps) {
  const specimenGroupRef = useRef<THREE.Group | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const counterRimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const shadowMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const canvasDomRef = useRef<HTMLCanvasElement | null>(null);
  const contextLossHandlerRef = useRef<((e: Event) => void) | null>(null);

  useEffect(() => {
    canvasMountCounter += 1;
    return () => {
      if (canvasDomRef.current && contextLossHandlerRef.current) {
        canvasDomRef.current.removeEventListener('webglcontextlost', contextLossHandlerRef.current);
      }
    };
  }, []);

  return (
    <Canvas
      frameloop="demand"
      dpr={DPR_RANGE}
      camera={CANVAS_CAMERA_CONFIG}
      gl={CANVAS_GL_CONFIG}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.02;
        gl.setClearColor(0x000000, 0);
        const handler = (event: Event) => {
          event.preventDefault();
          onContextLost();
        };
        canvasDomRef.current = gl.domElement;
        contextLossHandlerRef.current = handler;
        gl.domElement.addEventListener('webglcontextlost', handler, false);
      }}
    >
      <StudioDarkroomEnvironment />

      <hemisphereLight ref={hemiLightRef} args={['#d8dde6', '#16181f', BASE_HEMI_INTENSITY]} />
      <directionalLight
        ref={keyLightRef}
        position={KEY_LIGHT_POS}
        intensity={BASE_KEY_INTENSITY}
        color="#f6f5f2"
      />
      <directionalLight
        ref={rimLightRef}
        position={RIM_LIGHT_POS}
        intensity={BASE_RIM_INTENSITY}
        color="#dce3ee"
      />
      <directionalLight
        ref={counterRimLightRef}
        position={COUNTER_RIM_LIGHT_POS}
        intensity={BASE_COUNTER_RIM_INTENSITY}
        color="#cdd5e2"
      />

      <group visible={Boolean(specimen)}>
        <GroundingContactShadow
          materialRef={shadowMatRef}
          position={specimen?.shadowPosition}
          scale={specimen?.shadowScale}
          rollDeg={specimen?.shadowRollDeg}
        />
      </group>

      <group ref={specimenGroupRef}>
        <Suspense fallback={null}>
          {specimen?.id === 'exterior' ? (
            <Rtx4090Model
              modelUrl={specimen.modelUrl}
              fanAnimationActive={fanAnimationActive}
              reducedMotion={reducedMotion}
              onDiagnostics={onDiagnostics}
            />
          ) : specimen?.id === 'pcb' ? (
            <GpuPcbModel modelUrl={specimen.modelUrl} onDiagnostics={onDiagnostics} />
          ) : null}
        </Suspense>
      </group>

      {siliconMode && modelReady && siliconStoryRef ? (
        <group name="SiliconPipelineLayer" userData={{ excludeFromOcclusion: true }}>
          <SiliconPipeline3D storyRef={siliconStoryRef} reducedMotion={reducedMotion} />
        </group>
      ) : null}

      <SceneRigBridge
        specimen={specimen}
        modelReady={modelReady}
        hasActiveAnnotation={hasActiveAnnotation}
        controlsEnabled={controlsEnabled}
        siliconMode={siliconMode}
        reducedMotion={reducedMotion}
        controllerRef={controllerRef}
        specimenGroupRef={specimenGroupRef}
        hemiLightRef={hemiLightRef}
        keyLightRef={keyLightRef}
        rimLightRef={rimLightRef}
        counterRimLightRef={counterRimLightRef}
        shadowMatRef={shadowMatRef}
        onProjectAnnotations={onProjectAnnotations}
        onCameraChange={onCameraChange}
      />
    </Canvas>
  );
});
