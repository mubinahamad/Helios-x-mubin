export default function StatCard({ label, value, valueClass = "text-ink" }) {
  return (
    <div className="rounded-lg border border-line bg-panel px-5 py-4">
      <div className="text-xs text-dim mb-1.5">{label}</div>
      <div className={`text-3xl font-semibold font-mono ${valueClass}`}>
        {value}
      </div>
    </div>
  );
}
