import { memo, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

let environmentBuildCounter = 0;

export function getEnvironmentBuildCount(): number {
  return environmentBuildCounter;
}

/**
 * Generates a neutral monochrome darkroom IBL environment ONCE per Canvas mount
 * using Three.js PMREMGenerator. Avoids Drei <Environment> child-array teardown
 * on parent React re-renders that cleared scene.environment mid-frame.
 */
export const StudioDarkroomEnvironment = memo(function StudioDarkroomEnvironment() {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#09090d');

    const panels: Array<{
      readonly color: string;
      readonly intensity: number;
      readonly pos: readonly [number, number, number];
      readonly scale: readonly [number, number, number];
    }> = [
      { color: '#f6f7f9', intensity: 2.15, pos: [1.4, 5.8, 3.8], scale: [14, 6, 1] },
      { color: '#dce2ec', intensity: 1.75, pos: [-6.0, 2.6, -1.8], scale: [3.2, 8.5, 1] },
      { color: '#e6ebf2', intensity: 1.95, pos: [4.8, 2.2, -5.2], scale: [9.5, 3.6, 1] },
      { color: '#dfe4ed', intensity: 1.55, pos: [-2.8, -1.5, 5.4], scale: [10, 4.2, 1] },
      { color: '#9ba3b2', intensity: 0.92, pos: [0, -5.5, 0.8], scale: [11, 6.5, 1] },
    ];

    const geom = new THREE.PlaneGeometry(1, 1);
    const createdMats: THREE.MeshBasicMaterial[] = [];

    for (const p of panels) {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
        side: THREE.DoubleSide,
      });
      createdMats.push(mat);
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      mesh.scale.set(p.scale[0], p.scale[1], p.scale[2]);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
    }

    const renderTarget = pmrem.fromScene(envScene, 0.068);
    scene.environment = renderTarget.texture;
    environmentBuildCounter += 1;
    invalidate();

    geom.dispose();
    for (const mat of createdMats) {
      mat.dispose();
    }
    pmrem.dispose();

    return () => {
      if (scene.environment === renderTarget.texture) {
        scene.environment = null;
      }
      renderTarget.dispose();
    };
  }, [gl, scene, invalidate]);

  return null;
});
