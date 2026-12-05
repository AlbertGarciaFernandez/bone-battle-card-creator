'use client';

import React, { useLayoutEffect, useRef } from 'react';

/** Mount only when open. Native modal semantics also make the editor inert. */
export default function EditorDialog({ titleId, onDismiss, children, className = '', dismissBackdrop = false }: {
  titleId: string;
  onDismiss: () => void;
  children: React.ReactNode;
  className?: string;
  dismissBackdrop?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-dialog-heading]')?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && opener.isConnected && !opener.matches(':disabled')) {
        opener.focus({ preventScroll: true });
      } else {
        document.getElementById('consent')?.focus();
      }
    };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); onDismiss(); }}
      onClick={event => {
        if (!dismissBackdrop || event.target !== ref.current) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onDismiss();
      }}
      className={`m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-xl border border-neutral-600 bg-neutral-900 p-0 text-white backdrop:bg-black/80 ${className}`}>
      {children}
    </dialog>
  );
}
