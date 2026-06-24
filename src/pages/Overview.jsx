import { ShieldAlert } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { overviewStats, recentIncidents } from "../data/mockData";

export default function Overview() {
  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Real-time posture across infrastructure, network, and communications."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Open Incidents" value={overviewStats.openIncidents} valueClass="text-warn" />
        <StatCard label="Active Alerts" value={overviewStats.activeAlerts} valueClass="text-danger" />
        <StatCard label="Assets Tracked" value={overviewStats.assets} />
        <StatCard label="Endpoints" value={overviewStats.endpoints} />
      </div>

      <div className="rounded-lg border border-line bg-panel">
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
          <ShieldAlert className="h-4 w-4 text-magenta" />
          <h2 className="text-sm font-semibold text-ink">Recent Incidents</h2>
        </div>
        <ul className="divide-y divide-line">
          {recentIncidents.map((inc) => (
            <li key={inc.id} className="flex items-center justify-between px-5 py-3.5">
              <div>
                <div className="text-sm text-ink">{inc.title}</div>
                <div className="text-xs text-dim mt-0.5 font-mono">{inc.id}</div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={
                    "text-xs font-medium rounded-md px-2 py-0.5 " +
                    (inc.severity === "critical"
                      ? "bg-danger/15 text-danger"
                      : "bg-warn/15 text-warn")
                  }
                >
                  {inc.severity}
                </span>
                <span className="text-xs text-dim">{inc.time}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
