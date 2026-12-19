import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { OpeningSceneId } from '../types/opening';

gsap.registerPlugin(useGSAP, ScrollTrigger);
gsap.ticker.lagSmoothing(0);

export { gsap, ScrollTrigger, useGSAP };

export const OPENING_TIMING = {
  scene01Start: 0,
  scene04Start: 0.42,
  showcaseSeek: {
    '01': 0.25,
    '04': 1.25,
  } satisfies Record<OpeningSceneId, number>,
} as const;

export function parseSceneQueryParam(): OpeningSceneId | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const scene = new URLSearchParams(window.location.search).get('scene');
  if (scene === '01' || scene === '04') {
    return scene;
  }

  return null;
}
