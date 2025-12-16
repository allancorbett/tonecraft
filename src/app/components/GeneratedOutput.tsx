interface GeneratedOutputProps {
  generatedText: string;
}

export default function GeneratedOutput({
  generatedText,
}: GeneratedOutputProps) {
  if (!generatedText) return null;

  return <p>{generatedText}</p>;
}
