"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useCart } from "./cart";
import { BookCover } from "./book-cover";
import { convert, currencyForCountry, giftWrapFor, money, pickupLabel, pickupPlace, shippingFor, shippingLabel } from "@/lib/format";
import { shop } from "@/shop.config";
import { placeOrder, type OrderInput } from "@/app/(shop)/narudzba/actions";
import { FreeShippingBar } from "./free-shipping-bar";
import { BankDetails } from "./bank-details";

type Defaults = Pick<OrderInput, "email" | "full_name" | "phone" | "address" | "city" | "postal_code" | "country">;

export function CheckoutForm({ defaults, loggedIn }: { defaults: Defaults; loggedIn: boolean }) {
  const { lines, subtotalIn, clear, setQty, remove } = useCart();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState<Partial<Record<keyof OrderInput, string>>>({});
  const [country, setCountry] = useState(defaults.country || shop.shipping.countries[0]);
  const cur = currencyForCountry(country);
  const subtotal = subtotalIn(cur);
  const [city, setCity] = useState(defaults.city ?? "");
  const [wantsPickup, setWantsPickup] = useState(true);
  const place = pickupPlace(city, country);
  const canPickup = place != null;
  const [paymentChoice, setPayment] = useState<"cod" | "bank" | "ria">("cod");
  // Žiro račun is for Serbia, Ria/MoneyGram for everyone else: fall back to pouzeće when the country no longer fits.
  const prepay = cur === "RSD" ? "bank" : "ria";
  const payment = paymentChoice === "cod" || paymentChoice === prepay ? paymentChoice : "cod";
  const prepaid = payment !== "cod";
  const pickup = canPickup && wantsPickup;
  const shipping = pickup ? 0 : shippingFor(subtotal, cur, country, payment);
  const [gift, setGift] = useState(false);
  const giftPrice = gift ? giftWrapFor(cur) : 0;
  const total = subtotal + (shipping ?? 0) + giftPrice;

  if (!lines.length) {
    return (
      <div className="mt-8 rounded-xl bg-surface p-12 text-center">
        <p className="font-serif text-[24px] font-semibold">Korpa je prazna.</p>
        <Link href="/knjige" className="btn btn-dark mt-6">Pogledajte knjige</Link>
      </div>
    );
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input: OrderInput = {
      email: String(f.get("email") ?? ""),
      full_name: String(f.get("full_name") ?? ""),
      phone: String(f.get("phone") ?? ""),
      address: String(f.get("address") ?? ""),
      city: String(f.get("city") ?? ""),
      postal_code: String(f.get("postal_code") ?? ""),
      country: String(f.get("country") ?? ""),
      note: String(f.get("note") ?? ""),
      save: f.get("save") === "on",
      giftWrap: gift,
      pickup,
      payment,
      lines: lines.map((l) => ({ id: l.id, quantity: l.quantity })),
    };
    setError(null);
    start(async () => {
      const res = await placeOrder(input);
      if (res.ok) {
        clear();
        router.push(`/narudzba/hvala?broj=${res.number}${prepaid ? `&uplata=${payment}` : ""}`);
        return;
      }
      setError(res.error);
      setFields(res.fields ?? {});
      if (res.stock) {
        Object.entries(res.stock).forEach(([id, left]) => (left > 0 ? setQty(id, left) : remove(id)));
      }
    });
  }

  const field = (name: keyof Defaults, label: string, { className: wrap, ...props }: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={wrap}>
      <label htmlFor={`co-${name}`} className="label">{label}</label>
      <input
        id={`co-${name}`}
        name={name}
        defaultValue={defaults[name]}
        aria-invalid={Boolean(fields[name])}
        aria-describedby={fields[name] ? `co-${name}-err` : undefined}
        className={`input ${fields[name] ? "border-danger" : ""}`}
        {...props}
      />
      {fields[name] && <p id={`co-${name}-err`} className="mt-1 text-[13px] text-danger">{fields[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
      <div className="min-w-0 space-y-10">
        <fieldset className="space-y-4">
          <legend className="mb-2 font-serif text-[22px] font-bold">Kontakt</legend>
          {field("email", "E-mail", { type: "email", autoComplete: "email", required: true, readOnly: loggedIn && Boolean(defaults.email) })}
          {field("phone", "Telefon (za kurira)", { type: "tel", autoComplete: "tel", required: true })}
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-6">
          <legend className="mb-2 font-serif text-[22px] font-bold">Adresa za dostavu</legend>
          {field("full_name", "Ime i prezime", { autoComplete: "name", required: true, className: "sm:col-span-6" })}
          {field("address", "Ulica i broj", { autoComplete: "street-address", required: true, className: "sm:col-span-6" })}
          {field("postal_code", "Poštanski broj", { autoComplete: "postal-code", required: true, className: "sm:col-span-2" })}
          {field("city", "Grad", { autoComplete: "address-level2", required: true, className: "sm:col-span-4", onChange: (e) => setCity(e.target.value) })}
          <div className="sm:col-span-6">
            <label htmlFor="co-country" className="label">Država</label>
            <select id="co-country" name="country" value={country} onChange={(e) => setCountry(e.target.value)} className="input">
              {shop.shipping.countries.map((c) => <option key={c}>{c}</option>)}
            </select>
            {fields.country && <p className="mt-1 text-[13px] text-danger">{fields.country}</p>}
          </div>
          <div className="sm:col-span-6">
            <label htmlFor="co-note" className="label">Napomena (nije obavezno)</label>
            <textarea id="co-note" name="note" rows={3} className="input" placeholder="Npr. najbolje vrijeme za dostavu" />
          </div>
          {loggedIn && (
            <label className="flex items-center gap-2 text-[14px] sm:col-span-6">
              <input type="checkbox" name="save" defaultChecked className="h-4 w-4 accent-[var(--accent)]" /> Sačuvaj adresu za sljedeću narudžbu
            </label>
          )}
        </fieldset>
        {canPickup && (
          <fieldset className="space-y-3">
            <legend className="mb-3 font-serif text-[22px] font-bold">Preuzimanje</legend>
            <label className={`flex cursor-pointer items-start gap-3 rounded-[3px] border bg-card p-4 transition ${pickup ? "border-ink" : "border-line hover:border-ink/40"}`}>
              <input type="radio" name="delivery" checked={pickup} onChange={() => setWantsPickup(true)} className="mt-1 accent-[var(--ink)]" />
              <span className="flex-1">
                <span className="flex flex-wrap justify-between gap-2 font-semibold"><span>{shop.pickup.label} ({place?.city})</span><span>{place?.fee === "besplatno" ? "Besplatno" : place?.fee}</span></span>
                <span className="block text-[14px] text-muted">{shop.pickup.text}</span>
              </span>
            </label>
            <label className={`flex cursor-pointer items-start gap-3 rounded-[3px] border bg-card p-4 transition ${!pickup ? "border-ink" : "border-line hover:border-ink/40"}`}>
              <input type="radio" name="delivery" checked={!pickup} onChange={() => setWantsPickup(false)} className="mt-1 accent-[var(--ink)]" />
              <span className="flex-1">
                <span className="flex flex-wrap justify-between gap-2 font-semibold"><span>Dostava kurirom na adresu</span><span className="tabular-nums">{shippingLabel(shippingFor(subtotal, cur, country, payment), cur)}</span></span>
              </span>
            </label>
          </fieldset>
        )}
        <fieldset>
          <legend className="mb-3 font-serif text-[22px] font-bold">Poklon</legend>
          <label className={`flex cursor-pointer items-start gap-3 rounded-[3px] border bg-card p-4 transition ${gift ? "border-ink" : "border-line hover:border-ink/40"}`}>
            <input type="checkbox" name="gift_wrap" checked={gift} onChange={(e) => setGift(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--accent)]" />
            <span className="flex-1">
              <span className="flex flex-wrap justify-between gap-2 font-semibold">
                <span>{shop.giftWrap.label}</span>
                <span className="tabular-nums">+ {money(giftWrapFor(cur), cur)}</span>
              </span>
              <span className="block text-[14px] text-muted">{shop.giftWrap.text}</span>
            </span>
          </label>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-serif text-[22px] font-bold">Plaćanje</legend>
          <div className="space-y-3">
            <label className={`flex cursor-pointer items-start gap-3 rounded-[3px] border bg-card p-4 transition ${payment === "cod" ? "border-ink" : "border-line hover:border-ink/40"}`}>
              <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} className="mt-1 accent-[var(--ink)]" />
              <span>
                <span className="font-semibold">{pickup ? "Plaćanje pri preuzimanju" : "Plaćanje pouzećem"}</span>
                <span className="block text-[14px] text-muted">{pickup ? "Iznos plaćate gotovinom kad preuzmete knjige." : "Iznos plaćate kuriru gotovinom kad paket stigne."}</span>
              </span>
            </label>
            <label className={`flex cursor-pointer items-start gap-3 rounded-[3px] border bg-card p-4 transition ${prepaid ? "border-ink" : "border-line hover:border-ink/40"}`}>
              <input type="radio" name="payment" checked={prepaid} onChange={() => setPayment(prepay)} className="mt-1 accent-[var(--ink)]" />
              <span>
                <span className="font-semibold">{prepay === "bank" ? shop.bankTransfer.label : shop.moneyTransfer.label}</span>
                <span className="block text-[14px] text-muted">
                  {prepay === "bank"
                    ? `Uplatite iznos na žiro račun, a knjige šaljemo kad uplata stigne. Dostava je tada ${money(shop.shipping.RSD.bankPrice ?? 0, "RSD")}. Kao svrhu uplate upišite broj narudžbe.`
                    : "Pošaljite iznos preko Ria ili MoneyGram na ime ispod, a knjige šaljemo kad novac stigne. Kod slanja navedite broj narudžbe."}
                </span>
                {prepaid && <BankDetails kind={prepay} className="mt-3" />}
              </span>
            </label>
          </div>
        </fieldset>
      </div>

      <aside className="h-fit space-y-5 bg-surface p-6 lg:sticky lg:top-36">
        <h2 className="font-serif text-[22px] font-bold">Vaša narudžba</h2>
        {!pickup && <FreeShippingBar subtotal={subtotal} cur={cur} from={shop.shipping.freeByCountry[country]} />}
        <ul className="space-y-3">
          {lines.map((l) => (
            <li key={l.id} className="flex items-center gap-3 text-[14px]">
              <div className="w-11 shrink-0">
                <BookCover product={{ title: l.title, cover_url: l.cover_url, is_set: false, author: l.author ? { name: l.author } : null }} sizes="44px" />
              </div>
              <span className="min-w-0 flex-1">{l.title} <span className="text-muted">× {l.quantity}</span></span>
              <span className="tabular-nums">{money(convert(l.price, cur) * l.quantity, cur)}</span>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 border-t border-line pt-4 text-[15px]">
          <div className="flex justify-between"><dt>Knjige</dt><dd className="tabular-nums">{money(subtotal, cur)}</dd></div>
          <div className="flex justify-between"><dt>Dostava</dt><dd className="tabular-nums">{pickup ? pickupLabel(city, country) : shippingLabel(shipping, cur)}</dd></div>
          {gift && <div className="flex justify-between"><dt>Poklon pakovanje</dt><dd className="tabular-nums">{money(giftPrice, cur)}</dd></div>}
          <div className="flex justify-between border-t border-line pt-3 text-[18px] font-bold"><dt>{payment === "bank" ? "Za uplatu na račun" : payment === "ria" ? "Za uplatu (Ria / MoneyGram)" : pickup ? "Za plaćanje pri preuzimanju" : "Za plaćanje pouzećem"}</dt><dd className="text-right tabular-nums">{money(total, cur)}{shipping == null && <span className="block text-[12px] font-normal text-muted">+ dostava</span>}</dd></div>
        </dl>
        <p className="text-[12.5px] text-muted">
          {cur === "RSD" ? "Za dostavu u Srbiji plaćate u dinarima." : `Za dostavu van Srbije plaćate u ${cur === "BAM" ? "konvertibilnim markama (KM)" : "eurima"}.${shipping == null ? ` ${shop.shipping.byAgreementNote}` : ""}`}
        </p>
        {error && <p role="alert" className="rounded-[3px] bg-danger/10 p-3 text-[14px] text-danger">{error}</p>}
        <button disabled={pending} className="btn btn-dark w-full py-3.5 text-[15px]">
          {pending ? "Šaljem narudžbu…" : "Potvrdi narudžbu"}
        </button>
        <p className="text-[12.5px] text-muted">Klikom na dugme potvrđujete narudžbu s obavezom plaćanja{payment === "bank" ? " uplatom na račun" : payment === "ria" ? " uplatom preko Ria ili MoneyGram" : pickup ? " pri preuzimanju" : " pouzećem"}.</p>
      </aside>
    </form>
  );
}
