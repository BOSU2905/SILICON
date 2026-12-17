import { MONTAGE_PLATES } from '../../data/openingData';
import type { MontagePlateId } from '../../types/opening';
import styles from './SceneMontage.module.css';

function renderProceduralPlateSvg(id: MontagePlateId) {
  switch (id) {
    case 'raster':
      return (
        <svg
          className={styles.svgCanvas}
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="1920" height="1080" fill="#09090B" />
          <g stroke="rgba(229, 231, 235, 0.14)" strokeWidth="1">
            {Array.from({ length: 24 }, (_, idx) => {
              const y = 90 + idx * 38;
              return <line key={y} x1="120" y2={y} y1={y} x2="1800" />;
            })}
            {Array.from({ length: 13 }, (_, idx) => {
              const x = 160 + idx * 133;
              return <line key={x} x1={x} y1="90" x2={x} y2="964" opacity="0.45" />;
            })}
          </g>
          <g stroke="#D4D7DD" strokeWidth="1.5" opacity="0.58">
            <line x1="160" y1="356" x2="1760" y2="356" />
            <line x1="160" y1="432" x2="1360" y2="432" />
            <line x1="293" y1="508" x2="1626" y2="508" opacity="0.42" />
          </g>
          <g fill="#F2F2F0">
            <rect x="692" y="352" width="16" height="8" />
            <rect x="958" y="428" width="24" height="8" opacity="0.72" />
            <rect x="1224" y="504" width="14" height="8" opacity="0.55" />
          </g>
        </svg>
      );

    case 'wireframe':
      return (
        <svg
          className={styles.svgCanvas}
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="1920" height="1080" fill="#09090B" />
          <g stroke="rgba(229, 231, 235, 0.14)" strokeWidth="1">
            {Array.from({ length: 11 }, (_, idx) => {
              const xTop = 480 + idx * 96;
              const xBot = 60 + idx * 180;
              return <line key={idx} x1={xTop} y1="540" x2={xBot} y2="980" />;
            })}
            <line x1="120" y1="540" x2="1800" y2="540" opacity="0.55" />
            <line x1="120" y1="680" x2="1800" y2="680" opacity="0.4" />
            <line x1="120" y1="840" x2="1800" y2="840" opacity="0.3" />
          </g>
          <g fill="none" stroke="#D4D7DD" strokeWidth="1.4" opacity="0.7">
            <polygon points="960,180 1280,350 1280,620 960,790 640,620 640,350" />
            <polygon points="960,260 1180,380 1180,580 960,700 740,580 740,380" opacity="0.55" />
            <line x1="960" y1="180" x2="960" y2="790" />
            <line x1="640" y1="350" x2="1280" y2="620" opacity="0.55" />
            <line x1="1280" y1="350" x2="640" y2="620" opacity="0.55" />
          </g>
        </svg>
      );

    case 'parallel':
      return (
        <svg
          className={styles.svgCanvas}
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="1920" height="1080" fill="#09090B" />
          <g>
            {Array.from({ length: 16 }, (_, col) =>
              Array.from({ length: 8 }, (__, row) => {
                const x = 220 + col * 94;
                const y = 160 + row * 82;
                const isActiveCluster =
                  (col >= 3 && col <= 6 && row >= 1 && row <= 4) ||
                  (col >= 9 && col <= 13 && row >= 2 && row <= 5);
                const isPeak = (col + row) % 5 === 0 && isActiveCluster;
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={x}
                    y={y}
                    width="74"
                    height="62"
                    fill={
                      isPeak
                        ? 'rgba(212, 215, 221, 0.24)'
                        : isActiveCluster
                          ? 'rgba(212, 215, 221, 0.08)'
                          : '#121316'
                    }
                    stroke={
                      isPeak
                        ? 'rgba(242, 242, 240, 0.55)'
                        : 'rgba(229, 231, 235, 0.16)'
                    }
                    strokeWidth="1"
                  />
                );
              }),
            )}
          </g>
        </svg>
      );

    case 'lithography':
      return (
        <svg
          className={styles.svgCanvas}
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="1920" height="1080" fill="#09090B" />
          <g stroke="rgba(229, 231, 235, 0.22)" strokeWidth="1" fill="none">
            <rect x="340" y="130" width="1240" height="720" strokeWidth="1.5" />
            <rect x="390" y="180" width="520" height="290" fill="rgba(255,255,255,0.03)" />
            <rect x="960" y="180" width="570" height="290" fill="rgba(255,255,255,0.05)" />
            <rect x="390" y="510" width="1140" height="110" />
            <rect x="390" y="655" width="360" height="145" />
            <rect x="780" y="655" width="360" height="145" fill="rgba(255,255,255,0.03)" />
            <rect x="1170" y="655" width="360" height="145" />
            <line x1="935" y1="130" x2="935" y2="655" stroke="#D4D7DD" opacity="0.55" />
            <line x1="340" y1="490" x2="1580" y2="490" stroke="#D4D7DD" opacity="0.55" />
          </g>
          <g stroke="rgba(212, 215, 221, 0.35)" strokeWidth="1">
            {Array.from({ length: 14 }, (_, idx) => {
              const x = 415 + idx * 34;
              return <line key={x} x1={x} y1="205" x2={x} y2="445" />;
            })}
            {Array.from({ length: 16 }, (_, idx) => {
              const x = 985 + idx * 33;
              return <line key={x} x1={x} y1="205" x2={x} y2="445" />;
            })}
          </g>
        </svg>
      );
  }
}

export function SceneMontage() {
  return (
    <section
      className={styles.scene}
      data-scene="03"
      aria-label="Scene 03 — Cinematic Technology Montage"
    >
      <div className={styles.letterboxTop} aria-hidden="true" />
      <div className={styles.letterboxBottom} aria-hidden="true" />

      <svg className={styles.grainLayer} aria-hidden="true">
        <filter id="silicon-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#silicon-film-grain)" />
      </svg>

      {MONTAGE_PLATES.map((plate, index) => (
        <article
          key={plate.id}
          className={styles.plate}
          data-montage-plate={index}
          aria-label={plate.title}
        >
          <div className={styles.plateVisual} data-montage-visual={index}>
            {renderProceduralPlateSvg(plate.id)}
          </div>
          <div className={styles.scrim} aria-hidden="true" />

          <div className={styles.captionContainer} data-montage-caption={index}>
            <div className={styles.editorialBlock}>
              <p className={styles.indexLabel}>{plate.indexLabel}</p>
              <h2 className={styles.headline}>{plate.title}</h2>
              <p className={styles.thematicNote}>{plate.thematicNote}</p>
            </div>
            <p className={styles.provenanceTag}>{plate.provenanceTag}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
