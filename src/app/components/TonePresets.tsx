import { tonePresets } from "@/app/lib/presets";
import { ToneParameters } from "@/app/types";
import styles from "./TonePresets.module.css";

interface TonePresetsProps {
  onPresetSelect: (toneParams: ToneParameters) => void;
}

export default function TonePresets({ onPresetSelect }: TonePresetsProps) {
  const handlePresetClick = (
    toneParams: ToneParameters,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPresetSelect(toneParams);
    event.currentTarget.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <div className={styles.container}>
      {tonePresets.map((preset) => (
        <button
          key={preset.id}
          className={styles.preset}
          onClick={(e) => handlePresetClick(preset.toneParams, e)}
          title={preset.description}
        >
          <span className={styles.icon}>{preset.icon}</span>
          <span className={styles.name}>{preset.name}</span>
        </button>
      ))}
    </div>
  );
}
