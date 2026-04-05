type ScoreBarProps = {
  label: string;
  value: number;
  total?: number;
};

export function ScoreBar({ label, value, total = 20 }: ScoreBarProps) {
  const width = `${Math.max(8, (value / total) * 100)}%`;

  return (
    <div className="score-bar">
      <div className="score-bar__header">
        <span>{label}</span>
        <strong>
          {value}/{total}
        </strong>
      </div>
      <div className="score-bar__track" aria-hidden="true">
        <span className="score-bar__fill" style={{ width }} />
      </div>
    </div>
  );
}
