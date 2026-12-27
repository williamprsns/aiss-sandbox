import { pageMeta } from "../../lib/meta";
import Frame from "@/components/Frame";

export const metadata = pageMeta({
  path: "practice/",
  title: "Practice board | AISS Sandbox",
  description: "In the workshop. One dashboard for a whole industry, first for clinics and trades.",
  share: "Practice board",
  hide: true,
});

export default function Page() {
  return (
    <Frame title="Practice board" tone="paper">
      <p className="soon">In the workshop. One dashboard for a whole industry, first for clinics and trades.</p>
    </Frame>
  );
}
