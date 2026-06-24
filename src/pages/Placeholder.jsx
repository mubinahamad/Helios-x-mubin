import { Construction } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Placeholder({ title }) {
  return (
    <>
      <PageHeader
        title={title}
        subtitle="This module isn't wired up yet \u2014 a good next place to extend the app."
      />
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-line bg-panel/50 px-6 py-20 text-center">
        <Construction className="h-6 w-6 text-dim" />
        <p className="text-sm text-dim max-w-sm">
          Add a component to <code className="font-mono text-violet">src/pages</code> and
          wire it into the router in <code className="font-mono text-violet">App.jsx</code>{" "}
          to build this section out.
        </p>
      </div>
    </>
  );
}
