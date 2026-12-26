import { here, letter } from "@/app/sandboxes";
import { Footer, Header } from "@/components/Chrome";

export default function Frame({
  title,
  tone,
  children,
}: {
  title: string;
  tone: "paper" | "night" | "mint" | "vault";
  children: React.ReactNode;
}) {
  return (
    <>
      <Header page={title} />
      <div className={`sbx sbx-${tone}`}>
        <main className="sbx-main">{children}</main>
        <p className="sbx-note">
          Made-up data, so press everything. <a href={here("")}>Back to every demo</a> or{" "}
          <a href={letter(`set up something like the ${title.toLowerCase()} for us.`)}>ask for a real one</a>.
        </p>
      </div>
      <Footer />
    </>
  );
}
