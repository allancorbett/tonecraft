import { toneColors, toneOrder } from "@/app/lib/toneColors";
import { ToneParameters } from "@/app/types";
import { useRef, useState } from "react";
import styles from "./ToneRadar.module.css";

interface ToneRadarProps {
  toneParams: ToneParameters;
  onSliderChange: (key: keyof ToneParameters, value: number) => void;
}

export default function ToneRadar({ toneParams, onSliderChange }: ToneRadarProps) {
  const size = 300;
  const center = size / 2;
  const radius = size / 2 - 40;
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggingKey, setDraggingKey] = useState<keyof ToneParameters | null>(null);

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

  // Create axis lines and labels
  const axes = toneKeys.map((key, index) => {
    const angle = (Math.PI * 2 * index) / numberOfAxes - Math.PI / 2;
    const endPoint = {
      x: Math.round((center + radius * Math.cos(angle)) * 100) / 100,
      y: Math.round((center + radius * Math.sin(angle)) * 100) / 100,
    };

    // Label position (slightly beyond the end of the axis)
    const labelRadius = radius + 25;
    const labelPoint = {
      x: Math.round((center + labelRadius * Math.cos(angle)) * 100) / 100,
      y: Math.round((center + labelRadius * Math.sin(angle)) * 100) / 100,
    };

    return { key, endPoint, labelPoint, angle };
  });

  // Create circular grid lines (25%, 50%, 75%, 100%)
  const gridLevels = [0.25, 0.5, 0.75, 1];

  const handleMouseDown = (key: keyof ToneParameters) => {
    setDraggingKey(key);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!draggingKey || !svgRef.current) return;

    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert to SVG coordinates
    const svgX = (x / rect.width) * size;
    const svgY = (y / rect.height) * size;

    // Calculate distance from center
    const dx = svgX - center;
    const dy = svgY - center;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Convert distance to percentage (0-100)
    let percentage = Math.round((distance / radius) * 100);
    percentage = Math.max(0, Math.min(100, percentage));

    onSliderChange(draggingKey, percentage);
  };

  const handleMouseUp = () => {
    setDraggingKey(null);
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (!draggingKey || !svgRef.current || e.touches.length === 0) return;

    e.preventDefault(); // Prevent scrolling while dragging

    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    // Convert to SVG coordinates
    const svgX = (x / rect.width) * size;
    const svgY = (y / rect.height) * size;

    // Calculate distance from center
    const dx = svgX - center;
    const dy = svgY - center;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Convert distance to percentage (0-100)
    let percentage = Math.round((distance / radius) * 100);
    percentage = Math.max(0, Math.min(100, percentage));

    onSliderChange(draggingKey, percentage);
  };

  return (
    <div className={styles.container}>
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={styles.svg}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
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
              r={draggingKey === key ? 7 : 5}
              className={`${styles.dataPoint} ${styles.draggable}`}
              style={{
                fill: toneColors[key],
                cursor: draggingKey === key ? "grabbing" : "grab"
              }}
              onMouseDown={() => handleMouseDown(key)}
              onTouchStart={() => handleMouseDown(key)}
            />
          );
        })}

        {/* Color indicators at axis ends */}
        {axes.map(({ key, endPoint }) => (
          <circle
            key={`indicator-${key}`}
            cx={endPoint.x}
            cy={endPoint.y}
            r={6}
            className={styles.axisIndicator}
            style={{ fill: toneColors[key] }}
          />
        ))}
      </svg>
    </div>
  );
}
