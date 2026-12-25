import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type Ref,
} from 'react';
import { gsap, useGSAP } from '../../../motion/gsapSetup';
import type { WorldId } from '../worldTypes';
import type { WorldAnnotationFrame, WorldAnnotationItem } from './worldAnnotations';
import styles from './WorldAnnotationOverlay.module.css';

export interface WorldAnnotationProjectionHandle {
  updateProjections: (frame: WorldAnnotationFrame) => void;
}

interface WorldAnnotationOverlayProps {
  readonly worldId: WorldId;
  readonly annotations: readonly WorldAnnotationItem[];
  readonly reducedMotion: boolean;
  readonly projectionHandleRef: Ref<WorldAnnotationProjectionHandle>;
}

interface LabelDimensions {
  readonly width: number;
  readonly height: number;
}

interface RectBox {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

interface SpatialBox {
  readonly item: WorldAnnotationItem;
  readonly ax: number;
  readonly ay: number;
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;
}

const DEFAULT_SIZE: LabelDimensions = { width: 200, height: 56 };
const PAIRWISE_GAP = 16;

function overlapArea(
  aLeft: number,
  aTop: number,
  aRight: number,
  aBottom: number,
  b: RectBox,
): boolean {
  return aLeft < b.right && aRight > b.left && aTop < b.bottom && aBottom > b.top;
}

export function WorldAnnotationOverlay({
  worldId,
  annotations,
  reducedMotion,
  projectionHandleRef,
}: WorldAnnotationOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const anchorRefs = useRef(new Map<string, HTMLDivElement>());
  const lineRefs = useRef(new Map<string, SVGPolylineElement>());
  const labelRefs = useRef(new Map<string, HTMLDivElement>());

  const labelSizesRef = useRef(new Map<string, LabelDimensions>());
  const exclusionRectsRef = useRef<{
    worldCopy: RectBox | null;
    topUtility: RectBox | null;
    bottomZone: RectBox | null;
  }>({ worldCopy: null, topUtility: null, bottomZone: null });

  const latestFrameRef = useRef<WorldAnnotationFrame>({
    worldId,
    viewportWidth: 0,
    viewportHeight: 0,
    points: [],
  });

  const entranceProgressRef = useRef<Record<string, number>>({});
  const entranceCompleteRef = useRef(reducedMotion);

  const measureStaticZones = useCallback(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const stage = container.parentElement;
    const cRect = container.getBoundingClientRect();

    const measureSelector = (
      selector: string,
      padX: number,
      padY: number,
    ): RectBox | null => {
      if (!stage) {
        return null;
      }
      const el = stage.querySelector<HTMLElement>(selector);
      if (!el) {
        return null;
      }
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) {
        return null;
      }
      return {
        left: r.left - cRect.left - padX,
        top: r.top - cRect.top - padY,
        right: r.right - cRect.left + padX,
        bottom: r.bottom - cRect.top + padY,
      };
    };

    exclusionRectsRef.current = {
      worldCopy: measureSelector('[data-ch05b-world-copy]', 24, 22),
      topUtility: measureSelector('[data-ch05b-top-utility]', 20, 20),
      bottomZone: measureSelector('[data-ch05b-bottom-zone]', 20, 18),
    };

    const nextSizes = new Map<string, LabelDimensions>();
    for (const item of annotations) {
      const el = labelRefs.current.get(item.id);
      if (el && el.offsetWidth > 0 && el.offsetHeight > 0) {
        nextSizes.set(item.id, {
          width: el.offsetWidth,
          height: el.offsetHeight,
        });
      } else {
        nextSizes.set(item.id, DEFAULT_SIZE);
      }
    }
    labelSizesRef.current = nextSizes;
  }, [annotations]);

  const applyLayoutsToDom = useCallback(() => {
    const container = containerRef.current;
    if (!container || annotations.length === 0) {
      return;
    }

    const frame = latestFrameRef.current;
    if (frame.points.length === 0) {
      return;
    }

    const vw = frame.viewportWidth || container.clientWidth || window.innerWidth;
    const vh = frame.viewportHeight || container.clientHeight || window.innerHeight;
    const marginX = vw < 1100 ? 18 : 28;
    const marginY = 20;

    const { worldCopy, topUtility, bottomZone } = exclusionRectsRef.current;
    const bottomSafe = bottomZone ? Math.min(vh - marginY, bottomZone.top) : vh - 126;

    const pointById = new Map(frame.points.map((pt) => [pt.id, pt]));

    const clampAndSeparateExclusions = (box: SpatialBox) => {
      box.x = Math.max(marginX, Math.min(vw - marginX - box.width, box.x));
      box.y = Math.max(marginY, Math.min(bottomSafe - box.height, box.y));

      if (
        worldCopy &&
        overlapArea(box.x, box.y, box.x + box.width, box.y + box.height, worldCopy)
      ) {
        const pushDownY = worldCopy.bottom;
        const pushRightX = worldCopy.right;
        const downDist = Math.abs(pushDownY - box.y);
        const rightDist = Math.abs(pushRightX - box.x);
        if (
          box.item.align === 'right' &&
          pushRightX + box.width <= vw - marginX &&
          rightDist < downDist
        ) {
          box.x = pushRightX;
        } else {
          box.y = Math.min(bottomSafe - box.height, pushDownY);
        }
      }

      if (
        topUtility &&
        overlapArea(box.x, box.y, box.x + box.width, box.y + box.height, topUtility)
      ) {
        box.y = Math.max(box.y, topUtility.bottom);
      }

      box.x = Math.max(marginX, Math.min(vw - marginX - box.width, box.x));
      box.y = Math.max(marginY, Math.min(bottomSafe - box.height, box.y));
    };

    // 1. Place each annotation naturally around its projected 3D anchor
    const activeBoxes: SpatialBox[] = [];
    for (const item of annotations) {
      const pt = pointById.get(item.id);
      if (!pt || !pt.visible) {
        continue;
      }
      const size = labelSizesRef.current.get(item.id) ?? DEFAULT_SIZE;
      const dx = item.offset[0] * vw;
      const dy = item.offset[1] * vh;
      const initialX =
        item.align === 'left' ? pt.x + dx - size.width : pt.x + dx;
      const initialY = pt.y + dy - size.height * 0.5;

      const box: SpatialBox = {
        item,
        ax: pt.x,
        ay: pt.y,
        x: initialX,
        y: initialY,
        width: size.width,
        height: size.height,
      };
      clampAndSeparateExclusions(box);
      activeBoxes.push(box);
    }

    // 2. Deterministic multi-pass pairwise separation preventing any label overlap
    for (let pass = 0; pass < 10; pass += 1) {
      for (let i = 0; i < activeBoxes.length; i += 1) {
        for (let j = i + 1; j < activeBoxes.length; j += 1) {
          const a = activeBoxes[i];
          const b = activeBoxes[j];

          const aRight = a.x + a.width + PAIRWISE_GAP;
          const bRight = b.x + b.width + PAIRWISE_GAP;
          const aBottom = a.y + a.height + PAIRWISE_GAP;
          const bBottom = b.y + b.height + PAIRWISE_GAP;

          const overlapX = Math.min(aRight, bRight) - Math.max(a.x, b.x);
          const overlapY = Math.min(aBottom, bBottom) - Math.max(a.y, b.y);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapY <= overlapX * 1.15) {
              const aCenterY = a.y + a.height * 0.5;
              const bCenterY = b.y + b.height * 0.5;
              const sign = aCenterY <= bCenterY ? -1 : 1;
              const shift = overlapY * 0.52;
              a.y += sign * shift;
              b.y -= sign * shift;
            } else {
              const aCenterX = a.x + a.width * 0.5;
              const bCenterX = b.x + b.width * 0.5;
              const sign = aCenterX <= bCenterX ? -1 : 1;
              const shift = overlapX * 0.52;
              a.x += sign * shift;
              b.x -= sign * shift;
            }
            clampAndSeparateExclusions(a);
            clampAndSeparateExclusions(b);
          }
        }
      }
    }

    const boxById = new Map(activeBoxes.map((b) => [b.item.id, b]));

    for (const item of annotations) {
      const box = boxById.get(item.id);
      const anchorEl = anchorRefs.current.get(item.id);
      const lineEl = lineRefs.current.get(item.id);
      const labelEl = labelRefs.current.get(item.id);

      const rawProg = entranceCompleteRef.current
        ? 1
        : (entranceProgressRef.current[item.id] ?? 0);

      if (!box) {
        if (anchorEl) anchorEl.style.opacity = '0';
        if (lineEl) lineEl.style.opacity = '0';
        if (labelEl) labelEl.style.opacity = '0';
        continue;
      }

      const dotProg = Math.min(1, rawProg / 0.32);
      const lineProg = Math.max(0, Math.min(1, (rawProg - 0.16) / 0.58));
      const textProg = Math.max(0, Math.min(1, (rawProg - 0.45) / 0.55));

      if (anchorEl) {
        anchorEl.style.transform = `translate3d(${box.ax.toFixed(1)}px, ${box.ay.toFixed(1)}px, 0) scale(${(0.55 + 0.45 * dotProg).toFixed(3)})`;
        anchorEl.style.opacity = dotProg.toFixed(3);
      }

      const boxCenterX = box.x + box.width * 0.5;
      const effectiveAlign: 'left' | 'right' = boxCenterX <= box.ax ? 'left' : 'right';
      const leadY = box.y + Math.min(16, box.height * 0.32);
      const edgeX =
        effectiveAlign === 'left' ? box.x + box.width + 10 : box.x - 10;
      const elbowX =
        effectiveAlign === 'left'
          ? Math.min(box.ax, edgeX + 18)
          : Math.max(box.ax, edgeX - 18);

      if (lineEl) {
        const pts = `${box.ax.toFixed(1)},${box.ay.toFixed(1)} ${elbowX.toFixed(1)},${leadY.toFixed(1)} ${edgeX.toFixed(1)},${leadY.toFixed(1)}`;
        lineEl.setAttribute('points', pts);

        const seg1 = Math.hypot(elbowX - box.ax, leadY - box.ay);
        const seg2 = Math.abs(edgeX - elbowX);
        const totalLen = Math.max(12, Math.round(seg1 + seg2));

        if (lineProg >= 0.995) {
          lineEl.style.strokeDasharray = 'none';
          lineEl.style.strokeDashoffset = '0';
          lineEl.style.opacity = '1';
        } else {
          lineEl.style.strokeDasharray = `${totalLen} ${totalLen}`;
          lineEl.style.strokeDashoffset = `${(totalLen * (1 - lineProg)).toFixed(1)}`;
          lineEl.style.opacity = lineProg > 0.02 ? '1' : '0';
        }
      }

      if (labelEl) {
        const ySlide = (1 - textProg) * 6;
        labelEl.dataset.align = effectiveAlign;
        labelEl.style.transform = `translate3d(${box.x.toFixed(1)}px, ${(box.y + ySlide).toFixed(1)}px, 0)`;
        labelEl.style.opacity = textProg.toFixed(3);
      }
    }
  }, [annotations]);

  useImperativeHandle(
    projectionHandleRef,
    () => ({
      updateProjections: (frame: WorldAnnotationFrame) => {
        if (frame.worldId !== worldId) {
          return;
        }
        latestFrameRef.current = frame;
        applyLayoutsToDom();
      },
    }),
    [applyLayoutsToDom, worldId],
  );

  useLayoutEffect(() => {
    measureStaticZones();
    applyLayoutsToDom();
  }, [applyLayoutsToDom, measureStaticZones]);

  useEffect(() => {
    const onResize = () => {
      measureStaticZones();
      applyLayoutsToDom();
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [applyLayoutsToDom, measureStaticZones]);

  useGSAP(
    () => {
      if (annotations.length === 0) {
        return;
      }

      if (reducedMotion) {
        entranceCompleteRef.current = true;
        for (const item of annotations) {
          entranceProgressRef.current[item.id] = 1;
        }
        applyLayoutsToDom();
        return;
      }

      entranceCompleteRef.current = false;
      const proxyList: Array<{ p: number }> = [];
      for (const item of annotations) {
        entranceProgressRef.current[item.id] = 0;
        proxyList.push({ p: 0 });
      }
      applyLayoutsToDom();

      const tl = gsap.timeline({
        delay: 0.36,
        onComplete: () => {
          entranceCompleteRef.current = true;
          for (const item of annotations) {
            entranceProgressRef.current[item.id] = 1;
          }
          applyLayoutsToDom();
        },
      });

      annotations.forEach((item, idx) => {
        const proxy = proxyList[idx];
        tl.to(
          proxy,
          {
            p: 1,
            duration: 0.62,
            ease: 'power2.out',
            onUpdate: () => {
              entranceProgressRef.current[item.id] = proxy.p;
              applyLayoutsToDom();
            },
          },
          idx * 0.085,
        );
      });

      return () => {
        tl.kill();
      };
    },
    { dependencies: [worldId, annotations, reducedMotion, applyLayoutsToDom] },
  );

  if (annotations.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={styles.overlay}
      aria-label="Architectural component explanations"
      data-ch05b-annotations={worldId}
      data-annotation-count={annotations.length}
    >
      <svg className={styles.connectorSvg} aria-hidden="true">
        {annotations.map((item) => (
          <polyline
            key={`line-${item.id}`}
            ref={(el) => {
              if (el) lineRefs.current.set(item.id, el);
              else lineRefs.current.delete(item.id);
            }}
            className={styles.connectorLine}
            points="0,0 0,0"
          />
        ))}
      </svg>

      <div className={styles.anchorLayer} aria-hidden="true">
        {annotations.map((item) => (
          <div
            key={`anchor-${item.id}`}
            ref={(el) => {
              if (el) anchorRefs.current.set(item.id, el);
              else anchorRefs.current.delete(item.id);
            }}
            className={styles.anchorDotWrap}
            data-ch05b-anchor={item.id}
          >
            <span className={styles.anchorHalo} />
            <span className={styles.anchorCore} />
          </div>
        ))}
      </div>

      {annotations.map((item) => (
        <div
          key={`label-${item.id}`}
          ref={(el) => {
            if (el) labelRefs.current.set(item.id, el);
            else labelRefs.current.delete(item.id);
          }}
          className={styles.floatingLabel}
          data-align={item.align}
          data-ch05b-label={item.id}
        >
          <h2 className={styles.labelTitle}>{item.title}</h2>
          <p className={styles.labelDesc}>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
