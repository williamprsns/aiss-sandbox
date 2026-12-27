import { pageMeta } from "../../lib/meta";
import Frame from "@/components/Frame";
import OpsDesk from "@/components/OpsDesk";

export const metadata = pageMeta({
  path: "ops/",
  title: "Ops desk demo | AISS Sandbox",
  description: "Orders, revenue, and the jobs handled automatically, on one screen. Try it with made-up data.",
  share: "Ops desk",
});

export default function Page() {
  return (
    <Frame title="Ops desk" tone="mint">
      <OpsDesk />
    </Frame>
  );
}
