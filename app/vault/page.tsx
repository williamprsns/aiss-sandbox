import Frame from "@/components/Frame";
import Vault from "@/components/Vault";

export const metadata = { title: "Vault | AISS Sandbox" };

export default function Page() {
  return (
    <Frame title="Vault" tone="vault">
      <Vault />
    </Frame>
  );
}
