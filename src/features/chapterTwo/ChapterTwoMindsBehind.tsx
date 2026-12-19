import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger, gsap, useGSAP } from '../../motion/gsapSetup';
import {
  ATI_LINEAGE,
  CHAPTER_TWO_INTRO,
  NVIDIA_LINEAGE,
  TURNING_POINT_BRANCHES,
  TURNING_POINT_INTRO,
} from '../../data/chapterTwoData';
import type { LineageSectionData } from '../../types/chapterTwo';
import { ArchivalPlate } from './ArchivalPlate';
import styles from './ChapterTwoMindsBehind.module.css';

interface ChapterTwoMindsBehindProps {
  readonly reducedMotion: boolean;
  readonly onChapterEnter?: () => void;
  readonly onChapterComplete?: () => void;
}

type TurningPointFocus = 'all' | 'amd-ati' | 'nvidia-compute';

export function ChapterTwoMindsBehind({
  reducedMotion,
  onChapterEnter,
  onChapterComplete,
}: ChapterTwoMindsBehindProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [branchFocus, setBranchFocus] = useState<TurningPointFocus>('all');
  const hasEnteredCh02Ref = useRef<boolean>(false);
  const completedCh02Ref = useRef<boolean>(false);
  const onChapterEnterRef = useRef(onChapterEnter);
  const onChapterCompleteRef = useRef(onChapterComplete);
  onChapterEnterRef.current = onChapterEnter;
  onChapterCompleteRef.current = onChapterComplete;

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const closingBridge = root.querySelector<HTMLElement>(
      '[data-ch2-section="turning-point"] footer',
    );
    if (!closingBridge) {
      return;
    }

    const completeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            hasEnteredCh02Ref.current &&
            !completedCh02Ref.current
          ) {
            completedCh02Ref.current = true;
            onChapterCompleteRef.current?.();
          }
        }
      },
      { threshold: 0.25 },
    );
    completeObserver.observe(closingBridge);

    return () => {
      completeObserver.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) {
        return;
      }

      const entryTrigger = ScrollTrigger.create({
        id: 'ch02-primary-entry',
        trigger: root,
        start: 'top 58%',
        end: 'bottom 25%',
        onEnter: (self) => {
          if (self.isActive) {
            hasEnteredCh02Ref.current = true;
            onChapterEnterRef.current?.();
          }
        },
        onEnterBack: (self) => {
          if (self.isActive) {
            hasEnteredCh02Ref.current = true;
            onChapterEnterRef.current?.();
          }
        },
      });

      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const revealItems = Array.from(
            root.querySelectorAll<HTMLElement>('[data-ch2-reveal]'),
          );
          const parallaxPlates = Array.from(
            root.querySelectorAll<HTMLElement>('[data-ch2-parallax]'),
          );
          const convergencePaths = Array.from(
            root.querySelectorAll<SVGPathElement>('[data-ch2-path]'),
          );
          const axisWrap = root.querySelector<HTMLElement>('[data-ch2-axis]');

          revealItems.forEach((item) => {
            gsap.fromTo(
              item,
              {
                clipPath: 'inset(0% 0% 100% 0%)',
                y: 16,
              },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                duration: 0.72,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 97%',
                  once: true,
                },
              },
            );
          });

          parallaxPlates.forEach((plateInner) => {
            gsap.fromTo(
              plateInner,
              { yPercent: -3.5, scale: 1.07 },
              {
                yPercent: 3.5,
                scale: 1.03,
                ease: 'none',
                scrollTrigger: {
                  trigger: plateInner.parentElement ?? plateInner,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            );
          });

          if (axisWrap && convergencePaths.length > 0) {
            convergencePaths.forEach((pathEl) => {
              const totalLen = pathEl.getTotalLength();
              gsap.set(pathEl, {
                strokeDasharray: totalLen,
                strokeDashoffset: totalLen,
              });
            });

            gsap.to(convergencePaths, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: axisWrap,
                start: 'top 84%',
                end: 'center 52%',
                scrub: true,
              },
            });
          }

          ScrollTrigger.refresh();
        },
      );

      ScrollTrigger.refresh();

      return () => {
        entryTrigger.kill();
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const renderLineageSpread = (data: LineageSectionData) => {
    const isNvidia = data.id === 'nvidia';
    const [secPlateA, secPlateB] = data.secondaryPlates;

    const editorialContent = (
      <div
        className={isNvidia ? styles.editorialColLeft : styles.editorialColRight}
      >
        <div className={styles.lineageYearRow} data-ch2-reveal>
          <span
            className={`${styles.lineageTick} ${
              isNvidia ? styles.tickNvidia : styles.tickAti
            }`}
            aria-hidden="true"
          />
          <p className={styles.lineageLocation}>{data.locationLine}</p>
        </div>

        <p className={styles.monumentalYear} data-ch2-reveal>
          {data.yearAnchor}
        </p>
        <p className={styles.companyName} data-ch2-reveal>
          {data.sectionCode}
        </p>
        <h3 className={styles.sectionHeading} data-ch2-reveal>
          {data.title}
        </h3>

        <div className={styles.narrativeStack} data-ch2-reveal>
          <p className={styles.leadNarrative}>{data.thesis}</p>
          {data.narrativeParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className={styles.bodyNarrative}>
              {paragraph}
            </p>
          ))}
          <p className={styles.incorporationMeta}>{data.incorporationNote}</p>
        </div>

        <h4 className={styles.blockSubheader} data-ch2-reveal>
          FOUNDING MINDS
        </h4>
        <ul className={styles.founderLedger}>
          {data.founders.map((founder) => (
            <li
              key={founder.name}
              className={styles.founderRow}
              data-ch2-reveal
            >
              <div className={styles.founderHeader}>
                <span className={styles.founderName}>{founder.name}</span>
                <span className={styles.founderRole}>{founder.role}</span>
              </div>
              <p className={styles.founderSummary}>{founder.lineageSummary}</p>
            </li>
          ))}
        </ul>
        <p className={styles.provenanceGapNote}>{data.portraitGapNote}</p>

        <h4 className={styles.blockSubheader} data-ch2-reveal>
          EARLY TRAJECTORY
        </h4>
        <ol className={styles.milestoneList}>
          {data.milestones.map((item) => (
            <li
              key={item.year}
              className={styles.milestoneItem}
              data-ch2-reveal
            >
              <span className={styles.milestoneYear}>{item.year}</span>
              <h5 className={styles.milestoneTitle}>{item.title}</h5>
              <p className={styles.milestoneDetail}>{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    );

    const visualContent = (
      <div className={isNvidia ? styles.visualColRight : styles.visualColLeft}>
        <ArchivalPlate
          asset={data.primaryPlate}
          variant="primary"
          parallax={!reducedMotion}
          accent={data.id}
        />
        <div className={styles.secondaryPlateGrid}>
          {secPlateA ? (
            <ArchivalPlate
              asset={secPlateA}
              variant="secondary"
              accent={data.id}
            />
          ) : null}
          {secPlateB ? (
            <ArchivalPlate
              asset={secPlateB}
              variant="secondary"
              accent={data.id}
              className={styles.secondaryStaggered}
            />
          ) : null}
        </div>
      </div>
    );

    return (
      <article
        key={data.id}
        className={styles.lineageSpread}
        data-ch2-section={data.id}
        aria-label={data.sectionCode}
      >
        {isNvidia ? (
          <>
            {editorialContent}
            {visualContent}
          </>
        ) : (
          <>
            {visualContent}
            {editorialContent}
          </>
        )}
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="chapter-02-minds-behind"
      className={styles.chapterSection}
      data-chapter="02"
      aria-label="Chapter 02 — The Minds Behind"
    >
      <div className={styles.innerFrame}>
        {/* SECTION 01 — TWO BEGINNINGS */}
        <header
          className={styles.beginningsBand}
          data-ch2-section="beginnings"
        >
          <div className={styles.chapterHeaderMeta}>
            <span className={styles.chapterKicker}>
              {CHAPTER_TWO_INTRO.chapterCode}
            </span>
            <span className={styles.chapterSpanMeta}>
              {CHAPTER_TWO_INTRO.spanMeta}
            </span>
          </div>

          <div className={styles.beginningsGrid}>
            <div className={styles.beginningsHeroCol} data-ch2-reveal>
              <p className={styles.sectionCode}>
                {CHAPTER_TWO_INTRO.sectionCode}
              </p>
              <h2 className={styles.chapterDisplayTitle}>
                {CHAPTER_TWO_INTRO.title}
              </h2>
            </div>

            <div className={styles.beginningsCopyCol} data-ch2-reveal>
              <p className={styles.leadNarrative}>{CHAPTER_TWO_INTRO.lead}</p>
              <p className={styles.bodyNarrative}>{CHAPTER_TWO_INTRO.body}</p>
            </div>
          </div>

          <div className={styles.originRailPair} data-ch2-reveal>
            {CHAPTER_TWO_INTRO.originCoords.map((coord) => (
              <div
                key={coord.lineage}
                className={`${styles.originRailItem} ${
                  coord.lineage === 'nvidia'
                    ? styles.originRailNvidia
                    : styles.originRailAti
                }`}
              >
                <span className={styles.originRailYear}>{coord.year}</span>
                <span className={styles.originRailLabel}>{coord.label}</span>
                <p className={styles.originRailDesc}>{coord.summary}</p>
              </div>
            ))}
          </div>
        </header>

        {/* SECTION 02 — NVIDIA */}
        {renderLineageSpread(NVIDIA_LINEAGE)}

        {/* SECTION 03 — ATI TECHNOLOGIES */}
        {renderLineageSpread(ATI_LINEAGE)}

        {/* SECTION 04 — THE TURNING POINT (2006) */}
        <div
          className={styles.turningPointBand}
          data-ch2-section="turning-point"
        >
          <div className={styles.turningHeader}>
            <div className={styles.turningTitleCol} data-ch2-reveal>
              <p className={styles.sectionCode}>
                {TURNING_POINT_INTRO.sectionCode}
              </p>
              <h3 className={styles.chapterDisplayTitle}>
                {TURNING_POINT_INTRO.year}
              </h3>
            </div>

            <div className={styles.turningLeadCol} data-ch2-reveal>
              <h4 className={styles.sectionHeading}>
                {TURNING_POINT_INTRO.title}
              </h4>
              <p className={styles.bodyNarrative}>
                {TURNING_POINT_INTRO.lead}
              </p>
            </div>
          </div>

          <div className={styles.convergenceAxisWrap} data-ch2-axis>
            <div className={styles.convergenceLabels}>
              <span
                className={`${styles.axisEndpoint} ${styles.axisEndpointNvidia}`}
              >
                1993 · NVIDIA LINEAGE
              </span>
              <span
                className={`${styles.axisEndpoint} ${styles.axisEndpointAti}`}
              >
                1985 · ATI LINEAGE
              </span>
            </div>

            <svg
              className={styles.convergenceSvg}
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                data-ch2-path
                d="M 110 8 C 220 96, 460 112, 600 128"
                fill="none"
                stroke={
                  branchFocus === 'nvidia-compute'
                    ? 'var(--accent-nvidia)'
                    : 'rgba(212, 215, 221, 0.56)'
                }
                strokeWidth={branchFocus === 'nvidia-compute' ? 2 : 1.25}
              />
              <path
                data-ch2-path
                d="M 1090 8 C 980 96, 740 112, 600 128"
                fill="none"
                stroke={
                  branchFocus === 'amd-ati'
                    ? 'var(--accent-radeon)'
                    : 'rgba(212, 215, 221, 0.56)'
                }
                strokeWidth={branchFocus === 'amd-ati' ? 2 : 1.25}
              />
              <path
                data-ch2-path
                d="M 600 128 L 600 180"
                fill="none"
                stroke="rgba(212, 215, 221, 0.65)"
                strokeWidth="1.25"
              />
            </svg>

            <p className={styles.convergenceNodeTag}>
              2006 CONVERGENCE THRESHOLD
            </p>
          </div>

          <div
            className={styles.branchControls}
            role="group"
            aria-label="Inspect 2006 convergence branch"
          >
            <button
              type="button"
              className={`${styles.branchButton} ${
                branchFocus === 'all' ? styles.branchButtonActiveAll : ''
              }`}
              aria-pressed={branchFocus === 'all'}
              onClick={() => setBranchFocus('all')}
            >
              BOTH 2006 SHIFTS
            </button>
            <button
              type="button"
              className={`${styles.branchButton} ${
                branchFocus === 'amd-ati' ? styles.branchButtonActiveAti : ''
              }`}
              aria-pressed={branchFocus === 'amd-ati'}
              onClick={() => setBranchFocus('amd-ati')}
            >
              AMD + ATI → RADEON (OCT 2006)
            </button>
            <button
              type="button"
              className={`${styles.branchButton} ${
                branchFocus === 'nvidia-compute'
                  ? styles.branchButtonActiveNvidia
                  : ''
              }`}
              aria-pressed={branchFocus === 'nvidia-compute'}
              onClick={() => setBranchFocus('nvidia-compute')}
            >
              G80 + CUDA (NOV 2006)
            </button>
          </div>

          <div className={styles.turningGrid}>
            {TURNING_POINT_BRANCHES.map((branch) => {
              const isFocused = branchFocus === branch.id;
              const isDimmed = branchFocus !== 'all' && !isFocused;

              return (
                <article
                  key={branch.id}
                  className={`${styles.branchColumn} ${
                    isDimmed ? styles.branchDimmed : ''
                  } ${
                    isFocused && branch.id === 'amd-ati'
                      ? styles.branchFocusedAti
                      : isFocused && branch.id === 'nvidia-compute'
                        ? styles.branchFocusedNvidia
                        : ''
                  }`}
                  data-ch2-branch={branch.id}
                >
                  <span className={styles.branchDateCode}>
                    {branch.dateCode}
                  </span>
                  <h4 className={styles.branchHeadline}>{branch.headline}</h4>
                  <p className={styles.branchSummary}>{branch.summary}</p>
                  <p className={styles.branchHeritage}>
                    {branch.heritageOutcome}
                  </p>
                  <p className={styles.branchFilingNote}>
                    {branch.primaryFilingNote}
                  </p>
                  <ArchivalPlate
                    asset={branch.plate}
                    variant="secondary"
                    accent={branch.id === 'amd-ati' ? 'ati' : 'nvidia'}
                  />
                </article>
              );
            })}
          </div>

          <footer className={styles.chapterBridge}>
            <span className={styles.bridgeLine} aria-hidden="true" />
            <p className={styles.bridgeText}>
              END OF CHAPTER 02 · CONTINUES IN CHAPTER 03 — THE EVOLUTION
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}
