import { pageMeta } from "../../lib/meta";
import Frame from "@/components/Frame";
import InvoiceChaser from "@/components/InvoiceChaser";

export const metadata = pageMeta({
  path: "invoices/",
  title: "Invoice chaser demo | AISS Sandbox",
  description: "Overdue invoices, chased without anyone writing an email. Try it with made-up data.",
  share: "Invoice chaser",
});

export default function Page() {
  return (
    <Frame title="Invoice chaser" tone="paper">
      <InvoiceChaser />
    </Frame>
  );
}
