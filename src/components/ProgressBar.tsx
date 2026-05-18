interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full h-2 bg-warm-200 rounded-full overflow-hidden relative">
      <div
        className="h-full bg-gradient-to-r from-coral-400 to-honey rounded-full transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
      >
        <div className="shimmer-bar absolute inset-0 rounded-full" />
      </div>
    </div>
  );
}
