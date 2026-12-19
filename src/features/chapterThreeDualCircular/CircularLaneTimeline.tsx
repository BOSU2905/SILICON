import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import {
  DUAL_VISIBLE_NEIGHBOR_RADIUS,
  DUAL_YEAR_STEP_DEG,
} from '../../data/chapterThreeDualCircularData';
import { gsap } from '../../motion/gsapSetup';
import type {
  DualLaneConfig,
  DualYearGpuStation,
  LaneVisualState,
  TimelineOwnershipSource,
} from '../../types/chapterThreeDualCircular';
import styles from './CircularLaneTimeline.module.css';

interface CircularLaneTimelineProps {
  readonly lane: DualLaneConfig;
  readonly activeIndex: number;
  readonly visualState: LaneVisualState;
  readonly reducedMotion: boolean;
  readonly ringRef: RefObject<HTMLDivElement | null>;
  readonly onPointerActivate: (pointerType: string) => void;
  readonly onKeyboardFocusActivate: () => void;
  readonly onSelectYearIndex: (
    index: number,
    source: TimelineOwnershipSource,
  ) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function renderStationVisual(station: DualYearGpuStation) {
  return (
    <figure className={styles.gpuVisualFrame}>
      {station.imageSrc ? (
        <div className={styles.gpuImageSurface}>
          <img
            src={station.imageSrc}
            alt={station.imageAlt ?? station.productName}
            width={station.imageWidth}
            height={station.imageHeight}
            loading="lazy"
            decoding="async"
            className={styles.gpuPhoto}
          />
        </div>
      ) : (
        <div
          className={styles.gpuPlaceholderSurface}
          aria-label={`Prototype visual slot for ${station.productName}`}
        >
          <div className={styles.placeholderMeta}>
            <span>{station.vendorDisplayName}</span>
            <span>{station.yearLabel}</span>
          </div>
          <div className={styles.placeholderCenterSilhouette}>
            <span className={styles.placeholderModelGhost}>
              {station.productName}
            </span>
            <span className={styles.placeholderNotice}>
              {station.placeholderTag ?? 'PROTOTYPE PLACEHOLDER · ASSET PENDING'}
            </span>
          </div>
        </div>
      )}
    </figure>
  );
}

export function CircularLaneTimeline({
  lane,
  activeIndex,
  visualState,
  reducedMotion,
  ringRef,
  onPointerActivate,
  onKeyboardFocusActivate,
  onSelectYearIndex,
}: CircularLaneTimelineProps) {
  const laneRef = useRef<HTMLElement>(null);
  const transitionStageRef = useRef<HTMLDivElement>(null);
  const originTraceRef = useRef<HTMLSpanElement>(null);
  const incomingMediaRef = useRef<HTMLDivElement>(null);
  const incomingYearRef = useRef<HTMLSpanElement>(null);
  const incomingTitleRef = useRef<HTMLHeadingElement>(null);
  const exitingLayerRef = useRef<HTMLDivElement>(null);

  const prevIndexRef = useRef<number>(activeIndex);
  const entranceVectorRef = useRef<{ fromX: number; fromY: number }>({
    fromX: 0,
    fromY: 0,
  });
  const entranceTlRef = useRef<gsap.core.Timeline | null>(null);

  const [exitingStation, setExitingStation] =
    useState<DualYearGpuStation | null>(null);

  const isLeft = lane.side === 'left';
  const baseDeg = isLeft ? 90 : -90;
  const stepSign = isLeft ? 1 : -1;

  const rimTicks: number[] = [];
  for (let i = -2; i <= 26; i += 1) {
    rimTicks.push(baseDeg + stepSign * (i * 7.5));
  }

  const activeStation = lane.stations[activeIndex];

  // Radial-origin entrance triggered strictly when active year index changes (never on hover switches)
  useLayoutEffect(() => {
    const prevIdx = prevIndexRef.current;
    if (activeIndex === prevIdx) {
      return;
    }

    const previousStation = lane.stations[prevIdx];
    const direction = activeIndex > prevIdx ? 1 : -1;
    prevIndexRef.current = activeIndex;

    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (prefersReduced) {
      entranceTlRef.current?.kill();
      if (originTraceRef.current) {
        gsap.set(originTraceRef.current, { autoAlpha: 0 });
      }
      setExitingStation(null);
      return;
    }

    const laneEl = laneRef.current;
    const stageEl = transitionStageRef.current;
    const activeNodeEl = laneEl?.querySelector<HTMLElement>(
      `[data-ch03c-station="${lane.vendor}-${activeStation.yearLabel}"]`,
    );

    let fromX = isLeft ? -132 : 132;
    let fromY = direction * 46;

    if (activeNodeEl && stageEl) {
      const nodeRect = activeNodeEl.getBoundingClientRect();
      const stageRect = stageEl.getBoundingClientRect();
      if (nodeRect.width >= 0 && stageRect.width > 0) {
        const rawDx =
          nodeRect.left +
          nodeRect.width / 2 -
          (stageRect.left + stageRect.width / 2);
        const rawDy =
          nodeRect.top +
          nodeRect.height / 2 -
          (stageRect.top + stageRect.height / 2);
        fromX = clamp(rawDx * 0.42, -190, 190);
        fromY = clamp(rawDy * 0.42 + direction * 22, -135, 135);
      }
    }

    entranceVectorRef.current = { fromX, fromY };
    entranceTlRef.current?.kill();

    if (originTraceRef.current) {
      const angleDeg = (Math.atan2(-fromY, -fromX) * 180) / Math.PI;
      gsap.set(originTraceRef.current, {
        x: fromX * 0.72,
        y: fromY * 0.72,
        scale: 0.4,
        rotation: angleDeg,
        autoAlpha: 0.55,
      });
    }

    // Set initial frame synchronously before paint to guarantee zero jump/flicker
    if (incomingMediaRef.current) {
      gsap.set(incomingMediaRef.current, {
        x: fromX,
        y: fromY,
        scale: 0.66,
        autoAlpha: 0,
        clipPath: isLeft ? 'inset(6% 18% 6% 0%)' : 'inset(6% 0% 6% 18%)',
      });
    }
    if (incomingYearRef.current) {
      gsap.set(incomingYearRef.current, {
        x: fromX * 0.34,
        y: fromY * 0.28,
        autoAlpha: 0,
      });
    }
    if (incomingTitleRef.current) {
      gsap.set(incomingTitleRef.current, {
        x: fromX * 0.22,
        y: fromY * 0.18,
        autoAlpha: 0,
      });
    }

    setExitingStation(previousStation);
  }, [activeIndex, activeStation.yearLabel, isLeft, lane.stations, lane.vendor, reducedMotion]);

  useEffect(() => {
    const mediaEl = incomingMediaRef.current;
    const yearEl = incomingYearRef.current;
    const titleEl = incomingTitleRef.current;

    if (!exitingStation || !mediaEl || !yearEl || !titleEl) {
      return;
    }

    const { fromX, fromY } = entranceVectorRef.current;
    entranceTlRef.current?.kill();
    const tl = gsap.timeline({
      onComplete: () => {
        setExitingStation(null);
      },
    });
    entranceTlRef.current = tl;

    const activePulseEl = laneRef.current?.querySelector<HTMLElement>(
      `[data-ch03c-station="${lane.vendor}-${activeStation.yearLabel}"] [data-ch03c-pulse]`,
    );
    if (activePulseEl) {
      tl.fromTo(
        activePulseEl,
        { scale: 0.7, autoAlpha: 0.72 },
        {
          scale: 2.25,
          autoAlpha: 0,
          duration: 0.46,
          ease: 'power2.out',
        },
        0,
      );
    }

    if (originTraceRef.current) {
      tl.to(
        originTraceRef.current,
        {
          x: fromX * 0.14,
          y: fromY * 0.14,
          scale: 1.15,
          autoAlpha: 0,
          duration: 0.42,
          ease: 'power2.out',
        },
        0,
      );
    }

    if (exitingLayerRef.current) {
      tl.fromTo(
        exitingLayerRef.current,
        { x: 0, y: 0, scale: 1, autoAlpha: 0.88 },
        {
          x: -fromX * 0.45,
          y: -fromY * 0.48,
          scale: 0.88,
          autoAlpha: 0,
          duration: 0.3,
          ease: 'power2.in',
        },
        0,
      );
    }

    tl.to(
      mediaEl,
      {
        x: 0,
        y: 0,
        scale: 1,
        autoAlpha: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.54,
        ease: 'back.out(1.12)',
      },
      0.04,
    )
      .to(
        yearEl,
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.34,
          ease: 'power2.out',
        },
        0.1,
      )
      .to(
        titleEl,
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.38,
          ease: 'power3.out',
        },
        0.17,
      );

    // Ensure card settles visibly even if rAF pauses right after a fast wheel burst
    const safetyTimer = window.setTimeout(() => {
      if (entranceTlRef.current === tl && tl.isActive()) {
        tl.progress(1);
      }
    }, 850);

    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [activeStation.yearLabel, exitingStation, lane.vendor]);

