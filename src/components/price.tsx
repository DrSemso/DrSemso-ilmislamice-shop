import { convert, money } from "@/lib/format";

// All currencies are rendered; CSS shows the visitor's one (html[data-cur], set before paint in the root layout).
// This keeps pages static/cacheable and avoids a flash of the wrong currency. `bam` defaults to the euro content.
export function ByCur({ rsd, eur, bam }: { rsd: React.ReactNode; eur: React.ReactNode; bam?: React.ReactNode }) {
  return (
    <>
      <span className="cur-rsd">{rsd}</span>
      <span className="cur-eur">{eur}</span>
      <span className="cur-bam">{bam === undefined ? eur : bam}</span>
    </>
  );
}

/** Amounts already in each currency. `zero` replaces a 0 amount (e.g. "Besplatna"). */
export function Dual({ rsd, eur, bam, zero }: { rsd: number; eur: number; bam: number; zero?: string }) {
  const show = (n: number, c: "RSD" | "EUR" | "BAM") => (zero !== undefined && n === 0 ? zero : money(n, c));
  return <ByCur rsd={show(rsd, "RSD")} eur={show(eur, "EUR")} bam={show(bam, "BAM")} />;
}

/** A catalog price (stored in dinars) in the visitor's currency. */
export function Price({ value }: { value: number }) {
  return <Dual rsd={value} eur={convert(value, "EUR")} bam={convert(value, "BAM")} />;
}
