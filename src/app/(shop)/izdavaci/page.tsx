import type { Metadata } from "next";
import Link from "next/link";
import { getProducts, getPublishers } from "@/lib/data";

export const metadata: Metadata = { title: "Izdavači", alternates: { canonical: "/izdavaci" } };
export const revalidate = 300;

export default async function Page() {
  const [publishers, { items }] = await Promise.all([getPublishers(), getProducts({ limit: 1000 })]);
  const count = (id: string) => items.filter((p) => p.publisher_id === id).length;
  const titles = (n: number) => (n === 1 ? "1 naslov" : `${n} naslova`);
  const featured = publishers.filter((p) => p.is_featured).sort((a, b) => count(b.id) - count(a.id));
  return (
    <div className="container-x pt-10">
      <p className="eyebrow">Ponuda</p>
      <h1 className="mt-2 font-serif text-[clamp(32px,4.5vw,48px)] font-bold">Izdavači</h1>
      <p className="mt-3 max-w-[60ch] text-ink/75">Knjige izdavačkih kuća koje objavljuju islamsku literaturu na bosanskom jeziku.</p>
      {featured.length > 0 && (
        <section aria-labelledby="poznati" className="mt-8">
          <h2 id="poznati" className="eyebrow mb-4">Poznati izdavači</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <li key={p.id}>
                <Link href={`/izdavaci/${p.slug}`} className="group flex h-full flex-col items-start gap-3 border border-line bg-card p-3.5 transition hover:-translate-y-0.5 hover:border-accent sm:flex-row sm:items-center sm:gap-4 sm:p-4">
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/15 font-serif text-[17px] font-bold text-accent sm:h-12 sm:w-12 sm:text-[20px]">
                    {p.name.replace(/^(stichting|el-)\s*/i, "")[0]}
                  </span>
                  <span className="min-w-0 max-w-full">
                    <span className="block break-words font-serif text-[15.5px] font-semibold leading-snug group-hover:text-accent sm:text-[17px]">{p.name}</span>
                    <span className="text-[13px] text-muted">{titles(count(p.id))}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {featured.length > 0 && <h2 className="eyebrow mb-4 mt-12">Svi izdavači</h2>}
      <ul className={`${featured.length > 0 ? "" : "mt-10 "}grid gap-3 sm:grid-cols-2 lg:grid-cols-3`}>
        {publishers.map((p) => (
          <li key={p.id}>
            <Link href={`/izdavaci/${p.slug}`} className="flex items-center justify-between gap-4 border border-line bg-card/60 p-6 transition hover:border-ink hover:bg-card">
              <span className="font-serif text-[20px] font-semibold">{p.name}</span>
              <span className="text-[13px] text-muted">{titles(count(p.id))}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
