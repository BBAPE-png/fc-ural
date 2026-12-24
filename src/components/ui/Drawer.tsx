import { DRAWER_TRANSITION } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  maxWidthClass?: string;
  theme?: 'light' | 'dark';
  children: ReactNode;
  className?: string;
}

/**
 * Accessible slide-over drawer matching Figma overlay frames (289:*).
 * Stops Lenis scrolling while open without mutating document overflow.
 */
export function Drawer({
  open,
  onClose,
  ariaLabel,
  maxWidthClass = 'max-w-[760px]',
  theme = 'light',
  children,
  className,
}: DrawerProps) {
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Focus panel for keyboard users without jumping scroll
    const timer = window.setTimeout(() => {
      const firstFocusable = panelRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (firstFocusable) {
        firstFocusable.focus({ preventScroll: true });
      } else {
        panelRef.current?.focus({ preventScroll: true });
      }
    }, 60);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      lenis?.start();
      previousFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          data-theme={theme}
        >
          <motion.button
            type="button"
            aria-label="Закрыть окно"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={onClose}
            className={cn(
              'fixed inset-0 cursor-pointer border-0',
              theme === 'dark' ? 'bg-[#080807]/62' : 'bg-[#181715]/58'
            )}
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={DRAWER_TRANSITION}
            className={cn(
              'relative z-10 flex h-svh w-full flex-col overflow-y-auto drawer-scroll shadow-2xl outline-none',
              theme === 'dark'
                ? 'bg-[#181715] text-[#f3f2ee] dark-surface'
                : 'bg-[#f3f2ee] text-[#171613]',
              maxWidthClass,
              className
            )}
            data-lenis-prevent
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
