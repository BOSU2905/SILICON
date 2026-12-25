import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../motion/gsapSetup';
import {
  computeAnnotationLayouts,
  makeRect,
  padRect,
  type ComputedAnnotationLayout,
  type Rect2D,
} from './annotationLayoutEngine';
import type {
  AnnotationProjectionFrame,
  AnnotationZoneId,
  HardwareAnnotation,
} from './annotationTypes';
import styles from './HardwareAnnotationOverlay.module.css';

export interface AnnotationProjectionHandle {
  updateProjections: (frame: AnnotationProjectionFrame) => void;
}

interface HardwareAnnotationOverlayProps {
  readonly specimenId: string;
  readonly annotations: readonly HardwareAnnotation[];
  readonly hoveredId: string | null;
  readonly pinnedId: string | null;
  readonly visibleAfterIntro: boolean;
  readonly reducedMotion: boolean;
  readonly projectionHandleRef: Ref<AnnotationProjectionHandle>;
  readonly onHover: (id: string | null) => void;
  readonly onTogglePin: (id: string) => void;
  readonly onDismiss: () => void;
  readonly onActiveVisibilityChange?: (visible: boolean) => void;
}

const DEFAULT_FALLBACK_SIZE = { width: 256, height: 108 };

export function HardwareAnnotationOverlay({
  specimenId,
  annotations,
  hoveredId,
  pinnedId,
  visibleAfterIntro,
  reducedMotion,
  projectionHandleRef,
  onHover,
  onTogglePin,
  onDismiss,
  onActiveVisibilityChange,
}: HardwareAnnotationOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef(new Map<string, HTMLButtonElement>());
  const lineRefs = useRef(new Map<string, SVGPolylineElement>());
  const calloutRefs = useRef(new Map<string, HTMLDivElement>());

  const latestFrameRef = useRef<AnnotationProjectionFrame>({
    specimenId,
    viewportWidth: 0,
    viewportHeight: 0,
    points: [],
    productBounds: null,
  });
  const cachedLayoutsRef = useRef<Map<string, ComputedAnnotationLayout>>(new Map());
  const layoutDirtyRef = useRef(true);
  const previousZonesRef = useRef(new Map<string, AnnotationZoneId>());
  const uiExclusionsRef = useRef<readonly Rect2D[]>([]);
  const labelSizesRef = useRef(new Map<string, { readonly width: number; readonly height: number }>());
  const zoneChangesRef = useRef(0);
  const lastActiveVisRef = useRef(true);

  const lineProgressRef = useRef<Record<string, number>>({});
  const lineTweensRef = useRef<Record<string, { p: number }>>({});

  const activeId = pinnedId ?? hoveredId;
  const activeIdRef = useRef<string | null>(activeId);
  activeIdRef.current = activeId;

  const pinnedIdRef = useRef<string | null>(pinnedId);
  pinnedIdRef.current = pinnedId;

  const specimenIdRef = useRef(specimenId);
  specimenIdRef.current = specimenId;

  const onActiveVisChangeRef = useRef(onActiveVisibilityChange);
  onActiveVisChangeRef.current = onActiveVisibilityChange;

  const measureStaticGeometry = useCallback(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const stage = container.parentElement;
    const containerRect = container.getBoundingClientRect();
    const exclusions: Rect2D[] = [];

    if (stage) {
      for (const selector of [
        '[data-ch04-header]',
        '[data-ch04-utility-bar]',
        '[data-ch04-chapter-nav]',
      ]) {
        const el = stage.querySelector<HTMLElement>(selector);
        if (!el) {
          continue;
        }
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          exclusions.push(
            padRect(
              makeRect(
                r.left - containerRect.left,
                r.top - containerRect.top,
                r.width,
                r.height,
              ),
              22,
              18,
            ),
          );
        }
      }
    }
    uiExclusionsRef.current = exclusions;

    const sizes = new Map<string, { readonly width: number; readonly height: number }>();
    for (const ann of annotations) {
      const el = calloutRefs.current.get(ann.id);
      if (el && el.offsetWidth > 0 && el.offsetHeight > 0) {
        const dismissHeadroom = pinnedIdRef.current === ann.id ? 4 : 24;
        sizes.set(ann.id, {
          width: el.offsetWidth,
          height: el.offsetHeight + dismissHeadroom,
        });
      } else {
        sizes.set(ann.id, DEFAULT_FALLBACK_SIZE);
      }
    }
    labelSizesRef.current = sizes;
    layoutDirtyRef.current = true;
  }, [annotations]);

  const applyDomPositions = useCallback(
    (forceRecompute = false) => {
      const container = containerRef.current;
      if (!container) {
        return;
      }

      const frame = latestFrameRef.current;
      const vw = frame.viewportWidth || container.clientWidth || window.innerWidth;
      const vh = frame.viewportHeight || container.clientHeight || window.innerHeight;
      const { points, productBounds } = frame;

      container.dataset.specimenId = specimenIdRef.current;
      container.dataset.viewport = `${Math.round(vw)}x${Math.round(vh)}`;

      if (uiExclusionsRef.current.length === 0 || labelSizesRef.current.size === 0) {
        measureStaticGeometry();
      }

      container.dataset.productBounds = productBounds
        ? `${productBounds.left},${productBounds.top},${productBounds.right},${productBounds.bottom}`
        : '';

      const matchingPoints = frame.specimenId === specimenIdRef.current ? points : [];
      const currentActiveId = activeIdRef.current;

      // Skip expensive multi-zone orthogonal layout scoring when no annotation is hovered or pinned
      if (!currentActiveId) {
        cachedLayoutsRef.current.clear();
        layoutDirtyRef.current = true;
      } else if (forceRecompute || layoutDirtyRef.current || cachedLayoutsRef.current.size === 0) {
        const layouts = computeAnnotationLayouts({
          annotations,
          points: matchingPoints,
          productBounds,
          viewport: { width: vw, height: vh },
          uiExclusions: uiExclusionsRef.current,
          labelSizes: labelSizesRef.current,
          previousZones: previousZonesRef.current,
          activeId: currentActiveId,
        });
        cachedLayoutsRef.current = layouts;
        layoutDirtyRef.current = false;

        for (let i = 0; i < matchingPoints.length; i += 1) {
          const pt = matchingPoints[i];
          const layout = layouts.get(pt.id);
          if (!layout) {
            continue;
          }
          const prevZone = previousZonesRef.current.get(pt.id);
          if (prevZone && prevZone !== layout.zone) {
            zoneChangesRef.current += 1;
          }
          previousZonesRef.current.set(pt.id, layout.zone);
        }
        container.dataset.zoneChanges = String(zoneChangesRef.current);
      }

      const layouts = cachedLayoutsRef.current;
      const pointById = new Map<string, (typeof matchingPoints)[number]>();
      for (let i = 0; i < matchingPoints.length; i += 1) {
        pointById.set(matchingPoints[i].id, matchingPoints[i]);
      }

      let activeVisNow = true;

      for (const ann of annotations) {
        const pt = pointById.get(ann.id);
        const pinEl = pinRefs.current.get(ann.id);
        const lineEl = lineRefs.current.get(ann.id);
        const calloutEl = calloutRefs.current.get(ann.id);

        if (!pt) {
          if (pinEl) {
            pinEl.style.visibility = 'hidden';
            pinEl.style.pointerEvents = 'none';
            pinEl.dataset.visible = 'false';
            pinEl.dataset.inViewport = 'false';
            pinEl.dataset.occluded = 'false';
          }
          if (lineEl) {
            lineEl.style.opacity = '0';
            lineEl.style.visibility = 'hidden';
          }
          if (calloutEl) {
            calloutEl.style.opacity = '0';
            calloutEl.style.visibility = 'hidden';
            calloutEl.style.pointerEvents = 'none';
            calloutEl.setAttribute('aria-hidden', 'true');
          }
          if (activeIdRef.current === ann.id) {
            activeVisNow = false;
          }
          continue;
        }

        if (pinEl) {
          pinEl.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0)`;
          pinEl.style.visibility = pt.visible ? 'visible' : 'hidden';
          pinEl.style.pointerEvents = pt.visible ? '' : 'none';
          pinEl.dataset.visible = pt.visible ? 'true' : 'false';
          pinEl.dataset.inViewport = pt.inViewport ? 'true' : 'false';
          pinEl.dataset.occluded = pt.occluded ? 'true' : 'false';
          pinEl.dataset.projX = String(Math.round(pt.x));
          pinEl.dataset.projY = String(Math.round(pt.y));
        }

        const layout = layouts.get(pt.id);
        if (!layout) {
          if (lineEl) {
            lineEl.style.opacity = '0';
            lineEl.style.visibility = 'hidden';
          }
          if (calloutEl) {
            calloutEl.style.opacity = '0';
            calloutEl.style.visibility = 'hidden';
            calloutEl.style.pointerEvents = 'none';
            calloutEl.setAttribute('aria-hidden', 'true');
          }
          if (activeIdRef.current === pt.id) {
            activeVisNow = false;
          }
          continue;
        }

        const isActive = pt.visible && activeIdRef.current === pt.id;
        if (activeIdRef.current === pt.id) {
          activeVisNow = isActive;
        }
        const progress = isActive ? (lineProgressRef.current[pt.id] ?? 1) : 0;

        if (lineEl) {
          lineEl.dataset.routeType = layout.routeType;
          lineEl.style.visibility = isActive ? 'visible' : 'hidden';
          if (isActive) {
            const pts = layout.polylinePoints;
            let ptsStr = '';
            let totalLen = 0;

            for (let s = 0; s < pts.length; s += 1) {
              const [vx, vy] = pts[s];
              ptsStr += `${s > 0 ? ' ' : ''}${vx.toFixed(1)},${vy.toFixed(1)}`;
              if (s > 0) {
                const [px0, py0] = pts[s - 1];
                totalLen += Math.hypot(vx - px0, vy - py0);
              }
            }

            lineEl.setAttribute('points', ptsStr);
            const safeTotal = Math.max(1, totalLen);

            lineEl.style.strokeDasharray = `${safeTotal.toFixed(1)}`;
            lineEl.style.strokeDashoffset = `${(safeTotal * (1 - progress)).toFixed(1)}`;
            lineEl.style.opacity = String(progress);
          } else {
            lineEl.style.opacity = '0';
          }
        }

        if (calloutEl) {
          calloutEl.style.transform = `translate3d(${layout.labelLeft.toFixed(1)}px, ${layout.labelTop.toFixed(1)}px, 0) translate(${layout.align === 'left' ? '-100%' : '0%'}, 0%)`;
          calloutEl.dataset.align = layout.align;
          calloutEl.dataset.zone = layout.zone;
          calloutEl.dataset.routeType = layout.routeType;

          // Reveal label typography smoothly in lockstep with connector completion (reaches 1 before p=1)
          const textOpacity = isActive ? Math.min(1, Math.max(0, (progress - 0.14) / 0.66)) : 0;
          calloutEl.style.opacity = textOpacity.toFixed(3);
          calloutEl.style.visibility = isActive ? 'visible' : 'hidden';
          calloutEl.style.pointerEvents =
            isActive && pinnedIdRef.current === pt.id ? 'auto' : 'none';
          calloutEl.setAttribute('aria-hidden', String(!isActive));
        }
      }

      if (activeIdRef.current && activeVisNow !== lastActiveVisRef.current) {
        lastActiveVisRef.current = activeVisNow;
        onActiveVisChangeRef.current?.(activeVisNow);
      } else if (!activeIdRef.current && !lastActiveVisRef.current) {
        lastActiveVisRef.current = true;
        onActiveVisChangeRef.current?.(true);
      }
    },
    [annotations, measureStaticGeometry],
  );

  useImperativeHandle(
    projectionHandleRef,
    () => ({
      updateProjections: (frame) => {
        if (frame.specimenId !== specimenIdRef.current) {
          return;
        }
        latestFrameRef.current = frame;
        layoutDirtyRef.current = true;
        applyDomPositions(true);
      },
    }),
    [applyDomPositions],
  );

  useEffect(() => {
    latestFrameRef.current = {
      specimenId,
      viewportWidth: 0,
      viewportHeight: 0,
      points: [],
      productBounds: null,
    };
    cachedLayoutsRef.current.clear();
    previousZonesRef.current.clear();
    zoneChangesRef.current = 0;
    measureStaticGeometry();
    applyDomPositions(true);
  }, [specimenId, annotations, measureStaticGeometry, applyDomPositions]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      measureStaticGeometry();
      applyDomPositions(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, [pinnedId, visibleAfterIntro, measureStaticGeometry, applyDomPositions]);

  // Animate hairline SVG connector extension and lockstep label fade on active transitions
  useGSAP(
    () => {
      layoutDirtyRef.current = true;
      for (const ann of annotations) {
        const isThisActive = ann.id === activeId;
        const tweenObj = lineTweensRef.current[ann.id] ?? { p: 0 };
        lineTweensRef.current[ann.id] = tweenObj;
        gsap.killTweensOf(tweenObj);

        if (reducedMotion) {
          tweenObj.p = isThisActive ? 1 : 0;
          lineProgressRef.current[ann.id] = tweenObj.p;
          continue;
        }

        if (isThisActive) {
          tweenObj.p = 0;
          lineProgressRef.current[ann.id] = 0;
          gsap.to(tweenObj, {
            p: 1,
            duration: 0.34,
            ease: 'power2.out',
            onUpdate: () => {
              lineProgressRef.current[ann.id] = tweenObj.p;
              applyDomPositions(false);
            },
            onComplete: () => {
              lineProgressRef.current[ann.id] = 1;
              applyDomPositions(false);
            },
          });
        } else {
          tweenObj.p = 0;
          lineProgressRef.current[ann.id] = 0;
        }
      }
      applyDomPositions(true);
    },
    { dependencies: [activeId, annotations, reducedMotion], scope: containerRef },
  );

  useEffect(() => {
    const onResize = () => {
      measureStaticGeometry();
      applyDomPositions(true);
    };
    window.addEventListener('resize', onResize);
    const container = containerRef.current;
    const ro =
      typeof ResizeObserver === 'function' && container
        ? new ResizeObserver(() => onResize())
        : null;
    if (ro && container) {
      ro.observe(container);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [measureStaticGeometry, applyDomPositions]);

  return (
    <div
      ref={containerRef}
      className={`${styles.overlay} ${visibleAfterIntro ? styles.overlayInteractive : ''}`}
      data-ch04-annotations
    >
      <svg className={styles.connectorSvg} aria-hidden="true">
        {annotations.map((ann) => (
          <polyline
            key={ann.id}
            ref={(el) => {
              if (el) lineRefs.current.set(ann.id, el);
              else lineRefs.current.delete(ann.id);
            }}
            className={styles.connectorLine}
            data-ch04-connector={ann.id}
            data-active={activeId === ann.id ? 'true' : 'false'}
          />
        ))}
      </svg>

      {annotations.map((ann) => {
        const isHovered = hoveredId === ann.id;
        const isPinned = pinnedId === ann.id;
        const isActive = isPinned || isHovered;

        return (
          <div key={ann.id} className={styles.itemLayer}>
            <button
              ref={(el) => {
                if (el) pinRefs.current.set(ann.id, el);
                else pinRefs.current.delete(ann.id);
              }}
              type="button"
              className={`${styles.anchorPin} ${isActive ? styles.anchorPinActive : ''} ${isPinned ? styles.anchorPinPinned : ''
                }`}
              aria-label={`Inspect ${ann.title}`}
              aria-expanded={isPinned}
              data-ch04-pin={ann.id}
              data-active={isActive ? 'true' : 'false'}
              data-pinned={isPinned ? 'true' : 'false'}
              onMouseEnter={() => onHover(ann.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(ann.id)}
              onBlur={() => onHover(null)}
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin(ann.id);
              }}
            >
              <span className={styles.pinHalo} aria-hidden="true" />
              <span className={styles.pinCore} aria-hidden="true" />
            </button>

            <div
              ref={(el) => {
                if (el) calloutRefs.current.set(ann.id, el);
                else calloutRefs.current.delete(ann.id);
              }}
              className={`${styles.floatingCallout} ${isActive ? styles.floatingCalloutVisible : ''}`}
              data-ch04-callout={ann.id}
              data-active={isActive ? 'true' : 'false'}
              data-pinned={isPinned ? 'true' : 'false'}
              aria-hidden={!isActive}
            >
              <h2 className={styles.calloutTitle}>{ann.title}</h2>
              <p className={styles.calloutDesc}>{ann.description}</p>
              {isPinned && (
                <button
                  type="button"
                  className={styles.dismissBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDismiss();
                  }}
                  data-ch04-dismiss-annotation
                >
                  DISMISS · ESC
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
