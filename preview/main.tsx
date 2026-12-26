// The whole sandbox as one private page, for looking at before anything goes live. See build.mjs.
import { useEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import Frame from "@/components/Frame";
import Hub from "@/components/Hub";
import InboxSorter from "@/components/InboxSorter";
import InvoiceChaser from "@/components/InvoiceChaser";
import OpsDesk from "@/components/OpsDesk";
import Vault from "@/components/Vault";

const VIEWS: Record<string, () => ReactNode> = {
  home: () => <Hub />,
  inbox: () => <Frame title="Inbox to actions" tone="night"><InboxSorter /></Frame>,
  invoices: () => <Frame title="Invoice chaser" tone="paper"><InvoiceChaser /></Frame>,
  ops: () => <Frame title="Ops desk" tone="mint"><OpsDesk /></Frame>,
  vault: () => <Frame title="Vault" tone="vault"><Vault /></Frame>,
};
const read = () => (VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : "home");

function App() {
  const [view, setView] = useState(read);
  useEffect(() => {
    const go = () => {
      setView(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  return <div key={view}>{VIEWS[view]()}</div>;
}

createRoot(document.getElementById("root")!).render(<App />);
