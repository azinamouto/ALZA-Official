import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

interface DialogProps {
  title: string;
  status?: string;
  onClose: () => void;
  children: ReactNode;
  action?: ReactNode;
}

export function DetailDialog({ title, status, onClose, children, action }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.dialog ref={ref} aria-label={title}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: .25 }}
      className="fixed inset-0 w-full h-dvh max-w-none max-h-none bg-black/60 dark:bg-black/80 backdrop:bg-transparent backdrop-blur-md text-(--text-primary) open:flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16, scale: .97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: .98 }}
        transition={{ duration: .35, ease: [.16, 1, .3, 1] }}
        className="bg-(--surface) w-full max-w-2xl max-h-full overflow-y-auto overscroll-contain rounded-2xl shadow-(--shadow-card-hover)">
        <header className="flex items-start justify-between gap-2 pl-5 pt-5 pr-3 sm:pl-8 sm:pt-7 sm:pr-5">
          <div>
            {status && <p className="text-sm text-(--text-secondary) mb-1">{status}</p>}
            <h2 className="text-[22px] sm:text-3xl font-semibold tracking-tight text-balance [overflow-wrap:anywhere]">{title}</h2>
          </div>
          <button className="icon-action" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
        </header>
        <div className="p-5 sm:px-8 sm:py-6 space-y-5">{children}</div>
        <div className="flex flex-wrap justify-end items-center gap-4 border-t border-(--border) px-5 sm:px-8 py-4">
          <button className="text-sm font-semibold min-h-11 px-2" onClick={onClose}>Close</button>
          {action}
        </div>
      </motion.div>
    </motion.dialog>
  );
}

export function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <ul className="copy text-[15px] space-y-1 list-disc pl-5">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
