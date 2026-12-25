import { useEffect, useRef } from 'react';
import styles from './CustomDotCursor.module.css';

const ROOT_ACTIVE_CLASS = 'silicon-custom-cursor';
const OFFSCREEN_TRANSFORM = 'translate3d(-100px, -100px, 0)';
const SETTLE_THRESHOLD_PX = 0.15;
const FOLLOW_SPEED = 45;

const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"], [contenteditable=""]';

const INTERACTIVE_SELECTOR =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), [role="tab"]:not([aria-disabled="true"]), [role="link"], summary, label[for], input[type="button"]:not(:disabled), input[type="submit"]:not(:disabled), input[type="reset"]:not(:disabled), input[type="checkbox"]:not(:disabled), input[type="radio"]:not(:disabled), input[type="range"]:not(:disabled), [data-ch04-pin], [data-cursor="interactive"]';

function resolveElement(target: EventTarget | null): Element | null {
  if (target instanceof Element) {
    return target;
  }
  if (target instanceof Node) {
    return target.parentElement;
  }
  return null;
}

function addMediaChangeListener(
  mq: MediaQueryList,
  listener: () => void,
): () => void {
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }
  mq.addListener(listener);
  return () => mq.removeListener(listener);
}

/**
 * Global minimalist monochrome dot cursor for fine-pointer devices.
 * Uses imperative DOM transforms + on-demand rAF settling (zero per-move React re-renders).
 */
