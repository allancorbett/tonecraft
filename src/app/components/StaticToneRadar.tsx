import { toneColors, toneOrder } from "@/app/lib/toneColors";
import { ToneParameters } from "@/app/types";
import styles from "./StaticToneRadar.module.css";

interface StaticToneRadarProps {
  toneParams: ToneParameters;
  size?: number;
}

export default function StaticToneRadar({
  toneParams,
  size = 120,
}: StaticToneRadarProps) {
  const center = size / 2;
  const radius = size / 2 - 15;

  const toneKeys = toneOrder;
  const numberOfAxes = toneKeys.length;

  // Calculate points for the data polygon
  const getPoint = (value: number, index: number) => {
    const angle = (Math.PI * 2 * index) / numberOfAxes - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: Math.round((center + r * Math.cos(angle)) * 100) / 100,
      y: Math.round((center + r * Math.sin(angle)) * 100) / 100,
    };
  };

  // Create polygon points string
  const dataPoints = toneKeys
    .map((key, index) => {
      const point = getPoint(toneParams[key], index);
      return `${point.x},${point.y}`;
    })
    .join(" ");

  // Create axis lines
  const axes = toneKeys.map((key, index) => {
    const angle = (Math.PI * 2 * index) / numberOfAxes - Math.PI / 2;
    const endPoint = {
      x: Math.round((center + radius * Math.cos(angle)) * 100) / 100,
      y: Math.round((center + radius * Math.sin(angle)) * 100) / 100,
    };

    return { key, endPoint };
  });

  // Create circular grid lines (25%, 50%, 75%, 100%)
  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <div className={styles.container}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={styles.svg}
      >
        {/* Grid circles */}
        {gridLevels.map((level) => (
          <circle
            key={level}
            cx={center}
            cy={center}
            r={radius * level}
            className={styles.gridCircle}
          />
        ))}

        {/* Axes */}
        {axes.map(({ key, endPoint }) => (
          <line
            key={key}
            x1={center}
            y1={center}
            x2={endPoint.x}
            y2={endPoint.y}
            className={styles.axisLine}
          />
        ))}

        {/* Data polygon */}
        <polygon points={dataPoints} className={styles.dataPolygon} />

        {/* Data points */}
        {toneKeys.map((key, index) => {
          const point = getPoint(toneParams[key], index);
          return (
            <circle
              key={key}
              cx={point.x}
              cy={point.y}
              r={4}
              className={`${styles.dataPoint}`}
              style={{
                fill: toneColors[key],
              }}
            />
          );
        })}

        {/* Color indicators at axis ends */}
        {axes.map(({ key, endPoint }) => (
          <circle
            key={`indicator-${key}`}
            cx={endPoint.x}
            cy={endPoint.y}
            r={2}
            className={styles.axisIndicator}
            style={{ fill: toneColors[key] }}
          />
        ))}
      </svg>
    </div>
  );
}
