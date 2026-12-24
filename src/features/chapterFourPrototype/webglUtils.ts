import * as THREE from 'three';

const TEXTURE_SLOTS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'aoMap',
  'emissiveMap',
  'alphaMap',
  'lightMap',
  'bumpMap',
  'displacementMap',
  'envMap',
] as const;

const activeMountCounts = new Map<string, number>();
const pendingDisposeTimers = new Map<string, number>();

/**
 * Probes browser WebGL2 / WebGL capability safely and releases the probe context immediately.
 */
export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    if (!gl) {
      return false;
    }
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) {
      loseExt.loseContext();
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Explicitly disposes every Geometry, Material, and Texture under a THREE.Object3D hierarchy
 * (required because React Three Fiber does not auto-dispose <primitive object={...} /> scenes).
 */
export function disposeObject3D(root: THREE.Object3D): void {
  const disposedMaterials = new Set<THREE.Material>();
  const disposedTextures = new Set<THREE.Texture>();

  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) {
      return;
    }

    if (node.geometry) {
      node.geometry.dispose();
    }

    const materials = Array.isArray(node.material) ? node.material : [node.material];
    for (const material of materials) {
      if (!material || disposedMaterials.has(material)) {
        continue;
      }
      disposedMaterials.add(material);

      const record = material as unknown as Record<string, unknown>;
      for (const slot of TEXTURE_SLOTS) {
        const maybeTex = record[slot];
        if (maybeTex instanceof THREE.Texture && !disposedTextures.has(maybeTex)) {
          disposedTextures.add(maybeTex);
          maybeTex.dispose();
        }
      }

      material.dispose();
    }
  });
}

/**
 * StrictMode-safe mount reference tracking so synchronous React 19 double-mounts
 * never dispose GPU buffers prematurely while real unmounts clean up completely.
 */
export function retainGltfMount(modelUrl: string): void {
  const existingTimer = pendingDisposeTimers.get(modelUrl);
  if (existingTimer !== undefined) {
    window.clearTimeout(existingTimer);
    pendingDisposeTimers.delete(modelUrl);
  }
  activeMountCounts.set(modelUrl, (activeMountCounts.get(modelUrl) ?? 0) + 1);
}

/**
 * Schedules deferred GPU resource disposal + Drei cache eviction after true unmount.
 */
export function releaseGltfMount(
  modelUrl: string,
  scene: THREE.Object3D,
  onCacheClear: (url: string) => void,
): void {
  const remaining = Math.max(0, (activeMountCounts.get(modelUrl) ?? 1) - 1);
  activeMountCounts.set(modelUrl, remaining);

  if (remaining === 0) {
    const timerId = window.setTimeout(() => {
      pendingDisposeTimers.delete(modelUrl);
      if ((activeMountCounts.get(modelUrl) ?? 0) === 0) {
        disposeObject3D(scene);
        onCacheClear(modelUrl);
      }
    }, 60);
    pendingDisposeTimers.set(modelUrl, timerId);
  }
}
