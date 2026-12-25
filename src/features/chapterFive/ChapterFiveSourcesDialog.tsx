import { useEffect, useId, useRef } from 'react';
import { CHAPTER_FIVE_SOURCES } from './chapterFiveContent';
import styles from './ChapterFiveSourcesDialog.module.css';

interface ChapterFiveSourcesDialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function ChapterFiveSourcesDialog({
  open,
  onClose,
}: ChapterFiveSourcesDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback outside-click dismissal when HTMLDialogElement.closedBy is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = dialog.open && isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && dialog.open && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.sourcesDialog}
      aria-labelledby={headingId}
      onClose={handleClose}
      data-ch05-sources-dialog
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <header className={styles.dialogHeader}>
        <div className={styles.headerMeta}>
          <span className={styles.eyebrow}>CHAPTER 05 · TASK 60 SOURCE REGISTRY</span>
          <h1 id={headingId} className={styles.dialogTitle}>
            Primary Sources and Archive
          </h1>
        </div>
        <form method="dialog" className={styles.closeForm}>
          <button
            type="submit"
            className={styles.closeBtn}
            autoFocus
            data-ch05-sources-close
          >
            CLOSE · ESC
          </button>
        </form>
      </header>

      <div className={styles.scrollBody}>
        <p className={styles.introNote}>
          Verified technical publications, hardware architecture documentation, national
          laboratory records, and open scene standards cited across Chapter 05 (S5-01 through
          S5-23).
        </p>

        <ul className={styles.sourceList}>
          {CHAPTER_FIVE_SOURCES.map((entry) => (
            <li key={entry.id} className={styles.sourceItem} data-ch05-source-id={entry.id}>
              <div className={styles.sourceTopRow}>
                <span className={styles.sourceId}>
                  {entry.id} · {entry.theme}
                </span>
                <span className={styles.sourceMeta}>
                  {entry.date} · {entry.epistemicScope}
                </span>
              </div>
              <h2 className={styles.sourceTitle}>{entry.title}</h2>
              <p className={styles.sourceOrg}>{entry.authorsOrOrg}</p>
              <a
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sourceLink}
              >
                {entry.url}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
