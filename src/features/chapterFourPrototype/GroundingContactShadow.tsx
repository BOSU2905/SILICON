import { memo, useEffect, useMemo, type MutableRefObject } from 'react';
import * as THREE from 'three';

interface GroundingContactShadowProps {
  readonly materialRef: MutableRefObject<THREE.MeshBasicMaterial | null>;
  readonly position?: readonly [number, number, number];
  readonly scale?: readonly [number, number, number];
  readonly rollDeg?: number;
}

const DEFAULT_POSITION: readonly [number, number, number] = [0.02, -0.62, 0.04];
const DEFAULT_SCALE: readonly [number, number, number] = [5.4, 3.3, 1];
const DEFAULT_ROLL_DEG = -4.5;

function createFeatheredContactTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const rx = width * 0.48;
    const ry = height * 0.48;

    // 1. Wide studio cyclorama light falloff so contact shadow has natural surface contrast
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const poolGrad = ctx.createRadialGradient(0, 0, rx * 0.04, 0, 0, rx);
    poolGrad.addColorStop(0, 'rgba(176, 186, 202, 0.145)');
    poolGrad.addColorStop(0.32, 'rgba(145, 155, 172, 0.075)');
    poolGrad.addColorStop(0.62, 'rgba(95, 104, 120, 0.022)');
    poolGrad.addColorStop(0.86, 'rgba(40, 44, 54, 0.004)');
    poolGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = poolGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Soft ambient shadow penumbra directly under the tilted GPU envelope
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, (ry * 0.42) / (rx * 0.54));
    const outerGrad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx * 0.54);
    outerGrad.addColorStop(0, 'rgba(2, 2, 4, 0.86)');
    outerGrad.addColorStop(0.36, 'rgba(2, 3, 5, 0.62)');
    outerGrad.addColorStop(0.7, 'rgba(3, 4, 6, 0.22)');
    outerGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = outerGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx * 0.54, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Tight core contact umbra directly below lower chassis edge
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, (ry * 0.22) / (rx * 0.36));
    const coreGrad = ctx.createRadialGradient(0, 0, rx * 0.04, 0, 0, rx * 0.36);
    coreGrad.addColorStop(0, 'rgba(1, 1, 2, 0.94)');
    coreGrad.addColorStop(0.5, 'rgba(2, 2, 4, 0.68)');
    coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Physical contact shadow and restrained studio surface bounce directly beneath the GPU.
 * FrontSide winding faces +Y so orbiting below polar 90° backface-culls automatically.
 */
export const GroundingContactShadow = memo(function GroundingContactShadow({
  materialRef,
  position = DEFAULT_POSITION,
  scale = DEFAULT_SCALE,
  rollDeg = DEFAULT_ROLL_DEG,
}: GroundingContactShadowProps) {
  const texture = useMemo(() => createFeatheredContactTexture(), []);
  const rotation = useMemo<[number, number, number]>(
    () => [-Math.PI / 2, 0, THREE.MathUtils.degToRad(rollDeg)],
    [rollDeg],
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <mesh position={position} rotation={rotation} scale={scale} renderOrder={-1}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        ref={materialRef}
        map={texture}
        transparent
        opacity={0.88}
        depthWrite={false}
        side={THREE.FrontSide}
      />
    </mesh>
  );
});
