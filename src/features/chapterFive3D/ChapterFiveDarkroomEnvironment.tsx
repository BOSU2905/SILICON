import { memo, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Neutral monochrome architectural darkroom IBL generated via PMREMGenerator
 * once per shared Canvas mount, keeping zero external HDRI dependencies.
 */
export const ChapterFiveDarkroomEnvironment = memo(
  function ChapterFiveDarkroomEnvironment() {
    const { gl, scene, invalidate } = useThree();

    useEffect(() => {
      const pmrem = new THREE.PMREMGenerator(gl);
      pmrem.compileEquirectangularShader();

      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color('#07080c');

      const panels: Array<{
        readonly color: string;
        readonly intensity: number;
        readonly pos: readonly [number, number, number];
        readonly scale: readonly [number, number, number];
      }> = [
        { color: '#f4f6fa', intensity: 2.05, pos: [1.8, 5.6, 4.2], scale: [13, 5.8, 1] },
        { color: '#d8dee8', intensity: 1.68, pos: [-6.2, 2.8, -1.6], scale: [3.6, 8.2, 1] },
        { color: '#e2e7f0', intensity: 1.85, pos: [5.1, 2.1, -4.8], scale: [9.0, 3.8, 1] },
        { color: '#d6dce6', intensity: 1.38, pos: [-2.4, -1.8, 5.2], scale: [9.2, 4.0, 1] },
        { color: '#919aa9', intensity: 0.85, pos: [0, -5.8, 1.0], scale: [10.5, 6.0, 1] },
      ];

      const panelGeo = new THREE.PlaneGeometry(1, 1);
      const createdMats: THREE.MeshBasicMaterial[] = [];

      for (const panel of panels) {
        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(panel.color).multiplyScalar(panel.intensity),
          side: THREE.DoubleSide,
        });
        createdMats.push(mat);
        const mesh = new THREE.Mesh(panelGeo, mat);
        mesh.position.set(panel.pos[0], panel.pos[1], panel.pos[2]);
        mesh.scale.set(panel.scale[0], panel.scale[1], panel.scale[2]);
        mesh.lookAt(0, 0, 0);
        envScene.add(mesh);
      }

      const renderTarget = pmrem.fromScene(envScene, 0.068);
      scene.environment = renderTarget.texture;
      invalidate();

      panelGeo.dispose();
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
  },
);
