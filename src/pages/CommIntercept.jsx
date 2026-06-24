import { Phone, PhoneOff, AlertTriangle, BellOff } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { phoneDirectory } from "../data/mockData";

export default function CommIntercept() {
  const total = phoneDirectory.length;
  const registered = phoneDirectory.filter((p) => p.status === "registered").length;
  const issues = phoneDirectory.filter(
    (p) => p.status === "unregistered" || p.warning
  ).length;

  return (
    <>
      <PageHeader
        title="IP Phone Monitoring"
        subtitle="SIP registration status and call queue management."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 max-w-2xl">
        <StatCard label="Total Phones" value={total} />
        <StatCard label="Registered" value={registered} valueClass="text-violet" />
        <StatCard label="Issues" value={issues} valueClass="text-danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-5">
        {/* Phone directory */}
        <div className="rounded-lg border border-line bg-panel">
          <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
            <Phone className="h-4 w-4 text-violet" />
            <h2 className="text-sm font-semibold text-ink">Phone Directory</h2>
          </div>
          <ul className="divide-y divide-line">
            {phoneDirectory.map((phone) => (
              <PhoneRow key={phone.id} phone={phone} />
            ))}
          </ul>
        </div>

        {/* Recent events */}
        <div className="rounded-lg border border-line bg-panel h-fit">
          <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
            <AlertTriangle className="h-4 w-4 text-warn" />
            <h2 className="text-sm font-semibold text-ink">Recent Events</h2>
          </div>
          <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
            <BellOff className="h-5 w-5 text-dim" />
            <p className="text-sm text-dim">No recent phone events.</p>
          </div>
        </div>
      </div>
    </>
  );
}

function PhoneRow({ phone }) {
  const unregistered = phone.status === "unregistered";
  const hasWarning = Boolean(phone.warning);
  const flagged = unregistered || hasWarning;

  return (
    <li
      className={
        "flex items-start gap-3 px-5 py-3.5 " +
        (flagged ? "bg-warn/5" : "")
      }
    >
      <span
        className={
          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md " +
          (unregistered ? "bg-danger/15 text-danger" : "bg-violet/15 text-violet")
        }
      >
        {unregistered ? <PhoneOff className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-ink">
            Ext {phone.ext} &mdash; {phone.label}
          </span>
          {flagged && <AlertTriangle className="h-3.5 w-3.5 text-warn" />}
        </div>
        <div className="text-xs text-dim mt-0.5 font-mono">
          {phone.dept} &middot; {phone.ip}
        </div>
        {phone.warning && (
          <div className="text-xs text-warn mt-1.5 leading-relaxed">
            {phone.warning}
          </div>
        )}
      </div>

      <div className="shrink-0 text-right">
        <div
          className={
            "text-xs font-medium " +
            (unregistered ? "text-danger" : "text-ok")
          }
        >
          {phone.status}
        </div>
        {phone.mos !== null && (
          <div className="text-xs text-dim mt-1 font-mono">MOS: {phone.mos}</div>
        )}
      </div>
    </li>
  );
}
