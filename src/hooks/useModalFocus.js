import { useEffect } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Manages modal focus lifecycle: focuses initial element on open,
 * traps Tab navigation inside containerRef, closes on Escape, and
 * restores focus to the trigger element on close.
 */
export function useModalFocus({
  isOpen,
  containerRef,
  initialFocusRef,
  onClose,
  handleEscape = true,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusTimer = requestAnimationFrame(() => {
      initialFocusRef?.current?.focus?.();
    });

    const handleKeyDown = (event) => {
      if (handleEscape && event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key !== 'Tab') return;
      const container = containerRef?.current;
      if (!container) return;

      const focusable = Array.from(
        container.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      const activeEl = document.activeElement;
      const anotherDialogOpen = Array.from(
        document.querySelectorAll('[role="dialog"]')
      ).some((el) => el !== containerRef?.current && !containerRef?.current?.contains(el));

      if (
        !anotherDialogOpen &&
        previousFocus &&
        typeof previousFocus.focus === 'function' &&
        (!activeEl ||
          activeEl === document.body ||
          containerRef?.current?.contains(activeEl))
      ) {
        previousFocus.focus();
      }
    };
  }, [isOpen, containerRef, initialFocusRef, onClose, handleEscape]);
}
