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

export function disposeMaterial(
  material: THREE.Material | THREE.Material[],
  disposedMaterials = new Set<THREE.Material>(),
  disposedTextures = new Set<THREE.Texture>(),
): void {
  const list = Array.isArray(material) ? material : [material];
  for (const item of list) {
    if (!item || disposedMaterials.has(item)) {
      continue;
    }
    disposedMaterials.add(item);

    const record = item as unknown as Record<string, unknown>;
    for (const slot of TEXTURE_SLOTS) {
      const candidate = record[slot];
      if (candidate instanceof THREE.Texture && !disposedTextures.has(candidate)) {
        disposedTextures.add(candidate);
        candidate.dispose();
      }
    }

    item.dispose();
  }
}

export function disposeResourceLists(
  geometries: readonly THREE.BufferGeometry[],
  materials: readonly THREE.Material[],
): void {
  const disposedGeos = new Set<THREE.BufferGeometry>();
  for (const geo of geometries) {
    if (geo && !disposedGeos.has(geo)) {
      disposedGeos.add(geo);
      geo.dispose();
    }
  }

  const disposedMats = new Set<THREE.Material>();
  const disposedTexs = new Set<THREE.Texture>();
  for (const mat of materials) {
    disposeMaterial(mat, disposedMats, disposedTexs);
  }
}

/**
 * Deterministically releases all GPU geometries, materials, and textures owned
 * by a Chapter 05 world subtree when transitioning away or suspending WebGL.
 */
export function disposeWorldObject3D(root: THREE.Object3D | null): void {
  if (!root) {
    return;
  }

  const disposedGeometries = new Set<THREE.BufferGeometry>();
  const disposedMaterials = new Set<THREE.Material>();
  const disposedTextures = new Set<THREE.Texture>();

  root.traverse((node) => {
    if (
      node instanceof THREE.Mesh ||
      node instanceof THREE.InstancedMesh ||
      node instanceof THREE.Points ||
      node instanceof THREE.Line ||
      node instanceof THREE.LineSegments
    ) {
      if (node.geometry && !disposedGeometries.has(node.geometry)) {
        disposedGeometries.add(node.geometry);
        node.geometry.dispose();
      }

      if (node.material) {
        disposeMaterial(node.material, disposedMaterials, disposedTextures);
      }
    }
  });
}
