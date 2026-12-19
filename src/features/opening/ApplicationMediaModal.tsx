import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from '../../motion/gsapSetup';
import type { GpuApplicationBeat } from '../../types/opening';
import styles from './ApplicationMediaModal.module.css';

export interface ModalOriginCapture {
  readonly panelEl: HTMLElement | null;
  readonly initialRect: DOMRect | null;
  readonly initialTime: number;
}

interface ApplicationMediaModalProps {
  readonly beat: GpuApplicationBeat | null;
  readonly origin: ModalOriginCapture | null;
  readonly reducedMotion: boolean;
  readonly onClose: () => void;
}

function isRectVisibleInViewport(rect: DOMRect | undefined): rect is DOMRect {
  if (!rect || rect.width < 24 || rect.height < 24) {
    return false;
  }
  return (
    rect.right > 0 &&
    rect.left < window.innerWidth &&
    rect.bottom > 0 &&
    rect.top < window.innerHeight
  );
}

export function ApplicationMediaModal({
  beat,
  origin,
  reducedMotion,
  onClose,
}: ApplicationMediaModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const topBarRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const isClosingRef = useRef(false);
  const activeAnimRef = useRef<gsap.core.Timeline | null>(null);

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    activeAnimRef.current?.kill();
    activeAnimRef.current = null;
    videoRef.current?.pause();
    if (dialog) {
      dialog.removeAttribute('data-backdrop-visible');
      gsap.set(dialog, { clearProps: 'transform,opacity' });
      if (dialog.open) {
        dialog.close();
      }
    }
    isClosingRef.current = false;
    onClose();
  }, [onClose]);

  const initiateClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || isClosingRef.current) {
      return;
    }

    isClosingRef.current = true;
    videoRef.current?.pause();
    dialog.setAttribute('data-backdrop-visible', 'false');

    activeAnimRef.current?.kill();

    if (reducedMotion) {
      finishClose();
      return;
    }

    const revealTargets = [footerRef.current, topBarRef.current].filter(
      (n): n is HTMLElement => Boolean(n),
    );

    const tl = gsap.timeline({
      onComplete: finishClose,
    });
    activeAnimRef.current = tl;

    if (revealTargets.length > 0) {
      tl.to(revealTargets, { autoAlpha: 0, y: 6, duration: 0.14, ease: 'power2.in' }, 0);
    }

    const liveOriginRect = origin?.panelEl?.getBoundingClientRect();
    const targetRect = dialog.getBoundingClientRect();

    if (isRectVisibleInViewport(liveOriginRect) && targetRect.width > 0 && targetRect.height > 0) {
      const dx =
        liveOriginRect.left +
        liveOriginRect.width * 0.5 -
        (targetRect.left + targetRect.width * 0.5);
      const dy =
        liveOriginRect.top +
        liveOriginRect.height * 0.5 -
        (targetRect.top + targetRect.height * 0.5);
      const sx = Math.max(0.22, liveOriginRect.width / targetRect.width);
      const sy = Math.max(0.28, liveOriginRect.height / targetRect.height);

      tl.to(
        dialog,
        {
          x: dx,
          y: dy,
          scaleX: sx,
          scaleY: sy,
          opacity: 0.25,
          transformOrigin: 'center center',
          duration: 0.42,
          ease: 'power3.inOut',
        },
        0.04,
      );
    } else {
      tl.to(
        dialog,
        {
          y: 16,
          scale: 0.93,
          opacity: 0,
          transformOrigin: 'center center',
          duration: 0.26,
          ease: 'power2.in',
        },
        0.04,
      );
    }
  }, [finishClose, origin, reducedMotion]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (!beat) {
      activeAnimRef.current?.kill();
      activeAnimRef.current = null;
      isClosingRef.current = false;
      dialog.removeAttribute('data-backdrop-visible');
      gsap.set(dialog, { clearProps: 'transform,opacity' });
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    isClosingRef.current = false;
    activeAnimRef.current?.kill();
    gsap.set(dialog, { clearProps: 'transform,opacity' });

    if (!dialog.open) {
      dialog.showModal();
    }

    const revealTargets = [topBarRef.current, footerRef.current].filter(
      (n): n is HTMLElement => Boolean(n),
    );

    const video = videoRef.current;
    if (video && !reducedMotion) {
      void video.play().catch(() => {
        // Controls remain available if autoplay is paused
      });
    }

    const rafId = window.requestAnimationFrame(() => {
      if (dialog.open && !isClosingRef.current) {
        dialog.setAttribute('data-backdrop-visible', 'true');
      }
    });

    const initialRect = origin?.initialRect;
    const targetRect = dialog.getBoundingClientRect();

    if (
      reducedMotion ||
      !initialRect ||
      initialRect.width < 24 ||
      targetRect.width <= 0 ||
      targetRect.height <= 0
    ) {
      gsap.set(dialog, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 });
      if (revealTargets.length > 0) {
        gsap.set(revealTargets, { autoAlpha: 1, y: 0 });
      }
      return () => {
        window.cancelAnimationFrame(rafId);
      };
    }

    const dx =
      initialRect.left +
      initialRect.width * 0.5 -
      (targetRect.left + targetRect.width * 0.5);
    const dy =
      initialRect.top +
      initialRect.height * 0.5 -
      (targetRect.top + targetRect.height * 0.5);
    const sx = Math.max(0.22, initialRect.width / targetRect.width);
    const sy = Math.max(0.28, initialRect.height / targetRect.height);

    if (revealTargets.length > 0) {
      gsap.set(revealTargets, { autoAlpha: 0, y: 10 });
    }

    const openTl = gsap.timeline({
      onComplete: () => {
        activeAnimRef.current = null;
      },
    });
    activeAnimRef.current = openTl;

    openTl.fromTo(
      dialog,
      {
        x: dx,
        y: dy,
        scaleX: sx,
        scaleY: sy,
        opacity: 0.9,
        transformOrigin: 'center center',
      },
      {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        opacity: 1,
        duration: 0.52,
        ease: 'power3.out',
      },
      0,
    );

    if (revealTargets.length > 0) {
      openTl.to(
        revealTargets,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.05,
          ease: 'power2.out',
        },
        0.24,
      );
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      openTl.kill();
    };
  }, [beat, origin, reducedMotion]);

  // Route Escape and outer backdrop clicks through coordinated reverse contraction
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    let pressedOutside = false;

    const isOutsideDialog = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      initiateClose();
    };

    const handleCloseUnexpected = () => {
      if (!isClosingRef.current) {
        finishClose();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutsideDialog(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(event) && dialog.open) {
        initiateClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleCloseUnexpected);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleCloseUnexpected);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [finishClose, initiateClose]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.viewerDialog}
      aria-labelledby="ch01-media-viewer-title"
      data-ch01-media-modal
      data-domain-active={beat?.id ?? 'none'}
      {...({ closedby: 'closerequest' } as Record<string, string>)}
    >
      {beat ? (
        <div className={styles.viewerShell}>
          <header ref={topBarRef} className={styles.viewerTopBar}>
            <div className={styles.viewerMeta}>
              <span className={styles.viewerIndex}>
                TODAY · {beat.indexLabel} / 05
              </span>
              <h2 id="ch01-media-viewer-title" className={styles.viewerTitle}>
                {beat.title}
              </h2>
            </div>

            <button
              type="button"
              className={styles.closeBtn}
              onClick={initiateClose}
              aria-label={`Close ${beat.title} media viewer`}
              data-ch01-modal-close
              autoFocus
            >
              <span>CLOSE</span>
              <span className={styles.escHint} aria-hidden="true">
                ESC
              </span>
            </button>
          </header>

          {beat.video ? (
            <div className={styles.mediaStage}>
              <video
                key={beat.id}
                ref={videoRef}
                className={styles.mediaVideo}
                width={beat.video.width}
                height={beat.video.height}
                poster={beat.video.posterSrc}
                autoPlay={!reducedMotion}
                controls
                loop
                muted
                playsInline
                preload="auto"
                data-ch01-modal-video
                onLoadedMetadata={(event) => {
                  const vid = event.currentTarget;
                  const startT = origin?.initialTime ?? 0;
                  if (startT > 0.05 && Number.isFinite(vid.duration) && startT < vid.duration - 0.1) {
                    vid.currentTime = startT;
                  }
                }}
              >
                <source src={beat.video.webmSrc} type="video/webm" />
                <source src={beat.video.mp4Src} type="video/mp4" />
              </video>
            </div>
          ) : null}

          <footer ref={footerRef} className={styles.viewerFooter}>
            <p className={styles.viewerExplanation} data-ch01-modal-explanation>
              {beat.viewerExplanation}
            </p>
            {beat.video ? (
              <p className={styles.viewerCredit}>
                {beat.video.creditLine} · {beat.video.licenseLabel}
              </p>
            ) : null}
          </footer>
        </div>
      ) : null}
    </dialog>
  );
}
