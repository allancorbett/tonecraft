import { formatDate, truncateText } from "@/app/lib/utils";
import { HistoryItem } from "@/app/types";
import Button from "./Button";
import Dialog from "./Dialog";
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
  if (history.length === 0) return null;

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="History"
      trigger={
        <Button variant="outline" onClick={() => onOpenChange(true)}>
          View historic generations
        </Button>
      }
    >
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
                {item.preset && (
                  <span className={styles.preset}>
                    <span className={styles.icon}>{item.preset.icon}</span>
                    <span className={styles.name}>{item.preset.name}</span>
                  </span>
                )}
                <p>{truncateText(item.inputText)}</p>
              </article>
              <footer>
                <Button onClick={() => onLoadItem(item)}>Load</Button>
                <Button variant="danger" onClick={() => onDeleteItem(item.id)}>
                  Delete
                </Button>
              </footer>
            </section>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
