"use client";

interface Props {
  data: {
    time: number;
    columnVoltages: number[];
  }[];
}

export default function ResultsTable({ data }: Props) {
  if (data.length === 0) return null;

  return (
    <table border={1} cellPadding={4}>
      <thead>
        <tr>
          <th>Time (s)</th>
          <th>Corner 1 (V)</th>
          <th>Corner 2 (V)</th>
          <th>Corner 3 (V)</th>
          <th>Corner 4 (V)</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            <td>{row.time.toFixed(2)}</td>
            {row.columnVoltages.map((v, j) => (
              <td key={j}>{v.toFixed(3)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