export function CustomDotCursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl || typeof window === 'undefined') {
      return;
    }

    const htmlEl = document.documentElement;
    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const supportsPopover =
      typeof rootEl.showPopover === 'function' &&
      typeof rootEl.hidePopover === 'function';

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let hasPosition = false;
    let rafId = 0;
    let postActionRafId = 0;
    let lastFrameTime = 0;
    let lastDialogEl: Element | null = null;
    let popoverOpen = false;

    const isAllowed = (): boolean =>
      finePointerMq.matches && !reducedMotionMq.matches;

    const applyTransform = (x: number, y: number): void => {
      rootEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const closePopover = (): void => {
      if (supportsPopover && popoverOpen) {
        try {
          rootEl.hidePopover();
        } catch {
          // Ignore if already removed or closed by UA
        }
      }
      popoverOpen = false;
      lastDialogEl = null;
      if (rootEl.hasAttribute('popover')) {
        rootEl.removeAttribute('popover');
      }
    };

    const syncTopLayerAboveDialog = (): boolean => {
      const openDialog = document.querySelector('dialog[open]');
      if (!supportsPopover) {
        return openDialog === null;
      }

      if (!popoverOpen) {
        rootEl.setAttribute('popover', 'manual');
        try {
          rootEl.showPopover();
          popoverOpen = true;
        } catch {
          popoverOpen = false;
          if (rootEl.hasAttribute('popover')) {
            rootEl.removeAttribute('popover');
          }
        }
      } else if (openDialog && openDialog !== lastDialogEl) {
        try {
          rootEl.hidePopover();
          rootEl.showPopover();
        } catch {
          // Keep current state if browser rejects re-promotion
        }
      }

      lastDialogEl = openDialog;
      return true;
    };

    const stopMotionLoop = (): void => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const cancelPostActionCheck = (): void => {
      if (postActionRafId !== 0) {
        window.cancelAnimationFrame(postActionRafId);
        postActionRafId = 0;
      }
    };

    const deactivate = (resetPosition: boolean): void => {
      stopMotionLoop();
      cancelPostActionCheck();
      rootEl.dataset.visible = 'false';
      rootEl.dataset.state = 'default';
      rootEl.dataset.pressed = 'false';
      htmlEl.classList.remove(ROOT_ACTIVE_CLASS);
      closePopover();
      if (resetPosition) {
        hasPosition = false;
        rootEl.style.transform = OFFSCREEN_TRANSFORM;
      }
    };

    const tick = (now: number): void => {
      const dt = Math.min(Math.max((now - lastFrameTime) / 1000, 0.001), 0.25);
      lastFrameTime = now;

      const alpha = 1 - Math.exp(-FOLLOW_SPEED * dt);
      currentX += (targetX - currentX) * alpha;
      currentY += (targetY - currentY) * alpha;

      if (Math.hypot(targetX - currentX, targetY - currentY) < SETTLE_THRESHOLD_PX) {
        currentX = targetX;
        currentY = targetY;
        applyTransform(currentX, currentY);
        rafId = 0;
        return;
      }

      applyTransform(currentX, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const ensureMotionLoop = (): void => {
      if (rafId !== 0) {
        return;
      }
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const updateTargetVisualState = (el: Element | null): void => {
      if (!isAllowed()) {
        deactivate(true);
        return;
      }

      if (el?.closest(TEXT_INPUT_SELECTOR)) {
        htmlEl.classList.add(ROOT_ACTIVE_CLASS);
        rootEl.dataset.visible = 'false';
        rootEl.dataset.state = 'default';
        return;
      }

      const topLayerOk = syncTopLayerAboveDialog();
      if (!topLayerOk) {
        htmlEl.classList.remove(ROOT_ACTIVE_CLASS);
        rootEl.dataset.visible = 'false';
        rootEl.dataset.state = 'default';
        return;
      }

      htmlEl.classList.add(ROOT_ACTIVE_CLASS);
      rootEl.dataset.visible = 'true';
      rootEl.dataset.state = el?.closest(INTERACTIVE_SELECTOR)
        ? 'interactive'
        : 'default';
    };

    const schedulePointResync = (): void => {
      if (!hasPosition || postActionRafId !== 0 || !isAllowed()) {
        return;
      }
      postActionRafId = window.requestAnimationFrame(() => {
        postActionRafId = 0;
        if (!hasPosition || !isAllowed() || document.hidden) {
          return;
        }
        const underPointer = document.elementFromPoint(targetX, targetY);
        updateTargetVisualState(underPointer);
      });
    };

    const handlePointerMove = (event: PointerEvent): void => {
      if (!isAllowed()) {
        deactivate(true);
        return;
      }

      if (event.pointerType !== 'mouse') {
        deactivate(true);
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasPosition) {
        hasPosition = true;
        currentX = targetX;
        currentY = targetY;
        applyTransform(currentX, currentY);
      } else {
        ensureMotionLoop();
      }

      updateTargetVisualState(resolveElement(event.target));
    };

    const handlePointerDown = (event: PointerEvent): void => {
      if (!isAllowed() || event.pointerType !== 'mouse') {
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPosition) {
        hasPosition = true;
        currentX = targetX;
        currentY = targetY;
        applyTransform(currentX, currentY);
      }

      const el = resolveElement(event.target);
      updateTargetVisualState(el);
      if (!el?.closest(TEXT_INPUT_SELECTOR)) {
        rootEl.dataset.pressed = 'true';
      }
    };

    const handlePointerUpOrCancel = (event: PointerEvent): void => {
      rootEl.dataset.pressed = 'false';
      if (!isAllowed() || event.pointerType !== 'mouse') {
        return;
      }
      schedulePointResync();
    };

    const handleScroll = (): void => {
      if (rootEl.dataset.visible === 'true') {
        schedulePointResync();
      }
    };

    const handlePointerLeave = (): void => {
      deactivate(true);
    };

    const handleWindowBlur = (): void => {
      deactivate(true);
    };

    const handleVisibilityChange = (): void => {
      if (document.hidden) {
        deactivate(true);
      }
    };

    const handleCapabilityChange = (): void => {
      if (!isAllowed()) {
        deactivate(true);
      }
    };

    applyTransform(-100, -100);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUpOrCancel, { passive: true });
    window.addEventListener('pointercancel', handlePointerUpOrCancel, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('blur', handleWindowBlur);
    htmlEl.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const removeFineListener = addMediaChangeListener(
      finePointerMq,
      handleCapabilityChange,
    );
    const removeMotionListener = addMediaChangeListener(
      reducedMotionMq,
      handleCapabilityChange,
    );

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUpOrCancel);
      window.removeEventListener('pointercancel', handlePointerUpOrCancel);
      window.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('blur', handleWindowBlur);
      htmlEl.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      removeFineListener();
      removeMotionListener();
      deactivate(true);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.cursorRoot}
      data-silicon-cursor="true"
      data-visible="false"
      data-state="default"
      data-pressed="false"
      aria-hidden="true"
    >
      <span className={styles.dot} />
    </div>
  );
}
