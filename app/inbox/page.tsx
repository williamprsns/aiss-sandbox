import { pageMeta } from "../../lib/meta";
import Frame from "@/components/Frame";
import InboxSorter from "@/components/InboxSorter";

export const metadata = pageMeta({
  path: "inbox/",
  title: "Inbox to actions demo | AISS Sandbox",
  description: "A full inbox, sorted into jobs, replies, and things to ignore. Try it with made-up emails.",
  share: "Inbox to actions",
});

export default function Page() {
  return (
    <Frame title="Inbox to actions" tone="night">
      <InboxSorter />
    </Frame>
  );
}
