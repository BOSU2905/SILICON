import styles from './SceneTunnel.module.css';

const TUNNEL_FRAME_INDICES = [0, 1, 2, 3, 4, 5, 6] as const;

export function SceneTunnel() {
  return (
    <section
      className={styles.scene}
      data-scene="02"
      aria-label="Scene 02 — Expanding Architectural Frame Tunnel"
    >
      <div className={styles.stage} data-tunnel-stage>
        {TUNNEL_FRAME_INDICES.map((index) => (
          <div
            key={index}
            className={styles.frame}
            data-tunnel-frame={index}
            aria-hidden="true"
          />
        ))}
        <div className={styles.crosshair} data-tunnel-crosshair aria-hidden="true" />
      </div>

      <p className={styles.captionBar} data-tunnel-caption>
        02 // PASSING THROUGH THE ARCHITECTURE
      </p>
    </section>
  );
}
