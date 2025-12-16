import { toneColors, toneOrder } from "@/app/lib/toneColors";
import { ToneParameters } from "@/app/types";
import styles from "./ToneSliders.module.css";

interface ToneSlidersProps {
  toneParams: ToneParameters;
  onSliderChange: (key: keyof ToneParameters, value: number) => void;
}

export default function ToneSliders({
  toneParams,
  onSliderChange,
}: ToneSlidersProps) {
  return (
    <div className={styles.container}>
      {toneOrder.map((key) => (
        <div key={key} className={styles.tone}>
          <label htmlFor={key}>
            <span
              className={styles.dot}
              style={{ backgroundColor: toneColors[key] }}
            ></span>
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </label>
          <input
            id={key}
            type="range"
            min="0"
            max="100"
            value={toneParams[key]}
            onChange={(e) => onSliderChange(key, parseInt(e.target.value))}
          />
        </div>
      ))}
    </div>
  );
}
