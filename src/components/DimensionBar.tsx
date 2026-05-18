interface Props {
  label: string;
  value: number;
  max: number;
  color: string;
}

export default function DimensionBar({ label, value, max, color }: Props) {
  const pct = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-rose w-16 text-right shrink-0">{label}</span>
      <div className="flex-1 h-3 bg-warm-200 rounded-full overflow-hidden relative">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
          style={{ width: `${pct}%` }}
        />
        {pct > 0 && (
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-sm ${color}`}
            style={{ left: `calc(${pct}% - 5px)` }}
          />
        )}
      </div>
      <span className="text-xs text-cocoa w-6 text-right shrink-0">{value}</span>
    </div>
  );
}
