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
  label = "Kopiraj broj računa",
  variant = "navy",
  className = "",
}: {
  value: string;
  ariaLabel: string;
  label?: string;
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
    ? "bg-emerald-700 text-white border border-emerald-700"
    : variant === "navy"
      ? "bg-[#171A54] text-white hover:bg-[#1F246E] border border-[#171A54]"
      : variant === "onDark"
        ? "bg-white text-[#171A54] hover:bg-slate-100 border border-white"
        : "bg-white text-[#171A54] hover:bg-slate-100 border border-slate-300";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] focus-visible:ring-offset-2 ${styles} ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kopirano!</span>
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

const PSYCHOLOGICAL_LINES = [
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

export default function PodrskaZaBaric() {
  const [qrModalOpen, setQrModalOpen] = useState(false);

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
    <div className="min-h-screen bg-[#F7F6F3] font-sans text-slate-800 selection:bg-[#171A54]/15 selection:text-[#171A54] overflow-x-clip">
      <Navbar />

      {/* Header / Uvodni blok — ample top clearance for fixed mobile & desktop navbar */}
      <header className="bg-[#0E1035] text-white pt-36 pb-12 sm:pt-36 sm:pb-14 md:pt-40 md:pb-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <nav
            aria-label="Navigacija"
            className="flex items-center gap-2 text-xs text-slate-300 mb-5 sm:mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors py-1">
              Početna
            </Link>
            <span aria-hidden="true" className="text-slate-500">
              /
            </span>
            <span className="text-white">Podrška za Barič</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 min-w-0">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-300">
                Barič · 12. decembar 2026.
              </p>
              <h1 className="text-3xl min-[380px]:text-4xl md:text-5xl font-heading font-semibold text-white tracking-tight leading-tight">
                Podrška za Barič
              </h1>
              <p className="text-slate-200 text-[15px] sm:text-lg leading-relaxed">
                Povodom tragedije u fabrici „Prva iskra – Namenska“ u Bariču, kolektiv kompanije Eko
                Elektrofrigo izražava najdublje saučešće porodicama nastradalih i solidarnost sa
                povređenima i svim meštanima Bariča.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Ova stranica namenjena je zaposlenima, poslovnim partnerima i posetiocima sajta kako
                bi na jednom mestu imali proverene zvanične informacije za pomoć i podršku.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl aspect-[16/10] sm:aspect-[4/3] bg-slate-950 border border-white/10">
                <img
                  src="/assets/podrska-baric-editorial.webp"
                  alt="Pravoslavne voštane sveće u pesku kao znak pijeteta i solidarnosti sa Baričem"
                  width={1920}
                  height={1440}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="py-10 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl space-y-12 sm:space-y-14">
          {/* 1. NOVČANE DONACIJE — GRAĐANI */}
          <section aria-labelledby="heading-donacije-gradjani" className="space-y-5 sm:space-y-6">
            <h2
              id="heading-donacije-gradjani"
              className="text-2xl sm:text-3xl font-heading font-semibold text-[#171A54] tracking-tight"
            >
              Novčane donacije — Građani
            </h2>

            {/* Crveni krst Srbije + IPS QR kod */}
            <article
              id="ips-qr"
              className="scroll-mt-24 rounded-xl bg-white border border-slate-200 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 min-w-0">
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-[#171A54]">
                        Crveni krst Srbije
                      </h3>
                      <a
                        href="https://www.redcross.org.rs/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#171A54] underline underline-offset-4 py-1"
                      >
                        <span>redcross.org.rs</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <dt className="text-xs text-slate-500">Dinarski račun</dt>
                          <dd className="text-xl sm:text-2xl font-mono font-bold text-[#171A54] tracking-wide sm:tracking-wider tabular-nums mt-0.5 whitespace-nowrap">
                            205-32824-71
                          </dd>
                        </div>
                        <CopyAccountButton
                          value="205-32824-71"
                          ariaLabel="Kopiraj broj dinarskog računa Crvenog krsta Srbije 205-32824-71"
                          className="w-full sm:w-auto shrink-0"
                        />
                      </div>

                      <div className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <dt className="text-xs text-slate-500">Primalac</dt>
                          <dd className="font-medium text-slate-900 mt-0.5">
                            Crveni krst Srbije, Simina 19, Beograd
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Banka</dt>
                          <dd className="font-medium text-slate-900 mt-0.5">
                            NLB banka AD Beograd
                          </dd>
                        </div>
                      </div>

                      <div className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <dt className="text-xs text-slate-500">Svrha uplate</dt>
                          <dd className="font-medium text-slate-900 mt-0.5">Pomoć za Barič</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Šifra plaćanja (uplatnica)</dt>
                          <dd className="font-mono font-medium text-slate-900 mt-0.5">289</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* IPS QR blok */}
                <div className="lg:col-span-5 bg-[#FAF9F6] border-t lg:border-t-0 lg:border-l border-slate-200 p-5 sm:p-7 lg:p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-sm font-semibold text-[#171A54]">NBS IPS QR kod</p>

                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    aria-label="Uvećaj IPS QR kod za lakše skeniranje"
                    className="w-44 h-44 min-[375px]:w-52 min-[375px]:h-52 rounded-xl bg-white p-2.5 border border-slate-200 hover:border-[#171A54]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
                  >
                    <img
                      src="/assets/crveni-krst-ips-qr.png"
                      alt="Zvanični NBS IPS QR kod Crvenog krsta Srbije za račun 205-32824-71"
                      width={208}
                      height={208}
                      className="w-full h-full object-contain"
                    />
                  </button>

                  <div className="w-full max-w-xs grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 px-3 py-2 min-h-[42px] text-xs font-medium text-[#171A54] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Uvećaj</span>
                    </button>
                    <a
                      href="/assets/crveni-krst-ips-qr.png"
                      download="crveni-krst-ips-qr.png"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 px-3 py-2 min-h-[42px] text-xs font-medium text-[#171A54] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Sačuvaj QR</span>
                    </a>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
                    Na telefonu? Sačuvajte sliku QR koda i učitajte je u m-banking aplikaciji, ili
                    kopirajte broj računa. Iznos donacije možete izmeniti u aplikaciji.
                  </p>
                </div>
              </div>
            </article>

            {/* Ostali zvanični kanali: 1 col mobile, 2 cols tablet, 3 cols desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {/* Uprava za trezor (Vlada Srbije) */}
              <article className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">Vlada Srbije · Uprava za trezor</p>
                    <h3 className="text-lg font-semibold text-[#171A54] mt-0.5">
                      Ministarstvo finansija
                    </h3>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">
                        Dinarski račun (građani i privreda)
                      </span>
                      <span className="font-mono font-bold text-[#171A54] text-base tabular-nums whitespace-nowrap">
                        840-593845-95
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">
                        Devizni račun (inostranstvo)
                      </span>
                      <span className="font-mono font-semibold text-slate-800 tabular-nums whitespace-nowrap">
                        840-19855-24
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <CopyAccountButton
                    value="840-593845-95"
                    ariaLabel="Kopiraj dinarski račun Uprave za trezor 840-593845-95"
                    label="Kopiraj dinarski račun"
                    variant="outline"
                    className="w-full"
                  />
                  <a
                    href="https://www.mfin.gov.rs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-[#171A54] underline underline-offset-4 py-1"
                  >
                    <span>Devizne instrukcije: mfin.gov.rs</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Humanitarni SMS (SPC) */}
              <article className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">Srpska pravoslavna crkva</p>
                    <h3 className="text-lg font-semibold text-[#171A54] mt-0.5">
                      Humanitarni SMS
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="text-3xl font-mono font-bold text-[#171A54] tracking-wider tabular-nums">
                      2844
                    </span>
                    <span className="text-xs font-medium text-slate-600">200 RSD (sve mreže)</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Devizne uplate preko Arhiepiskopije beogradsko-karlovačke — SWIFT/BIC:{" "}
                    <span className="font-mono font-semibold text-slate-900">RZBSRSBG</span>{" "}
                    (dinarski račun:{" "}
                    <span className="font-mono text-slate-800 whitespace-nowrap">205-58219-31</span>
                    , poziv na broj <span className="font-mono text-slate-800">230102</span>).
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href="sms:2844"
                    className="inline-flex items-center justify-center rounded-lg bg-[#171A54] hover:bg-[#1F246E] text-white px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px] w-full"
                  >
                    Pošalji SMS na 2844
                  </a>
                  <a
                    href="https://spc.rs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-[#171A54] underline underline-offset-4 py-1"
                  >
                    <span>Izvor: spc.rs</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Onlajn donacija karticom — Donacije.rs */}
              <article className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-5 md:col-span-2 lg:col-span-1 min-w-0">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">Onlajn donacija karticom</p>
                    <h3 className="text-lg font-semibold text-[#171A54] mt-0.5">
                      Solidarnost za Barič
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Donacija platnom karticom iz zemlje i inostranstva preko platforme{" "}
                    <span className="font-medium text-slate-900">Donacije.rs</span>.
                  </p>
                </div>

                <a
                  href="https://www.donacije.rs/projekat/solidarnost-za-baric/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171A54] hover:bg-[#1F246E] text-white px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px] w-full"
                >
                  <span>Doniraj na Donacije.rs</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            </div>
          </section>

          {/* 2. POMOĆ PRIVREDE I KOMPANIJA */}
          <section
            id="pomoc-privrede"
            aria-labelledby="heading-pomoc-privrede"
            className="scroll-mt-24 rounded-xl bg-[#11153B] text-white p-5 sm:p-7 lg:p-8 space-y-5"
          >
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-300">
                Za pravna lica i poslovne partnere
              </p>
              <h2
                id="heading-pomoc-privrede"
                className="text-2xl sm:text-3xl font-heading font-semibold text-white tracking-tight"
              >
                Pomoć privrede i kompanija
              </h2>
            </div>

            <div className="rounded-lg bg-white/[0.06] border border-white/15 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-sm font-semibold text-white">
                  Privredna komora Srbije (PKS) — Banka Poštanska štedionica
                </p>
                <p className="text-base min-[375px]:text-lg sm:text-2xl font-mono font-bold tracking-normal sm:tracking-wider tabular-nums text-white whitespace-nowrap overflow-x-auto scrollbar-hide">
                  200-2278590101868-55
                </p>
              </div>
              <CopyAccountButton
                value="200-2278590101868-55"
                ariaLabel="Kopiraj namenski račun Privredne komore Srbije 200-2278590101868-55"
                variant="onDark"
                className="w-full sm:w-auto shrink-0"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                <span>Ponude pomoći privrede (smeštaj, oprema, materijal):</span>
                <a
                  href="tel:+381668750600"
                  className="text-white font-mono hover:underline whitespace-nowrap py-0.5"
                >
                  066 875 06 00
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="mailto:kriznistab@pks.rs"
                  className="text-white hover:underline break-all py-0.5"
                >
                  kriznistab@pks.rs
                </a>
              </div>
              <a
                href="https://pks.rs/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:underline shrink-0 self-start sm:self-center py-0.5"
              >
                <span>pks.rs</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 3. VAŽNE SERVISNE INFORMACIJE */}
          <section aria-labelledby="heading-servisne-informacije" className="space-y-4 sm:space-y-5">
            <h2
              id="heading-servisne-informacije"
              className="text-2xl sm:text-3xl font-heading font-semibold text-[#171A54] tracking-tight"
            >
              Važne servisne informacije
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div
                role="region"
                aria-label="Obaveštenje o robnoj pomoći"
                className="rounded-xl bg-white border border-slate-200 border-l-4 border-l-amber-600 p-5 sm:p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-[#171A54]">
                  Robna pomoć — prijem je obustavljen
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Crveni krst Srbije privremeno je obustavio prijem robne i materijalne pomoći jer
                  su skladišni kapaciteti na terenu popunjeni. Trenutni prioritet su isključivo
                  novčane donacije.
                </p>
              </div>

              <div
                role="region"
                aria-label="Status dobrovoljnog davanja krvi"
                className="rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#171A54] p-5 sm:p-6 space-y-2.5"
              >
                <h3 className="text-base font-semibold text-[#171A54]">
                  Davanje krvi — privremeno odložiti
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Prikupljeno je skoro 2.300 jedinica krvi i zalihe su stabilne. Institut za
                  transfuziju krvi Srbije (Svetog Save 39, Beograd) apelovao je da se davanje krvi
                  privremeno odloži za narednu sedmicu.
                </p>
                <a
                  href="https://itks.rs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171A54] hover:underline underline-offset-4 py-1"
                >
                  <span>Raspored za naredne dane na itks.rs</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* 4. BESPLATNA PSIHOLOŠKA PODRŠKA (24/7) */}
          <section aria-labelledby="heading-psiholoska-podrska" className="space-y-4 sm:space-y-5">
            <h2
              id="heading-psiholoska-podrska"
              className="text-2xl sm:text-3xl font-heading font-semibold text-[#171A54] tracking-tight"
            >
              Besplatna psihološka podrška (24/7)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PSYCHOLOGICAL_LINES.map((line) => (
                <div
                  key={line.phone}
                  className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base font-semibold text-[#171A54]">{line.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{line.meta}</p>
                  </div>
                  <a
                    href={line.href}
                    aria-label={`Pozovi ${line.name} na broj ${line.phone}`}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#171A54] hover:bg-[#1F246E] text-white px-4 py-2.5 text-sm font-mono font-bold tracking-wider whitespace-nowrap shrink-0 min-h-[46px] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{line.phone}</span>
                  </a>
                </div>
              ))}

              <div className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#171A54]">
                    Psihološka podrška Filozofskog fakulteta u Beogradu
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">Besplatna onlajn podrška</p>
                </div>
                <div className="flex flex-col min-[420px]:flex-row flex-wrap items-start min-[420px]:items-center gap-x-4 gap-y-2 text-xs font-medium text-[#171A54]">
                  <a
                    href="mailto:psiholoskapodrskastudentima@gmail.com"
                    className="hover:underline break-all py-0.5"
                  >
                    psiholoskapodrskastudentima@gmail.com
                  </a>
                  <a
                    href="https://www.instagram.com/psiholoskapodrskastudentima/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline py-0.5"
                  >
                    <span>@psiholoskapodrskastudentima</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 5. TRANSPARENTNOST */}
          <footer className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
            <div className="space-y-1">
              <p>
                Informacije su prikupljene iz zvaničnih izvora.{" "}
                <span className="font-semibold text-slate-800">
                  Poslednje ažuriranje: 15. decembar 2026.
                </span>
              </p>
              <p className="text-slate-500">
                Fotografija: Rino Porrovecchio, Wikimedia Commons (CC BY-SA 2.0).
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171A54] hover:underline shrink-0 py-1 self-start sm:self-center"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Nazad na početnu</span>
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
          className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-xl bg-white p-5 sm:p-6 text-center space-y-4 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              aria-label="Zatvori uvećani prikaz IPS QR koda"
              className="absolute top-3 right-3 w-10 h-10 rounded-lg hover:bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="pt-1 pr-6 text-left sm:text-center sm:pr-0">
              <h3 id="qr-modal-title" className="text-base sm:text-lg font-semibold text-[#171A54]">
                Crveni krst Srbije — IPS QR
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 font-mono">205-32824-71</p>
            </div>

            <div className="mx-auto w-full max-w-[272px] aspect-square rounded-lg border border-slate-200 p-2 bg-white">
              <img
                src="/assets/crveni-krst-ips-qr.png"
                alt="Uvećani NBS IPS QR kod Crvenog krsta Srbije za račun 205-32824-71"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
