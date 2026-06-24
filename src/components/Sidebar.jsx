import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Server,
  Activity,
  Network,
  Radar,
  Phone,
  ShieldCheck,
  Target,
  BellRing,
  ClipboardList,
  ShieldAlert,
} from "lucide-react";
import { navSections } from "../data/mockData";

const ICONS = {
  grid: LayoutGrid,
  server: Server,
  activity: Activity,
  topology: Network,
  intercept: Radar,
  phone: Phone,
  shield: ShieldCheck,
  target: Target,
  bell: BellRing,
  log: ClipboardList,
};

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-line bg-panel/60">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-line">
        <ShieldAlert className="h-6 w-6 text-violet" strokeWidth={2.25} />
        <div className="leading-tight">
          <div className="font-mono text-[15px] font-bold tracking-wide text-ink">
            HELIOS-X
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-dim">
            Cyber Threat Intelligence
          </div>
        </div>
      </div>

      {/* Threat level */}
      <div className="px-5 py-4 border-b border-line">
        <div className="text-[10px] uppercase tracking-[0.18em] text-dim mb-1.5">
          Threat Level
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md bg-danger/15 px-2.5 py-1 text-xs font-semibold text-danger">
          <span aria-hidden="true">&#9650;</span> HIGH
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navSections.map((section, i) => (
          <div key={i} className="mb-2">
            {section.title && (
              <div className="px-5 pt-3 pb-1 text-[10px] uppercase tracking-[0.18em] text-dim/80">
                {section.title}
              </div>
            )}
            {section.items.map((item) => {
              const Icon = ICONS[item.icon] ?? LayoutGrid;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-2.5 px-5 py-2 text-sm transition-colors border-l-2",
                      isActive
                        ? "border-violet bg-violet/10 text-ink font-medium"
                        : "border-transparent text-dim hover:text-ink hover:bg-panel2",
                    ].join(" ")
                  }
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer status */}
      <div className="border-t border-line px-5 py-4 space-y-2 text-xs font-mono">
        <Row label="SYS CLOCK" value={<Clock />} valueClass="text-cyan" />
        <Row
          label="CONNECTION"
          value={
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" />
              SECURED
            </span>
          }
          valueClass="text-ok"
        />
        <Row label="OPERATOR" value="ADMIN_01" valueClass="text-ink" />
      </div>
    </aside>
  );
}

function Row({ label, value, valueClass }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-dim">{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <>{time.toLocaleTimeString("en-US", { hour12: false })}</>;
}
