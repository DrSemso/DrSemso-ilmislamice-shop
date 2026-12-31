// Everything shop-specific lives here: name, contact, shipping, menu, home copy, FAQ.
// A new shop built from this template starts by editing this file and src/app/theme.css.

export const shop = {
  name: "ILM e-islamic shop",
  shortName: "ILM",
  arabicMark: "العلم",
  tagline: "Islamska literatura na bosanskom jeziku",
  description:
    "Islamske knjige na bosanskom jeziku: tefsir, hadis, akaid, sira, knjige za djecu i setovi knjiga. Plaćanje pouzećem, dostava širom svijeta.",
  locale: "bs-BA",
  // Prices are entered in dinars (RSD). Visitors from Serbia see dinars, everyone else euros (din / eurRate).
  currency: {
    base: "RSD" as const,
    eurRate: 120, // 1800 din = 15 €
    // Fixed, rounded euro prices for common dinar prices; any other price uses din / eurRate.
    eurPrices: {
      250: 2, 350: 3, 700: 6, 800: 7, 900: 7.5, 1500: 13, 1900: 16, 3500: 30, 4200: 35,
      8800: 75, 9400: 80, 10000: 85, 10600: 90, 11800: 100, 14000: 120, 15000: 130,
      400: 3.5, 450: 4, 500: 4.5, 650: 5.5, 750: 6.5, 1000: 8.5, 1050: 9, 1100: 9.5, 2000: 17, 3300: 28, 8200: 70, 17500: 150,
    } as Record<number, number>,
    homeCountry: "Srbija", // orders shipped here are charged in dinars, all other countries in euros
    bamCountry: "Bosna i Hercegovina", // orders shipped here are charged in konvertibilne marke (KM)
    bamPerEur: 2, // KM price = euro price × 2
  },
  contact: {
    email: "ilmislamiceshop@gmail.com",
    phone: "+381 63 834 3738",
    whatsapp: "381638343738", // digits only, used for wa.me links
    instagram: "https://www.instagram.com/ilmislamiceshop_knjige/",
    address: "",
  },
  shipping: {
    // Courier price per currency, in that currency's own units. freeFrom: free shipping above this subtotal; 0 disables.
    // price null = "po dogovoru": the shop calls the customer with the shipping cost (depends on where they order from).
    RSD: { price: 600 as number | null, freeFrom: 7000, bankPrice: 370 }, // bankPrice: courier price when paid to the bank account (not pouzeće)
    EUR: { price: null as number | null, freeFrom: 0, bankPrice: null as number | null },
    BAM: { price: null as number | null, freeFrom: 0, bankPrice: null as number | null },
    // Free shipping above this order subtotal (in that country's currency, i.e. euros outside Serbia).
    freeByCountry: { "Crna Gora": 100 } as Record<string, number>,
    byAgreementNote: "Cijenu dostave van Srbije javljamo Vam telefonom prije slanja, zavisi od toga gdje šaljemo.",
    countries: ["Srbija", "Bosna i Hercegovina", "Crna Gora", "Hrvatska", "Kosovo", "Makedonija", "Slovenija", "Austrija", "Njemačka", "Švicarska", "Belgija", "Holandija", "Italija", "Luksemburg", "Francuska", "Danska", "Norveška", "Švedska", "Finska", "Rusija", "Kanada", "Australija", "Turska", "Drugo"],
    deliveryTime: "2 do 5 radnih dana",
  },
  // Optional gift wrapping at checkout, priced per currency (in that currency's own units).
  // Customers in these cities (Serbia) can pick their books up in person, without shipping.
  pickup: {
    places: [
      { city: "Novi Pazar", country: "Srbija", fee: "besplatno" },
      { city: "Tutin", country: "Srbija", fee: "besplatno" },
      { city: "Rožaje", country: "Crna Gora", fee: "besplatno" },
      { city: "Skoplje", aliases: ["Skopje"], country: "Makedonija", fee: "60 mkd po knjizi" },
    ] as { city: string; aliases?: string[]; country: string; fee: string }[],
    label: "Lično preuzimanje",
    text: "Knjige preuzimate lično, bez poštarine. Javićemo vam se telefonom da dogovorimo preuzimanje.",
  },
  // Shown in the cart and at checkout for customers who prefer to pay to the bank account instead of cash on delivery.
  bankTransfer: {
    label: "Uplata na žiro račun",
    note: "za uplate iz Srbije",
    account: "200-0000121651300-86",
    holder: "Dino Gusinac",
    city: "Novi Pazar",
  },
  // Money transfer for customers outside Serbia.
  moneyTransfer: {
    label: "Uplata preko Ria ili MoneyGram",
    note: "za uplate iz inostranstva",
    name: "Dino Gusinac",
    address: "Novi Pazar 36300, Srbija",
    phone: "+381 63 834 37 38",
  },
  // Delivery and pickup summary shown in the cart overview.
  deliveryInfo: {
    shipping: "Dostava za Srbiju 600 din. pouzećem, a 370 din uz uplatu na žiro račun (cijena dostave za druge zemlje se razlikuje)",
    extra: [
      "Besplatna dostava za Crnu Goru iznad 100 €",
      "Besplatna dostava za Njemačku, Austriju, Švicarsku, Luksemburg i Holandiju za narudžbe preko 300€ (ukoliko šaljemo busem)",
    ],
  },
  giftWrap: {
    RSD: 400,
    EUR: 3.5,
    BAM: 7,
    label: "Zapakuj kao poklon",
    text: "Knjige zapakujemo u poklon papir, spremne za darivanje.",
  },
  announcements: [
    "Dostava širom svijeta",
    "Besplatna dostava u Srbiji iznad 7.000 din",
  ],
  nav: [
    { label: "Knjige", href: "/knjige" },
    { label: "Setovi knjiga", href: "/setovi" },
    { label: "Izdavači", href: "/izdavaci" },
    { label: "Autori", href: "/autori" },
  ],
  hero: {
    eyebrow: "Islamska knjižara",
    title: "Znanje koje ostaje.",
    text: "Islamska literatura na bosanskom jeziku, od tefsira i hadisa do knjiga za djecu. Naručite online i platite pouzećem kad knjiga stigne na vašu adresu.",
    primary: { label: "Pogledajte knjige", href: "/knjige" },
    secondary: { label: "Setovi knjiga", href: "/setovi" },
  },
  advantages: [
    { title: "Plaćanje pouzećem", text: "Plaćate kuriru kad paket stigne. Bez kartica i online plaćanja." },
    { title: "Brza dostava", text: "Paket šaljemo u roku od 24 do 48 sati od potvrde narudžbe." },
    { title: "Provjereni izdavači", text: "Samo naslovi poznatih izdavača islamske literature." },
    { title: "Pomoć pri izboru", text: "Pišite nam u chatu ili na WhatsApp i preporučit ćemo knjigu." },
  ],
  faq: [
    {
      q: "Kako mogu naručiti?",
      a: "Dodajte knjige u korpu, kliknite na 'Naruči' i upišite adresu za dostavu. Nalog nije potreban. Na e-mail dobijate potvrdu narudžbe.",
    },
    {
      q: "Kako se plaća?",
      a: "• Pouzećem: iznos plaćate kuriru kad vam paket stigne.\n\n• Uplatom na žiro račun (za uplate iz Srbije):\nDino Gusinac, Novi Pazar\n200-0000121651300-86\n\n• Uplata preko Ria ili MoneyGram (za uplate iz inostranstva):\nDino Gusinac\nNovi Pazar 36300\nSrbija\n+381 63 834 37 38",
    },
    {
      q: "Koliko traje dostava?",
      a: "Dostava traje obično 2 do 5 radnih dana od potvrde narudžbe.",
    },
    {
      q: "Koliko košta dostava?",
      a: "U Srbiji dostava košta 600 din uz plaćanje pouzećem, a 370 din uz uplatu na žiro račun. Iznad 7.000 din dostava je besplatna. U Crnu Goru dostava je besplatna iznad 100 €. Za ostale zemlje cijena dostave je po dogovoru: nakon narudžbe Vas zovemo i kažemo koliko košta, zavisi odakle naručujete.",
    },
    {
      q: "Da li dostavljate u moju zemlju?",
      a: "Dostavljamo u BiH, Srbiju, Crnu Goru i Hrvatsku, a za ostale zemlje nas kontaktirajte pa ćemo dogovoriti dostavu.",
    },
    {
      q: "Mogu li vratiti knjigu?",
      a: "Da, u roku od 14 dana ako knjiga nije oštećena. Javite nam se e-mailom ili na WhatsApp.",
    },
    {
      q: "Kako da pratim narudžbu?",
      a: "Prijavite se na 'Moj račun' e-mail adresom koju ste koristili pri naručivanju i vidjet ćete status svih narudžbi.",
    },
  ],
} as const;

export type Shop = typeof shop;
