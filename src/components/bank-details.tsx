import { shop } from "@/shop.config";

/** Payment details for customers who pay in advance: Serbian bank account ("bank") or Ria/MoneyGram ("ria"). */
export function BankDetails({ kind = "bank", className = "" }: { kind?: "bank" | "ria"; className?: string }) {
  const b = shop.bankTransfer;
  const m = shop.moneyTransfer;
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-[3px] border border-line bg-surface p-3 text-[14px] ${className}`}>
      {kind === "bank" ? (
        <>
          <dt className="text-muted">Račun</dt>
          <dd className="font-semibold tabular-nums select-all">{b.account}</dd>
          <dt className="text-muted">Primalac</dt>
          <dd>{b.holder}, {b.city}</dd>
        </>
      ) : (
        <>
          <dt className="text-muted">Primalac</dt>
          <dd className="font-semibold">{m.name}</dd>
          <dt className="text-muted">Adresa</dt>
          <dd>{m.address}</dd>
          <dt className="text-muted">Telefon</dt>
          <dd className="tabular-nums"><a href={`tel:${m.phone.replace(/\s/g, "")}`} className="link">{m.phone}</a></dd>
        </>
      )}
    </dl>
  );
}
