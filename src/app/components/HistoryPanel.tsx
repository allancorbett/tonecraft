import { HistoryItem } from "@/app/types";
import { useEffect, useRef } from "react";
import styles from "./HistoryPanel.module.css";
import StaticToneRadar from "./StaticToneRadar";

interface HistoryPanelProps {
  history: HistoryItem[];
  isOpen: boolean;
  onLoadItem: (item: HistoryItem) => void;
  onDeleteItem: (id: string) => void;
  onOpenChange: (open: boolean) => void;
}

export default function HistoryPanel({
  history,
  onLoadItem,
  onDeleteItem,
  isOpen,
  onOpenChange,
}: HistoryPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const truncateText = (text: string, maxLength: number = 60) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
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

  if (history.length === 0) return null;

  return (
    <>
      <button
        className={styles.triggerButton}
        onClick={() => onOpenChange(true)}
      >
        View historic generations
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClick={handleDialogClick}
        onClose={handleClose}
      >
        <div className={styles.container}>
          <header className={styles.dialogHeader}>
            <h2>History</h2>
            <button
              className={styles.closeButton}
              onClick={handleClose}
              aria-label="Close"
            >
              ×
            </button>
          </header>
          <ul className={styles.list}>
            {history.map((item) => (
              <li key={item.id} className={styles.item}>
                <StaticToneRadar toneParams={item.toneParams} size={120} />

                <section>
                  <header>
                    <time>{formatDate(item.timestamp)}</time>
                    <span className={styles.provider}>{item.apiProvider}</span>
                  </header>
                  <article>
                    <p>{truncateText(item.inputText)}</p>
                  </article>
                  <footer>
                    <button
                      className={styles.loadButton}
                      onClick={() => onLoadItem(item)}
                    >
                      Load
                    </button>
                    <button
                      className={styles.deleteButton}
                      onClick={() => onDeleteItem(item.id)}
                    >
                      Delete
                    </button>
                  </footer>
                </section>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
