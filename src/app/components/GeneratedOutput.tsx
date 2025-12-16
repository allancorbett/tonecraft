import ReactMarkdown from "react-markdown";
import styles from "./GeneratedOutput.module.css";

interface GeneratedOutputProps {
  generatedText: string;
}

export default function GeneratedOutput({
  generatedText,
}: GeneratedOutputProps) {
  if (!generatedText) return null;

  return (
    <div className={styles.markdown}>
      <ReactMarkdown>{generatedText}</ReactMarkdown>
    </div>
  );
}
