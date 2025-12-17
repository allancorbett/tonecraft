"use client";

import { ReactNode, useEffect, useRef } from "react";
import styles from "./Dialog.module.css";

interface DialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function Dialog({
  isOpen,
  onOpenChange,
  trigger,
  title,
  children,
  className,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const html: HTMLElement | null = document.querySelector("html");

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      if (html) html.style.overflow = "hidden";
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();

      if (html) html.style.overflow = "auto";
    }
  }, [isOpen]);

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (!isInDialog) {
      handleClose();
    }
  };

  return (
    <>
      {trigger}
      <dialog
        ref={dialogRef}
        className={`${styles.dialog} ${className || ""}`}
        onClick={handleDialogClick}
        onClose={handleClose}
      >
        <div className={styles.container}>
          {title && (
            <header className={styles.header}>
              <h2>{title}</h2>
              <button
                className={styles.close}
                onClick={handleClose}
                aria-label="Close"
              >
                ×
              </button>
            </header>
          )}
          {children}
        </div>
      </dialog>
    </>
  );
}
