import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldId } from '../worldTypes';
import type { WorldAnnotationProjectionHandle } from './WorldAnnotationOverlay';
import { WORLD_ANNOTATIONS, type ProjectedWorldAnnotation } from './worldAnnotations';

export interface WorldAnnotationProjectorProps {
  readonly activeWorld: WorldId;
  readonly projectionHz: number;
  readonly projectionHandleRef: React.RefObject<WorldAnnotationProjectionHandle | null>;
}

/**
 * Projects active world 3D anchors into CSS viewport coordinates cleanly inside R3F
 * using preallocated scratch buffers and adaptive projection cadence.
 */
export function WorldAnnotationProjector({
  activeWorld,
  projectionHz,
  projectionHandleRef,
}: WorldAnnotationProjectorProps) {
  const { camera, size } = useThree();
  const scratchVec = useMemo(() => new THREE.Vector3(), []);
  const elapsedAccumRef = useRef(0);
  const lastSizeRef = useRef({ width: 0, height: 0 });
  const lastWorldRef = useRef<WorldId>(activeWorld);
  const mutablePoints = useMemo<ProjectedWorldAnnotation[]>(() => [], []);

  const projectOnceRef = useRef<() => void>(() => undefined);
  projectOnceRef.current = () => {
    const handle = projectionHandleRef.current;
    if (!handle) {
      return;
    }

    const items = WORLD_ANNOTATIONS[activeWorld];
    const vw = size.width;
    const vh = size.height;

    if (!items || items.length === 0 || vw <= 0 || vh <= 0) {
      handle.updateProjections({
        worldId: activeWorld,
        viewportWidth: vw,
        viewportHeight: vh,
        points: [],
      });
      return;
    }

    mutablePoints.length = 0;
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      scratchVec.set(item.anchor[0], item.anchor[1], item.anchor[2]);
      scratchVec.project(camera);

      const inFront = scratchVec.z >= -1 && scratchVec.z <= 1;
      const sx = (scratchVec.x * 0.5 + 0.5) * vw;
      const sy = (-scratchVec.y * 0.5 + 0.5) * vh;

      mutablePoints.push({
        id: item.id,
        x: sx,
        y: sy,
        visible: inFront && Number.isFinite(sx) && Number.isFinite(sy),
      });
    }

    handle.updateProjections({
      worldId: activeWorld,
      viewportWidth: vw,
      viewportHeight: vh,
      points: mutablePoints,
    });
  };

  useEffect(() => {
    elapsedAccumRef.current = 999;
    const id = window.requestAnimationFrame(() => projectOnceRef.current());
    return () => {
      window.cancelAnimationFrame(id);
    };
  }, [activeWorld, size.width, size.height]);

  useFrame((_, rawDelta) => {
    const interval = projectionHz > 0 ? 1 / projectionHz : 1 / 30;
    elapsedAccumRef.current += Math.min(rawDelta, 0.05);

    const sizeChanged =
      lastSizeRef.current.width !== size.width ||
      lastSizeRef.current.height !== size.height;
    const worldChanged = lastWorldRef.current !== activeWorld;

    if (sizeChanged || worldChanged || elapsedAccumRef.current >= interval) {
      elapsedAccumRef.current = 0;
      lastSizeRef.current = { width: size.width, height: size.height };
      lastWorldRef.current = activeWorld;
      projectOnceRef.current();
    }
  });

  return null;
}
