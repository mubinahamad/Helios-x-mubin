export default function PageHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-semibold text-ink text-glow">{title}</h1>
      {subtitle && <p className="mt-1.5 text-sm text-dim">{subtitle}</p>}
    </div>
  );
}
