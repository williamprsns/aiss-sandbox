import Frame from "@/components/Frame";
import OpsDesk from "@/components/OpsDesk";

export const metadata = { title: "Ops desk | AISS Sandbox" };

export default function Page() {
  return (
    <Frame title="Ops desk" tone="mint">
      <OpsDesk />
    </Frame>
  );
}
