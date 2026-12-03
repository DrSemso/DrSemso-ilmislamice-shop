import { shop } from "@/shop.config";

/** Bank account for customers who pay to the account instead of cash on delivery. */
export function BankDetails({ className = "" }: { className?: string }) {
  const b = shop.bankTransfer;
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-[3px] border border-line bg-surface p-3 text-[14px] ${className}`}>
      <dt className="text-muted">Račun</dt>
      <dd className="font-semibold tabular-nums select-all">{b.account}</dd>
      <dt className="text-muted">Primalac</dt>
      <dd>{b.holder}, {b.city}</dd>
    </dl>
  );
}
