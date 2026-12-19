import type { LineageId, SchematicKind } from '../../types/chapterTwo';
import styles from './ArchitecturalSchematic.module.css';

interface ArchitecturalSchematicProps {
  readonly kind: SchematicKind;
  readonly lineage: LineageId;
  readonly title: string;
  readonly caption: string;
  readonly className?: string;
}

function renderDiagram(kind: SchematicKind) {
  if (kind === 'nv-g80-unified-cuda') {
    return (
      <svg
        className={styles.svg}
        viewBox="0 0 960 560"
        role="img"
        aria-label="Illustrative diagram comparing pre-2006 separate vertex and pixel pipelines with G80 unified scalar processors and CUDA parallel computing"
      >
        <rect width="960" height="560" fill="#0b0c10" />
        <g stroke="rgba(229, 231, 235, 0.14)" strokeWidth="1" fill="none">
          <line x1="44" y1="74" x2="916" y2="74" />
          <line x1="44" y1="240" x2="916" y2="240" strokeDasharray="5 7" />
        </g>

        <text x="48" y="54" className={styles.diagramHeader}>
          ARCHITECTURAL COMPARISON · FIXED SEPARATE STAGES → UNIFIED SCALAR COMPUTE
        </text>

        <text x="48" y="108" className={styles.rowTagLarge}>
          BEFORE G80 · DEDICATED FIXED-ROLE PIPELINES
        </text>

        <rect x="48" y="128" width="408" height="82" className={styles.nodeMuted} />
        <text x="252" y="164" textAnchor="middle" className={styles.nodeTitleLarge}>
          SEPARATE VERTEX SHADER UNITS
        </text>
        <text x="252" y="190" textAnchor="middle" className={styles.nodeSubLarge}>
          FIXED TO GEOMETRY WORKLOADS ONLY
        </text>

        <rect x="488" y="128" width="428" height="82" className={styles.nodeMuted} />
        <text x="702" y="164" textAnchor="middle" className={styles.nodeTitleLarge}>
          SEPARATE PIXEL SHADER UNITS
        </text>
        <text x="702" y="190" textAnchor="middle" className={styles.nodeSubLarge}>
          FIXED TO FRAGMENT &amp; TEXTURE WORKLOADS
        </text>

        <text x="48" y="284" className={styles.rowTagAccentNvidiaLarge}>
          GEFORCE 8800 GTX (G80) &amp; CUDA · NOVEMBER 2006
        </text>

        <rect x="48" y="304" width="868" height="216" className={styles.nodeAccentNvidia} />
        <text x="76" y="344" className={styles.nodeTitleHero}>
          UNIFIED SCALAR STREAM PROCESSOR ARRAY
        </text>

        {Array.from({ length: 6 }, (_, idx) => {
          const x = 76 + idx * 136;
          return (
            <g key={idx}>
              <rect x={x} y="368" width="120" height="84" className={styles.scalarCell} />
              <text x={x + 60} y="405" textAnchor="middle" className={styles.scalarLabel}>
                CORE 0{idx + 1}
              </text>
              <text x={x + 60} y="429" textAnchor="middle" className={styles.scalarSub}>
                SCALAR THREAD
              </text>
            </g>
          );
        })}

        <text x="76" y="490" className={styles.nodeSubLarge}>
          DYNAMIC LOAD SHARING ACROSS VERTEX, PIXEL, AND CUDA PARALLEL THREADS
        </text>
      </svg>
    );
  }

  return (
    <svg
      className={styles.svg}
      viewBox="0 0 960 560"
      role="img"
      aria-label={`Illustrative architecture diagram for ${kind}`}
    >
      <rect width="960" height="560" fill="#0b0c10" />
      <text x="48" y="54" className={styles.diagramHeader}>
        GRAPHICS PIPELINE ARCHITECTURE
      </text>
    </svg>
  );
}

export function ArchitecturalSchematic({
  kind,
  lineage,
  title,
  caption,
  className,
}: ArchitecturalSchematicProps) {
  return (
    <figure
      className={className ? `${styles.wrapper} ${className}` : styles.wrapper}
      data-lineage-accent={lineage}
    >
      <div className={styles.canvasFrame}>{renderDiagram(kind)}</div>
      <figcaption className={styles.captionBar}>
        <span className={styles.titleLine}>{title}</span>
        <span className={styles.captionText}>{caption}</span>
      </figcaption>
    </figure>
  );
}
