import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopStatusBar from "./components/TopStatusBar";
import Overview from "./pages/Overview";
import CommIntercept from "./pages/CommIntercept";
import Placeholder from "./pages/Placeholder";

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-void">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <TopStatusBar />

        <main className="flex-1 overflow-y-auto px-6 py-6">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/comm-intercept" element={<CommIntercept />} />
            <Route
              path="/asset-registry"
              element={<Placeholder title="Asset Registry" />}
            />
            <Route
              path="/endpoint-probe"
              element={<Placeholder title="Endpoint Probe" />}
            />
            <Route
              path="/topology"
              element={<Placeholder title="Topology Map" />}
            />
            <Route
              path="/net-intercept"
              element={<Placeholder title="Net Intercept" />}
            />
            <Route
              path="/soc-center"
              element={<Placeholder title="SOC Center" />}
            />
            <Route
              path="/threat-score"
              element={<Placeholder title="Threat Score" />}
            />
            <Route
              path="/threat-alerts"
              element={<Placeholder title="Threat Alerts" />}
            />
            <Route
              path="/incident-log"
              element={<Placeholder title="Incident Log" />}
            />
            <Route path="*" element={<Overview />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
