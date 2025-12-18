"use client";

interface Props {
  onRun: () => void;
}

export default function ControlPanel({ onRun }: Props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12 }}>
      <h3>Simulation Controls</h3>

      <button onClick={onRun}>Run Simulation</button>
    </div>
  );
}
