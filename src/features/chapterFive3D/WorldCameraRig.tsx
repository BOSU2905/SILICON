import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap, useGSAP } from '../../motion/gsapSetup';
import type {
  AiLocalityMode,
  NeuralViewMode,
  SimResolutionMode,
  WorldId,
} from './worldTypes';

export interface WorldCameraRigProps {
  readonly activeWorld: WorldId;
  readonly aiMode: AiLocalityMode;
  readonly neuralMode: NeuralViewMode;
  readonly simMode: SimResolutionMode;
  readonly entryNonce: number;
  readonly isTransitioning: boolean;
  readonly finaleSettled: boolean;
  readonly pointerNdcRef: React.RefObject<{ x: number; y: number }>;
}

interface CameraPose {
  posX: number;
  posY: number;
  posZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  fov: number;
}

const VAULT_APERTURE_START: CameraPose = {
  posX: 0.35,
  posY: 2.85,
  posZ: 14.1,
  targetX: 0,
  targetY: -0.06,
  targetZ: 0,
  fov: 40,
};

const VAULT_GLOBAL_POSE: CameraPose = {
  posX: 0.25,
  posY: 2.35,
  posZ: 11.15,
  targetX: 0,
  targetY: -0.08,
  targetZ: 0,
  fov: 35,
};

const VAULT_SRAM_POSE: CameraPose = {
  posX: 0.2,
  posY: 2.08,
  posZ: 9.95,
  targetX: 0,
  targetY: -0.06,
  targetZ: 0,
  fov: 34.5,
};

const NEURAL_RAW_POSE: CameraPose = {
  posX: 0.65,
  posY: 2.05,
  posZ: 10.6,
  targetX: -0.15,
  targetY: -0.05,
  targetZ: 0,
  fov: 36,
};

const NEURAL_RECON_POSE: CameraPose = {
  posX: 0.92,
  posY: 1.82,
  posZ: 9.75,
  targetX: 0.22,
  targetY: -0.04,
  targetZ: -0.15,
  fov: 35,
};

const GEN_LATENT_POSE: CameraPose = {
  posX: 1.45,
  posY: 1.58,
  posZ: 10.35,
  targetX: 0,
  targetY: 0,
  targetZ: 0,
  fov: 36,
};

const SIM_GLOBAL_POSE: CameraPose = {
  posX: 0.15,
  posY: 2.05,
  posZ: 11.0,
  targetX: 0.1,
  targetY: -0.05,
  targetZ: 0,
  fov: 35,
};

const SIM_DOWNSCALE_POSE: CameraPose = {
  posX: 0.78,
  posY: 1.65,
  posZ: 9.2,
  targetX: 0.72,
  targetY: -0.02,
  targetZ: 0,
  fov: 34,
};

const FINALE_HORIZON_POSE: CameraPose = {
  posX: 0,
  posY: 1.82,
  posZ: 9.15,
  targetX: 0,
  targetY: -0.62,
  targetZ: -3.2,
  fov: 40,
};

function selectTargetPose(
  world: WorldId,
  aiMode: AiLocalityMode,
  neuralMode: NeuralViewMode,
  simMode: SimResolutionMode,
): CameraPose {
  if (world === 'ai-acceleration') {
    return aiMode === 'sram' ? VAULT_SRAM_POSE : VAULT_GLOBAL_POSE;
  }
  if (world === 'neural-rendering') {
    return neuralMode === 'reconstructed' ? NEURAL_RECON_POSE : NEURAL_RAW_POSE;
  }
  if (world === 'generative-ai') {
    return GEN_LATENT_POSE;
  }
  if (world === 'real-time-simulation') {
    return simMode === 'downscale' ? SIM_DOWNSCALE_POSE : SIM_GLOBAL_POSE;
  }
  return FINALE_HORIZON_POSE;
}

export function WorldCameraRig({
  activeWorld,
  aiMode,
  neuralMode,
  simMode,
  entryNonce,
  isTransitioning,
  finaleSettled,
  pointerNdcRef,
}: WorldCameraRigProps) {
  const { camera, invalidate } = useThree();
  const proxyRef = useRef<CameraPose>({
    ...(activeWorld === 'ai-acceleration'
      ? VAULT_APERTURE_START
      : selectTargetPose(activeWorld, aiMode, neuralMode, simMode)),
  });
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const smoothedPointerRef = useRef({ x: 0, y: 0 });
  const lastEntryNonceRef = useRef<number>(-1);
  const lastWorldRef = useRef<WorldId>(activeWorld);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const targetPose = selectTargetPose(activeWorld, aiMode, neuralMode, simMode);

      const isInitialEntry =
        lastEntryNonceRef.current !== entryNonce && activeWorld === 'ai-acceleration';
      const isDirectNonVaultMount =
        lastEntryNonceRef.current === -1 && activeWorld !== 'ai-acceleration';
      const switchedWorld = lastWorldRef.current !== activeWorld;

      lastEntryNonceRef.current = entryNonce;
      lastWorldRef.current = activeWorld;

      if (isInitialEntry) {
        proxyRef.current = { ...VAULT_APERTURE_START };
      } else if (isDirectNonVaultMount) {
        proxyRef.current = { ...targetPose };
        invalidate();
        return;
      }

      tweenRef.current?.kill();

      const duration = isInitialEntry ? 1.05 : switchedWorld ? 0.88 : 0.72;
      const ease = isInitialEntry ? 'power3.out' : 'power2.inOut';

      tweenRef.current = gsap.to(proxyRef.current, {
        ...targetPose,
        duration,
        ease,
        onUpdate: () => {
          invalidate();
        },
        onComplete: () => {
          tweenRef.current = null;
          invalidate();
        },
      });

      return () => {
        tweenRef.current?.kill();
        tweenRef.current = null;
      };
    },
    { dependencies: [activeWorld, aiMode, neuralMode, simMode, entryNonce, invalidate] },
  );

  useEffect(() => {
    invalidate();
  }, [activeWorld, aiMode, neuralMode, simMode, invalidate]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const proxy = proxyRef.current;

    const allowParallax =
      !isTransitioning && !(activeWorld === 'finale' && finaleSettled);
    const targetNdcX = allowParallax ? (pointerNdcRef.current?.x ?? 0) : 0;
    const targetNdcY = allowParallax ? (pointerNdcRef.current?.y ?? 0) : 0;

    const damping = 1 - Math.exp(-dt * 4.5);
    smoothedPointerRef.current.x +=
      (targetNdcX - smoothedPointerRef.current.x) * damping;
    smoothedPointerRef.current.y +=
      (targetNdcY - smoothedPointerRef.current.y) * damping;

    const parallaxX =
      activeWorld === 'finale'
        ? smoothedPointerRef.current.x * 0.11
        : smoothedPointerRef.current.x * 0.16;
    const parallaxY =
      activeWorld === 'finale'
        ? smoothedPointerRef.current.y * 0.07
        : smoothedPointerRef.current.y * 0.1;

    camera.position.set(
      proxy.posX + parallaxX,
      proxy.posY + parallaxY,
      proxy.posZ,
    );

    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - proxy.fov) > 0.01) {
        camera.fov = proxy.fov;
        camera.updateProjectionMatrix();
      }
    }

    lookTargetRef.current.set(proxy.targetX, proxy.targetY, proxy.targetZ);
    camera.lookAt(lookTargetRef.current);
  });

  return null;
}
