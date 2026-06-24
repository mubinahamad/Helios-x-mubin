import { useEffect, useState } from "react";
import { Wifi, Search, AlertTriangle, Play, Bot } from "lucide-react";
import { liveWarnings, overviewStats } from "../data/mockData";

export default function TopStatusBar() {
  const [attempts, setAttempts] = useState(overviewStats.attemptsPerMin);
  const [warnIndex, setWarnIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(82); // 1:22 starting point
  const [clock, setClock] = useState(new Date());

  // Simulate a live attempts/min counter ticking up and down slightly.
  useEffect(() => {
    const t = setInterval(() => {
      setAttempts((prev) => {
        const delta = Math.floor(Math.random() * 21) - 10;
        return Math.max(0, prev + delta);
      });
    }, 2200);
    return () => clearInterval(t);
  }, []);

  // Rotate through warning messages.
  useEffect(() => {
    const t = setInterval(() => {
      setWarnIndex((i) => (i + 1) % liveWarnings.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  // Session elapsed timer + real clock, both tick every second.
  useEffect(() => {
    const t = setInterval(() => {
      setElapsedSec((s) => s + 1);
      setClock(new Date());
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mins = Math.floor(elapsedSec / 60);
  const secs = elapsedSec % 60;

  return (
    <div className="flex items-center gap-5 border-b border-line bg-panel/60 px-5 py-2.5 text-xs font-mono overflow-x-auto whitespace-nowrap">
      <StatusItem icon={Wifi} label="NET" value="ACTIVE" valueClass="text-ok" />
      <Divider />
      <StatusItem
        icon={Search}
        label="SCAN"
        value="RUNNING"
        valueClass="text-cyan"
      />
      <Divider />
      <StatusItem
        icon={AlertTriangle}
        label="INCIDENTS"
        value={`${overviewStats.openIncidents} OPEN`}
        valueClass="text-warn"
      />
      <Divider />
      <span className="flex items-center gap-1.5 text-magenta font-semibold shrink-0">
        <Play className="h-3 w-3 fill-magenta" /> LIVE {mins}:
        {String(secs).padStart(2, "0")}
      </span>
      <span className="text-dim shrink-0">{attempts} attempts/min</span>

      <Divider />

      {/* Rotating warning banner */}
      <div className="flex items-center gap-2 rounded-md bg-warn/10 px-2.5 py-1 text-warn min-w-0">
        <span className="font-bold shrink-0">WARN</span>
        <span className="truncate">{liveWarnings[warnIndex]}</span>
      </div>

      <div className="ml-auto flex items-center gap-4 shrink-0">
        <span className="flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 text-cyan">
          <Bot className="h-3.5 w-3.5" /> AI COPILOT
        </span>
        <span className="text-dim">
          {clock.toLocaleTimeString("en-US", { hour12: false })}
        </span>
        <span className="text-magenta font-semibold">LIVE</span>
      </div>
    </div>
  );
}

function StatusItem({ icon: Icon, label, value, valueClass }) {
  return (
    <span className="flex items-center gap-1.5 shrink-0">
      <Icon className="h-3.5 w-3.5 text-dim" />
      <span className="text-dim">{label}:</span>
      <span className={valueClass}>{value}</span>
    </span>
  );
}

function Divider() {
  return <span className="h-3.5 w-px bg-line shrink-0" />;
}