  useEffect(() => {
    return () => {
      entranceTlRef.current?.kill();
    };
  }, []);

  const handleLaneKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      onSelectYearIndex(
        Math.min(lane.stations.length - 1, activeIndex + 1),
        'keyboard',
      );
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      onSelectYearIndex(Math.max(0, activeIndex - 1), 'keyboard');
    }
  };

  return (
    <section
      ref={laneRef}
      className={styles.lanePane}
      tabIndex={0}
      data-side={lane.side}
      data-vendor={lane.vendor}
      data-lane-state={visualState}
      data-ch03c-lane={lane.vendor}
      data-active-year={activeStation.yearLabel}
      aria-label={`${lane.brandTitle} timeline, active year ${activeStation.yearLabel}: ${activeStation.productName}`}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') {
          onPointerActivate(event.pointerType);
        }
      }}
      onPointerMove={(event) => {
        if (event.pointerType !== 'touch' && visualState === 'idle') {
          onPointerActivate(event.pointerType);
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch') {
          onPointerActivate('touch');
        }
      }}
      onFocus={onKeyboardFocusActivate}
      onKeyDown={handleLaneKeyDown}
    >
      <div
        className={styles.ambientField}
        data-ch03c-ambient={lane.vendor}
        aria-hidden="true"
      />

      <span className={styles.focalNotch} aria-hidden="true" />

      <div
        ref={ringRef}
        className={styles.circularRing}
        data-ch03c-ring={lane.vendor}
      >
        <div className={styles.innerOrbitalRule} aria-hidden="true" />

        {rimTicks.map((deg) => (
          <span
            key={`tick-${lane.vendor}-${deg}`}
            className={styles.rimTick}
            style={{ '--tick-angle': deg } as CSSProperties}
            aria-hidden="true"
          />
        ))}

        {lane.stations.map((station) => {
          const stationAngle =
            baseDeg + stepSign * (station.index * DUAL_YEAR_STEP_DEG);
          const dist = Math.abs(station.index - activeIndex);
          const visibility =
            dist === 0
              ? 'active'
              : dist <= DUAL_VISIBLE_NEIGHBOR_RADIUS
                ? 'adjacent'
                : 'hidden';

          return (
            <div
              key={station.id}
              className={styles.stationAnchor}
              style={{ '--station-angle': stationAngle } as CSSProperties}
            >
              <button
                type="button"
                className={styles.stationButton}
                data-visibility={visibility}
                data-ch03c-station={`${lane.vendor}-${station.yearLabel}`}
                tabIndex={visibility === 'hidden' ? -1 : 0}
                aria-hidden={visibility === 'hidden' ? true : undefined}
                aria-current={visibility === 'active' ? 'step' : undefined}
                aria-label={`${lane.brandTitle} ${station.yearLabel} — ${station.productName}`}
                onClick={(event) => {
                  const source: TimelineOwnershipSource =
                    event.detail === 0 ? 'keyboard' : 'pointer';
                  onSelectYearIndex(station.index, source);
                }}
              >
                <span className={styles.stationDot} aria-hidden="true" />
                <span
                  className={styles.stationPulseRing}
                  data-ch03c-pulse={`${lane.vendor}-${station.yearLabel}`}
                  aria-hidden="true"
                />
                <span className={styles.stationYearTag}>
                  {station.yearLabel}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div
        className={styles.gpuFocusStage}
        data-ch03c-focus-gpu={lane.vendor}
      >
        <header className={styles.laneHeaderBar}>
          <span className={styles.brandIdentity}>
            <span className={styles.brandDot} aria-hidden="true" />
            {lane.brandTitle}
          </span>
          <span className={styles.srOnly}>
            {visualState === 'inactive'
              ? 'Inactive stationary timeline'
              : 'Active timeline'}
          </span>
        </header>

        <div ref={transitionStageRef} className={styles.transitionStage}>
          <span
            ref={originTraceRef}
            className={styles.radialOriginTrace}
            data-ch03c-origin-trace={lane.vendor}
            aria-hidden="true"
          />
          <div className={styles.incomingContent}>
            <div ref={incomingMediaRef} data-ch03c-incoming-media={lane.vendor}>
              {renderStationVisual(activeStation)}
            </div>

            <div className={styles.productIdentity}>
              <span
                ref={incomingYearRef}
                className={styles.activeYearDisplay}
                data-ch03c-active-year={lane.vendor}
              >
                {activeStation.yearLabel}
              </span>
              <h3
                ref={incomingTitleRef}
                className={styles.productTitle}
                data-ch03c-product-name={lane.vendor}
              >
                {activeStation.productName}
              </h3>
            </div>
          </div>

          {exitingStation && (
            <div
              ref={exitingLayerRef}
              className={styles.exitingLayer}
              data-ch03c-exiting={lane.vendor}
              aria-hidden="true"
            >
              {renderStationVisual(exitingStation)}
              <div className={styles.productIdentity}>
                <span className={styles.activeYearDisplay}>
                  {exitingStation.yearLabel}
                </span>
                <p className={styles.productTitle}>
                  {exitingStation.productName}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
