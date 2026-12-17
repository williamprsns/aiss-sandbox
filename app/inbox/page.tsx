import Frame from "@/components/Frame";
import InboxSorter from "@/components/InboxSorter";

export const metadata = { title: "Inbox to actions | AISS Sandbox" };

export default function Page() {
  return (
    <Frame title="Inbox to actions" tone="night">
      <InboxSorter />
    </Frame>
  );
}
