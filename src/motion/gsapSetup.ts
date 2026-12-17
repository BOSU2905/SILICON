import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { OpeningSceneId } from '../types/opening';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

export const OPENING_TIMING = {
  scene01Start: 0,
  scene02Start: 1.25,
  scene03Start: 3.5,
  scene04Start: 6.8,
  showcaseSeek: {
    '01': 0.55,
    '02': 2.35,
    '03': 4.75,
    '04': 8.35,
  } satisfies Record<OpeningSceneId, number>,
} as const;

export function parseSceneQueryParam(): OpeningSceneId | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const scene = new URLSearchParams(window.location.search).get('scene');
  if (scene === '01' || scene === '02' || scene === '03' || scene === '04') {
    return scene;
  }

  return null;
}
