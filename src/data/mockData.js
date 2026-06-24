// Static mock data used to drive the HELIOS-X demo UI.
// Swap this out for real API calls / a backend once you wire one up.

export const navSections = [
  {
    items: [{ label: "Overview", icon: "grid", path: "/" }],
  },
  {
    title: "Infrastructure",
    items: [
      { label: "Asset Registry", icon: "server", path: "/asset-registry" },
      { label: "Endpoint Probe", icon: "activity", path: "/endpoint-probe" },
    ],
  },
  {
    title: "Network Ops",
    items: [
      { label: "Topology Map", icon: "topology", path: "/topology" },
      { label: "Net Intercept", icon: "intercept", path: "/net-intercept" },
    ],
  },
  {
    title: "Unified Comms",
    items: [
      { label: "Comm Intercept", icon: "phone", path: "/comm-intercept" },
    ],
  },
  {
    title: "Security Ops",
    items: [
      { label: "SOC Center", icon: "shield", path: "/soc-center" },
      { label: "Threat Score", icon: "target", path: "/threat-score" },
      { label: "Threat Alerts", icon: "bell", path: "/threat-alerts" },
    ],
  },
  {
    title: "Incident Mgmt",
    items: [{ label: "Incident Log", icon: "log", path: "/incident-log" }],
  },
];

export const phoneDirectory = [
  {
    id: "ext-1001",
    ext: "1001",
    label: "Helpdesk Line A",
    dept: "IT Support",
    ip: "10.0.5.1",
    status: "registered",
    mos: 4.5,
    warning: null,
  },
  {
    id: "ext-1002",
    ext: "1002",
    label: "Helpdesk Line B",
    dept: "IT Support",
    ip: "10.0.5.2",
    status: "registered",
    mos: 3.8,
    warning: 'Queue mismatch: expected "Helpdesk Queue", got "Security Queue"',
  },
  {
    id: "ext-1003",
    ext: "1003",
    label: "Reception Main",
    dept: "Reception",
    ip: "10.0.5.3",
    status: "registered",
    mos: 4.9,
    warning: null,
  },
  {
    id: "ext-2001",
    ext: "2001",
    label: "Finance Mgr",
    dept: "Finance",
    ip: "10.0.5.10",
    status: "unregistered",
    mos: null,
    warning: null,
  },
  {
    id: "ext-2002",
    ext: "2002",
    label: "HR Director",
    dept: "HR",
    ip: "10.0.5.11",
    status: "registered",
    mos: 4.2,
    warning: null,
  },
  {
    id: "ext-3001",
    ext: "3001",
    label: "CEO Office",
    dept: "Executive",
    ip: "10.0.5.20",
    status: "registered",
    mos: 5.0,
    warning: null,
  },
];

// Rotating "live" warning banner messages for the top status bar.
export const liveWarnings = [
  "LATERAL MOVEMENT \u2014 10.0.1.11 \u2192 10.0.0.1",
  "SUSPICIOUS PROCESS \u2014 db01-prod \u2014 /tmp/.hidden/svchost",
  "PORT SCAN DETECTED \u2014 203.0.113.4 \u2192 10.0.0.0/24",
  "FAILED AUTH BURST \u2014 admin@vpn-gw01 \u2014 14 attempts",
  "NEW DEVICE JOINED \u2014 unregistered MAC on VLAN 20",
];

export const overviewStats = {
  threatLevel: "HIGH",
  openIncidents: 7,
  attemptsPerMin: 847,
  scanStatus: "RUNNING",
  netStatus: "ACTIVE",
  assets: 142,
  endpoints: 118,
  activeAlerts: 23,
};

export const recentIncidents = [
  {
    id: "INC-2291",
    title: "Lateral movement detected on finance subnet",
    severity: "critical",
    time: "2m ago",
  },
  {
    id: "INC-2290",
    title: "Unregistered SIP endpoint \u2014 Ext 2001",
    severity: "warning",
    time: "9m ago",
  },
  {
    id: "INC-2288",
    title: "Suspicious process spawned on db01-prod",
    severity: "critical",
    time: "16m ago",
  },
  {
    id: "INC-2284",
    title: "Repeated VPN auth failures \u2014 admin account",
    severity: "warning",
    time: "41m ago",
  },
];
