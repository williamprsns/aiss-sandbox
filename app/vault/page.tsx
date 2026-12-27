import { pageMeta } from "../../lib/meta";
import Frame from "@/components/Frame";
import Vault from "@/components/Vault";

export const metadata = pageMeta({
  path: "vault/",
  title: "Password vault demo | AISS Sandbox",
  description: "Every login in one place, who can use it, and what’s due a change. Try it with made-up accounts.",
  share: "Vault",
});

export default function Page() {
  return (
    <Frame title="Vault" tone="vault">
      <Vault />
    </Frame>
  );
}
