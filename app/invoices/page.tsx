import Frame from "@/components/Frame";
import InvoiceChaser from "@/components/InvoiceChaser";

export const metadata = { title: "Invoice chaser | AISS Sandbox" };

export default function Page() {
  return (
    <Frame title="Invoice chaser" tone="paper">
      <InvoiceChaser />
    </Frame>
  );
}
