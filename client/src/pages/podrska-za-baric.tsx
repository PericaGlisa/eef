import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  Phone,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/contexts/LanguageContext";

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

function CopyAccountButton({
  value,
  ariaLabel,
  label,
  copiedLabel,
  variant = "navy",
  className = "",
}: {
  value: string;
  ariaLabel: string;
  label: string;
  copiedLabel: string;
  variant?: "navy" | "outline" | "onDark";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const styles = copied
    ? "bg-primary text-white border border-primary shadow-sm"
    : variant === "navy"
      ? "bg-[#171A54] hover:bg-primary text-white border border-transparent shadow-sm hover:shadow-md"
      : variant === "onDark"
        ? "bg-primary hover:bg-primary/90 text-white border border-white/15 shadow-sm hover:shadow-md"
        : "bg-white text-[#171A54] border border-[#171A54]/15 hover:border-primary/50 hover:bg-primary/5 hover:text-primary";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${styles} ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export default function PodrskaZaBaric() {
  const { isEnglish } = useLang();
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const homeHref = isEnglish ? "/en" : "/";
  const copyDefaultLabel = isEnglish ? "Copy account number" : "Kopiraj broj računa";
  const copiedLabel = isEnglish ? "Copied!" : "Kopirano!";

  const psychologicalLines = isEnglish
    ? [
        {
          name: "Clinic “Dr Laza Lazarević”",
          meta: "24/7, free and anonymous · press 3 for adolescents",
          phone: "0800 309 309",
          href: "tel:0800309309",
        },
        {
          name: "National Children's Helpline (NADEL)",
          meta: "24/7, free and confidential support for children and youth",
          phone: "116 111",
          href: "tel:116111",
        },
        {
          name: "Parents' Helpline",
          meta: "Free professional support for parents and guardians",
          phone: "0800 007 000",
          href: "tel:0800007000",
        },
      ]
    : [
        {
          name: "Klinika „Dr Laza Lazarević“",
          meta: "24/7, besplatno i anonimno · opcija 3 za adolescente",
          phone: "0800 309 309",
          href: "tel:0800309309",
        },
        {
          name: "Nacionalna dečja linija (NADEL)",
          meta: "24/7, besplatno i poverljivo za decu i mlade",
          phone: "116 111",
          href: "tel:116111",
        },
        {
          name: "Roditeljski telefon",
          meta: "Besplatna podrška roditeljima i starateljima",
          phone: "0800 007 000",
          href: "tel:0800007000",
        },
      ];

  useEffect(() => {
    const hash = window.location.hash?.slice(1);
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    if (!qrModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [qrModalOpen]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans text-slate-700 selection:bg-primary selection:text-white overflow-x-clip">
      <Navbar />

      {/* Header / Intro — matching eef.rs #0e1035 corporate navy */}
      <header className="bg-[#0e1035] text-white pt-36 pb-14 sm:pt-36 sm:pb-16 md:pt-44 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-15 mix-blend-overlay pointer-events-none"
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10">
          <nav
            aria-label={isEnglish ? "Breadcrumb" : "Navigacija"}
            className="flex items-center gap-2 text-xs text-slate-300 mb-5 sm:mb-6"
          >
            <Link href={homeHref} className="hover:text-primary transition-colors py-1">
              {isEnglish ? "Home" : "Početna"}
            </Link>
            <span aria-hidden="true" className="text-slate-500">
              /
            </span>
            <span className="text-white">
              {isEnglish ? "Support for Barič" : "Podrška za Barič"}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 min-w-0">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-primary">
                {isEnglish ? "Barič · December 12, 2026" : "Barič · 12. decembar 2026."}
              </p>
              <h1 className="text-3xl min-[380px]:text-4xl md:text-5xl font-heading font-bold text-white tracking-tight leading-tight">
                {isEnglish ? "Support for Barič" : "Podrška za Barič"}
              </h1>
              <p className="text-slate-200 text-[15px] sm:text-lg leading-relaxed">
                {isEnglish
                  ? "Following the tragedy at the “Prva iskra – Namenska” plant in Barič, the team at Eko Elektrofrigo extends its deepest condolences to the families of the victims and solidarity with the injured and all residents of Barič."
                  : "Povodom tragedije u fabrici „Prva iskra – Namenska“ u Bariču, kolektiv kompanije Eko Elektrofrigo izražava najdublje saučešće porodicama nastradalih i solidarnost sa povređenima i svim meštanima Bariča."}
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {isEnglish
                  ? "This page is intended for our employees, business partners, and website visitors to provide verified official channels for financial aid and support in one place."
                  : "Ova stranica namenjena je zaposlenima, poslovnim partnerima i posetiocima sajta kako bi na jednom mestu imali proverene zvanične informacije za pomoć i podršku."}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl aspect-[16/10] sm:aspect-[4/3] bg-[#0B0F19] border border-white/10 shadow-xl">
                <img
                  src="/assets/podrska-baric-editorial.webp"
                  alt={
                    isEnglish
                      ? "Orthodox beeswax candles burning quietly in sand as a mark of respect and solidarity with Barič"
                      : "Pravoslavne voštane sveće u pesku kao znak pijeteta i solidarnosti sa Baričem"
                  }
                  width={1920}
                  height={1440}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl space-y-14 sm:space-y-16">
          {/* 1. FINANCIAL DONATIONS — CITIZENS */}
          <section aria-labelledby="heading-donacije-gradjani" className="space-y-6">
            <h2
              id="heading-donacije-gradjani"
              className="text-2xl sm:text-3xl font-heading font-bold text-[#171A54] tracking-tight"
            >
              {isEnglish ? "Financial Donations — Individuals" : "Novčane donacije — Građani"}
            </h2>

            {/* Red Cross of Serbia + IPS QR Code */}
            <article
              id="ips-qr"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 min-w-0">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-[#171A54]">
                        {isEnglish ? "Red Cross of Serbia" : "Crveni krst Srbije"}
                      </h3>
                      <a
                        href="https://www.redcross.org.rs/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#171A54] hover:text-primary transition-colors underline underline-offset-4 py-1"
                      >
                        <span>redcross.org.rs</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
                      <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <dt className="text-xs text-slate-500">
                            {isEnglish ? "RSD Account Number" : "Dinarski račun"}
                          </dt>
                          <dd className="text-xl sm:text-2xl font-mono font-bold text-[#171A54] tracking-wide sm:tracking-wider tabular-nums mt-0.5 whitespace-nowrap">
                            205-32824-71
                          </dd>
                        </div>
                        <CopyAccountButton
                          value="205-32824-71"
                          ariaLabel={
                            isEnglish
                              ? "Copy Red Cross of Serbia RSD account number 205-32824-71"
                              : "Kopiraj broj dinarskog računa Crvenog krsta Srbije 205-32824-71"
                          }
                          label={copyDefaultLabel}
                          copiedLabel={copiedLabel}
                          className="w-full sm:w-auto shrink-0"
                        />
                      </div>

                      <div className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <dt className="text-xs text-slate-500">
                            {isEnglish ? "Recipient" : "Primalac"}
                          </dt>
                          <dd className="font-semibold text-[#171A54] mt-0.5">
                            {isEnglish
                              ? "Red Cross of Serbia, Simina 19, Belgrade"
                              : "Crveni krst Srbije, Simina 19, Beograd"}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            {isEnglish ? "Bank" : "Banka"}
                          </dt>
                          <dd className="font-semibold text-[#171A54] mt-0.5">
                            {isEnglish ? "NLB Bank AD Belgrade" : "NLB banka AD Beograd"}
                          </dd>
                        </div>
                      </div>

                      <div className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <dt className="text-xs text-slate-500">
                            {isEnglish ? "Payment purpose" : "Svrha uplate"}
                          </dt>
                          <dd className="font-semibold text-[#171A54] mt-0.5">
                            {isEnglish ? "Pomoć za Barič (Aid for Barič)" : "Pomoć za Barič"}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            {isEnglish ? "Payment code (domestic slip)" : "Šifra plaćanja (uplatnica)"}
                          </dt>
                          <dd className="font-mono font-semibold text-[#171A54] mt-0.5">289</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* IPS QR block */}
                <div className="lg:col-span-5 bg-[#F5F7FA] border-t lg:border-t-0 lg:border-l border-slate-200 p-5 sm:p-7 lg:p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-sm font-bold text-[#171A54]">
                    {isEnglish ? "NBS IPS QR Code" : "NBS IPS QR kod"}
                  </p>

                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    aria-label={
                      isEnglish
                        ? "Enlarge IPS QR code for easier scanning"
                        : "Uvećaj IPS QR kod za lakše skeniranje"
                    }
                    className="w-44 h-44 min-[375px]:w-52 min-[375px]:h-52 rounded-2xl bg-white p-3 border border-slate-200 hover:border-primary/50 shadow-sm transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img
                      src="/assets/crveni-krst-ips-qr.png"
                      alt={
                        isEnglish
                          ? "Official NBS IPS QR code of the Red Cross of Serbia for account 205-32824-71"
                          : "Zvanični NBS IPS QR kod Crvenog krsta Srbije za račun 205-32824-71"
                      }
                      width={208}
                      height={208}
                      className="w-full h-full object-contain"
                    />
                  </button>

                  <div className="w-full max-w-xs grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#171A54]/15 hover:border-primary/50 hover:bg-primary/5 hover:text-primary px-3 py-2 min-h-[42px] text-xs font-semibold text-[#171A54] transition-all duration-300 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEnglish ? "Enlarge" : "Uvećaj"}</span>
                    </button>
                    <a
                      href="/assets/crveni-krst-ips-qr.png"
                      download="crveni-krst-ips-qr.png"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#171A54]/15 hover:border-primary/50 hover:bg-primary/5 hover:text-primary px-3 py-2 min-h-[42px] text-xs font-semibold text-[#171A54] transition-all duration-300"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEnglish ? "Save QR" : "Sačuvaj QR"}</span>
                    </a>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
                    {isEnglish
                      ? "On mobile? Save the QR code image and load it in your Serbian m-banking app, or copy the account number. You can adjust the donation amount in the app."
                      : "Na telefonu? Sačuvajte sliku QR koda i učitajte je u m-banking aplikaciji, ili kopirajte broj računa. Iznos donacije možete izmeniti u aplikaciji."}
                  </p>
                </div>
              </div>
            </article>

            {/* Other official channels: Treasury, SPC SMS 2844, Donacije.rs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Ministry of Finance — Treasury Administration */}
              <article className="rounded-2xl bg-white border border-slate-200 hover:border-primary/40 transition-colors duration-300 p-6 flex flex-col justify-between gap-5 min-w-0 shadow-sm">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      {isEnglish
                        ? "Government of Serbia · Treasury Administration"
                        : "Vlada Srbije · Uprava za trezor"}
                    </p>
                    <h3 className="text-lg font-bold text-[#171A54] mt-0.5">
                      {isEnglish ? "Ministry of Finance" : "Ministarstvo finansija"}
                    </h3>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">
                        {isEnglish
                          ? "RSD Account (individuals & companies)"
                          : "Dinarski račun (građani i privreda)"}
                      </span>
                      <span className="font-mono font-bold text-[#171A54] text-base tabular-nums whitespace-nowrap">
                        840-593845-95
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">
                        {isEnglish
                          ? "Foreign Currency Account (international)"
                          : "Devizni račun (inostranstvo)"}
                      </span>
                      <span className="font-mono font-semibold text-slate-700 tabular-nums whitespace-nowrap">
                        840-19855-24
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <CopyAccountButton
                    value="840-593845-95"
                    ariaLabel={
                      isEnglish
                        ? "Copy Treasury Administration RSD account number 840-593845-95"
                        : "Kopiraj dinarski račun Uprave za trezor 840-593845-95"
                    }
                    label={isEnglish ? "Copy RSD account" : "Kopiraj dinarski račun"}
                    copiedLabel={copiedLabel}
                    variant="outline"
                    className="w-full"
                  />
                  <a
                    href="https://www.mfin.gov.rs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-primary transition-colors underline underline-offset-4 py-1"
                  >
                    <span>
                      {isEnglish
                        ? "International wire instructions: mfin.gov.rs"
                        : "Devizne instrukcije: mfin.gov.rs"}
                    </span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Humanitarian SMS (SPC) */}
              <article className="rounded-2xl bg-white border border-slate-200 hover:border-primary/40 transition-colors duration-300 p-6 flex flex-col justify-between gap-5 min-w-0 shadow-sm">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      {isEnglish ? "Serbian Orthodox Church" : "Srpska pravoslavna crkva"}
                    </p>
                    <h3 className="text-lg font-bold text-[#171A54] mt-0.5">
                      {isEnglish ? "Humanitarian SMS" : "Humanitarni SMS"}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="text-3xl font-mono font-bold text-[#171A54] tracking-wider tabular-nums">
                      2844
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {isEnglish ? "200 RSD (Serbian networks)" : "200 RSD (sve mreže)"}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {isEnglish ? (
                      <>
                        International transfers via the Archdiocese of Belgrade and Karlovci —
                        SWIFT/BIC:{" "}
                        <span className="font-mono font-semibold text-[#171A54]">RZBSRSBG</span>{" "}
                        (RSD account:{" "}
                        <span className="font-mono text-[#171A54] whitespace-nowrap">
                          205-58219-31
                        </span>
                        , reference <span className="font-mono text-[#171A54]">230102</span>).
                      </>
                    ) : (
                      <>
                        Devizne uplate preko Arhiepiskopije beogradsko-karlovačke — SWIFT/BIC:{" "}
                        <span className="font-mono font-semibold text-[#171A54]">RZBSRSBG</span>{" "}
                        (dinarski račun:{" "}
                        <span className="font-mono text-[#171A54] whitespace-nowrap">
                          205-58219-31
                        </span>
                        , poziv na broj <span className="font-mono text-[#171A54]">230102</span>).
                      </>
                    )}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href="sms:2844"
                    className="inline-flex items-center justify-center rounded-full bg-[#171A54] hover:bg-primary text-white px-5 py-2.5 text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-md min-h-[44px] w-full"
                  >
                    {isEnglish ? "Send SMS to 2844" : "Pošalji SMS na 2844"}
                  </a>
                  <a
                    href="https://spc.rs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-primary transition-colors underline underline-offset-4 py-1"
                  >
                    <span>{isEnglish ? "Source: spc.rs" : "Izvor: spc.rs"}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Online Card Donation — Donacije.rs */}
              <article className="rounded-2xl bg-white border border-slate-200 hover:border-primary/40 transition-colors duration-300 p-6 flex flex-col justify-between gap-5 md:col-span-2 lg:col-span-1 min-w-0 shadow-sm">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      {isEnglish ? "Online card donation" : "Onlajn donacija karticom"}
                    </p>
                    <h3 className="text-lg font-bold text-[#171A54] mt-0.5">
                      {isEnglish ? "Solidarity for Barič" : "Solidarnost za Barič"}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isEnglish ? (
                      <>
                        Donate by payment card from Serbia or abroad via the verified{" "}
                        <span className="font-semibold text-[#171A54]">Donacije.rs</span> platform.
                      </>
                    ) : (
                      <>
                        Donacija platnom karticom iz zemlje i inostranstva preko platforme{" "}
                        <span className="font-semibold text-[#171A54]">Donacije.rs</span>.
                      </>
                    )}
                  </p>
                </div>

                <a
                  href="https://www.donacije.rs/projekat/solidarnost-za-baric/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171A54] hover:bg-primary text-white px-5 py-2.5 text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-md min-h-[44px] w-full"
                >
                  <span>{isEnglish ? "Donate on Donacije.rs" : "Doniraj na Donacije.rs"}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            </div>
          </section>

          {/* 2. CORPORATE & BUSINESS SUPPORT — matching #0e1035 brand container */}
          <section
            id="pomoc-privrede"
            aria-labelledby="heading-pomoc-privrede"
            className="scroll-mt-24 rounded-3xl bg-[#0e1035] text-white p-6 sm:p-8 lg:p-10 space-y-6 shadow-xl border border-white/10"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-primary">
                {isEnglish
                  ? "For legal entities and business partners"
                  : "Za pravna lica i poslovne partnere"}
              </p>
              <h2
                id="heading-pomoc-privrede"
                className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight"
              >
                {isEnglish ? "Corporate & Business Support" : "Pomoć privrede i kompanija"}
              </h2>
            </div>

            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-sm font-semibold text-white">
                  {isEnglish
                    ? "Chamber of Commerce and Industry of Serbia (PKS) — Banka Poštanska štedionica"
                    : "Privredna komora Srbije (PKS) — Banka Poštanska štedionica"}
                </p>
                <p className="text-base min-[375px]:text-lg sm:text-2xl font-mono font-bold tracking-normal sm:tracking-wider tabular-nums text-white whitespace-nowrap overflow-x-auto scrollbar-hide">
                  200-2278590101868-55
                </p>
              </div>
              <CopyAccountButton
                value="200-2278590101868-55"
                ariaLabel={
                  isEnglish
                    ? "Copy Chamber of Commerce and Industry of Serbia account number 200-2278590101868-55"
                    : "Kopiraj namenski račun Privredne komore Srbije 200-2278590101868-55"
                }
                label={copyDefaultLabel}
                copiedLabel={copiedLabel}
                variant="onDark"
                className="w-full sm:w-auto shrink-0"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                <span>
                  {isEnglish
                    ? "Corporate aid coordination (accommodation, equipment, materials):"
                    : "Ponude pomoći privrede (smeštaj, oprema, materijal):"}
                </span>
                <a
                  href="tel:+381668750600"
                  className="text-white hover:text-primary font-mono font-semibold transition-colors whitespace-nowrap py-0.5"
                >
                  066 875 06 00
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="mailto:kriznistab@pks.rs"
                  className="text-white hover:text-primary font-semibold transition-colors break-all py-0.5"
                >
                  kriznistab@pks.rs
                </a>
              </div>
              <a
                href="https://pks.rs/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:text-primary font-semibold transition-colors shrink-0 self-start sm:self-center py-0.5"
              >
                <span>pks.rs</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 3. IMPORTANT SERVICE INFORMATION */}
          <section aria-labelledby="heading-servisne-informacije" className="space-y-5">
            <h2
              id="heading-servisne-informacije"
              className="text-2xl sm:text-3xl font-heading font-bold text-[#171A54] tracking-tight"
            >
              {isEnglish ? "Important Service Updates" : "Važne servisne informacije"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div
                role="region"
                aria-label={isEnglish ? "In-kind donations notice" : "Obaveštenje o robnoj pomoći"}
                className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-[#171A54] p-6 space-y-2 shadow-sm"
              >
                <h3 className="text-base font-bold text-[#171A54]">
                  {isEnglish
                    ? "Material / in-kind aid — collection suspended"
                    : "Robna pomoć — prijem je obustavljen"}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isEnglish
                    ? "The Red Cross of Serbia has temporarily suspended the collection of material and in-kind donations as storage capacities are full. Financial donations are currently the sole priority."
                    : "Crveni krst Srbije privremeno je obustavio prijem robne i materijalne pomoći jer su skladišni kapaciteti na terenu popunjeni. Trenutni prioritet su isključivo novčane donacije."}
                </p>
              </div>

              <div
                role="region"
                aria-label={isEnglish ? "Blood donation status" : "Status dobrovoljnog davanja krvi"}
                className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-primary p-6 space-y-2.5 shadow-sm"
              >
                <h3 className="text-base font-bold text-[#171A54]">
                  {isEnglish
                    ? "Blood donation — please postpone for next week"
                    : "Davanje krvi — privremeno odložiti"}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isEnglish
                    ? "Nearly 2,300 blood units have been collected and reserves are currently stable. The Blood Transfusion Institute of Serbia (Svetog Save 39, Belgrade) appealed to citizens to temporarily postpone donations until next week."
                    : "Prikupljeno je skoro 2.300 jedinica krvi i zalihe su stabilne. Institut za transfuziju krvi Srbije (Svetog Save 39, Beograd) apelovao je da se davanje krvi privremeno odloži za narednu sedmicu."}
                </p>
                <a
                  href="https://itks.rs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171A54] hover:text-primary transition-colors underline underline-offset-4 py-1"
                >
                  <span>
                    {isEnglish
                      ? "Check upcoming schedules at itks.rs"
                      : "Raspored za naredne dane na itks.rs"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* 4. FREE PSYCHOLOGICAL SUPPORT (24/7) */}
          <section aria-labelledby="heading-psiholoska-podrska" className="space-y-5">
            <h2
              id="heading-psiholoska-podrska"
              className="text-2xl sm:text-3xl font-heading font-bold text-[#171A54] tracking-tight"
            >
              {isEnglish
                ? "Free Psychological Support (24/7)"
                : "Besplatna psihološka podrška (24/7)"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {psychologicalLines.map((line) => (
                <div
                  key={line.phone}
                  className="rounded-2xl bg-white border border-slate-200 hover:border-primary/40 transition-colors duration-300 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base font-bold text-[#171A54]">{line.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{line.meta}</p>
                  </div>
                  <a
                    href={line.href}
                    aria-label={
                      isEnglish
                        ? `Call ${line.name} at ${line.phone}`
                        : `Pozovi ${line.name} na broj ${line.phone}`
                    }
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#171A54] hover:bg-primary text-white px-5 py-2.5 text-sm font-mono font-bold tracking-wider whitespace-nowrap shrink-0 min-h-[46px] transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{line.phone}</span>
                  </a>
                </div>
              ))}

              <div className="rounded-2xl bg-white border border-slate-200 hover:border-primary/40 transition-colors duration-300 p-5 flex flex-col justify-between gap-3 shadow-sm">
                <div>
                  <h3 className="text-base font-bold text-[#171A54]">
                    {isEnglish
                      ? "Psychological Support — Faculty of Philosophy, Belgrade"
                      : "Psihološka podrška Filozofskog fakulteta u Beogradu"}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {isEnglish ? "Free online support" : "Besplatna onlajn podrška"}
                  </p>
                </div>
                <div className="flex flex-col min-[420px]:flex-row flex-wrap items-start min-[420px]:items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#171A54]">
                  <a
                    href="mailto:psiholoskapodrskastudentima@gmail.com"
                    className="hover:text-primary transition-colors underline underline-offset-4 break-all py-0.5"
                  >
                    psiholoskapodrskastudentima@gmail.com
                  </a>
                  <a
                    href="https://www.instagram.com/psiholoskapodrskastudentima/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-primary transition-colors py-0.5"
                  >
                    <span>@psiholoskapodrskastudentima</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 5. TRANSPARENCY FOOTER */}
          <footer className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
            <div className="space-y-1">
              <p>
                {isEnglish ? (
                  <>
                    Information gathered from official sources.{" "}
                    <span className="font-semibold text-[#171A54]">
                      Last updated: December 17, 2026.
                    </span>
                  </>
                ) : (
                  <>
                    Informacije su prikupljene iz zvaničnih izvora.{" "}
                    <span className="font-semibold text-[#171A54]">
                      Poslednje ažuriranje: 17. decembar 2026.
                    </span>
                  </>
                )}
              </p>
              <p className="text-[10px] text-slate-400">
                {isEnglish
                  ? "Photo: Rino Porrovecchio (CC BY-SA 2.0)"
                  : "Foto: Rino Porrovecchio (CC BY-SA 2.0)"}
              </p>
            </div>
            <Link
              href={homeHref}
              className="group inline-flex items-center gap-2 rounded-full border border-[#171A54]/15 bg-white hover:border-primary/50 hover:bg-primary/5 hover:text-primary px-5 py-2.5 text-sm font-semibold text-[#171A54] transition-all duration-300 shrink-0 self-start sm:self-center"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{isEnglish ? "Back to home" : "Nazad na početnu"}</span>
            </Link>
          </footer>
        </div>
      </main>

      <Footer />

      {/* Responsive Lightbox Modal for IPS QR Code (fits 320px+ screens cleanly) */}
      {qrModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={() => setQrModalOpen(false)}
          className="fixed inset-0 z-[100] bg-[#0e1035]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-2xl bg-white p-5 sm:p-6 text-center space-y-4 relative shadow-2xl border border-slate-200"
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              aria-label={
                isEnglish
                  ? "Close enlarged IPS QR code view"
                  : "Zatvori uvećani prikaz IPS QR koda"
              }
              className="absolute top-3 right-3 w-10 h-10 rounded-full hover:bg-slate-100 text-[#171A54] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="pt-1 pr-6 text-left sm:text-center sm:pr-0">
              <h3 id="qr-modal-title" className="text-base sm:text-lg font-bold text-[#171A54]">
                {isEnglish ? "Red Cross of Serbia — IPS QR" : "Crveni krst Srbije — IPS QR"}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 font-mono">205-32824-71</p>
            </div>

            <div className="mx-auto w-full max-w-[272px] aspect-square rounded-2xl border border-slate-200 p-2.5 bg-white">
              <img
                src="/assets/crveni-krst-ips-qr.png"
                alt={
                  isEnglish
                    ? "Enlarged NBS IPS QR code of the Red Cross of Serbia for account 205-32824-71"
                    : "Uvećani NBS IPS QR kod Crvenog krsta Srbije za račun 205-32824-71"
                }
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
