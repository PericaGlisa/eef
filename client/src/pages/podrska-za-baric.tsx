import { useEffect, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Copy,
  CreditCard,
  Download,
  Droplets,
  ExternalLink,
  HeartHandshake,
  Info,
  Landmark,
  Mail,
  MapPin,
  Maximize2,
  MessageSquare,
  Phone,
  Printer,
  QrCode,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

async function copyTextToClipboard(value: string): Promise<boolean> {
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

interface CopyButtonProps {
  value: string;
  ariaLabel: string;
  label?: string;
  copiedLabel?: string;
  variant?: "navy" | "light" | "ghostLight" | "ivoryOnDark" | "subtleOnDark";
  size?: "md" | "sm";
  className?: string;
}

function CopyButton({
  value,
  ariaLabel,
  label = "Kopiraj broj računa",
  copiedLabel = "Kopirano!",
  variant = "navy",
  size = "md",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const sizeStyles =
    size === "sm"
      ? "px-3 py-1.5 text-xs rounded-lg min-h-[36px]"
      : "px-4 py-2.5 text-sm rounded-xl min-h-[44px]";

  const variantStyles = copied
    ? "bg-emerald-600 text-white border border-emerald-600 shadow-xs"
    : variant === "navy"
      ? "bg-[#171A54] text-white hover:bg-[#202570] border border-[#171A54] shadow-[0_8px_20px_-8px_rgba(23,26,84,0.45)]"
      : variant === "light"
        ? "bg-slate-100 text-[#171A54] hover:bg-slate-200/80 border border-slate-300/90"
        : variant === "ghostLight"
          ? "bg-white text-[#171A54] hover:bg-slate-100 border border-slate-200"
          : variant === "ivoryOnDark"
            ? "bg-[#FAF8F4] text-[#0E1035] hover:bg-white border border-white/20 shadow-sm"
            : "bg-white/10 text-white hover:bg-white/16 border border-white/18";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] focus-visible:ring-offset-2 ${sizeStyles} ${variantStyles} ${className}`}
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

const NAV_SECTIONS = [
  { id: "novcane-donacije", num: "01", label: "Novčane donacije — Građani" },
  { id: "pomoc-privrede", num: "02", label: "Pomoć privrede (B2B)" },
  { id: "servisne-informacije", num: "03", label: "Servisne informacije" },
  { id: "psiholoska-podrska", num: "04", label: "Psihološka podrška (24/7)" },
];

const PSYCHOLOGICAL_SUPPORT = [
  {
    name: "Klinika za psihijatrijske bolesti „Dr Laza Lazarević“",
    availability: "24/7 · Besplatno i anonimno",
    phoneDisplay: "0800 309 309",
    phoneHref: "tel:0800309309",
    badge: "Opcija 3 za adolescente",
    note: "Nacionalna SOS linija za besplatnu i anonimnu psihološku pomoć u kriznim situacijama. Za podršku adolescentima i mladima izaberite opciju 3.",
  },
  {
    name: "Nacionalna dečja linija (NADEL)",
    availability: "24/7 · Besplatno i poverljivo",
    phoneDisplay: "116 111",
    phoneHref: "tel:116111",
    badge: "Deca i mladi",
    note: "Stručna savetodavna i emocionalna podrška namenjena deci i mladima širom Srbije, dostupna svakog dana tokom 24 časa.",
  },
  {
    name: "Roditeljski telefon",
    availability: "Besplatna stručna podrška",
    phoneDisplay: "0800 007 000",
    phoneHref: "tel:0800007000",
    badge: "Roditelji i staratelji",
    note: "Savetovanje za roditelje i staratelje kako da razgovaraju sa decom i pomognu im da se izbore sa stresom i posledicama kriznih okolnosti.",
  },
];

const OFFICIAL_SOURCES = [
  { name: "Crveni krst Srbije", url: "https://www.redcross.org.rs/" },
  { name: "Ministarstvo finansija RS", url: "https://www.mfin.gov.rs/" },
  { name: "Privredna komora Srbije", url: "https://pks.rs/" },
  { name: "Srpska pravoslavna crkva", url: "https://spc.rs/" },
  { name: "Donacije.rs", url: "https://www.donacije.rs/projekat/solidarnost-za-baric/" },
  { name: "Institut za transfuziju krvi Srbije", url: "https://itks.rs/" },
];

const RED_CROSS_FULL_SLIP = [
  "Primalac: Crveni krst Srbije, Simina 19, Beograd",
  "Banka: NLB banka AD Beograd (NLB Komercijalna banka)",
  "Broj dinarskog računa: 205-32824-71",
  "Svrha uplate: Pomoć za Barič",
  "Šifra plaćanja: 289",
].join("\n");

const B2B_MEMO_TEXT = [
  "Solidarnost sa Baričem — zvanični kanali za pomoć (14. decembar 2026):",
  "",
  "• Privredna komora Srbije (pravna lica): 200-2278590101868-55 (Banka Poštanska štedionica) | Kontakt: 066 875 06 00, kriznistab@pks.rs",
  "• Uprava za trezor — Ministarstvo finansija (fizička i pravna lica): 840-593845-95 (RSD) / 840-19855-24 (devizni)",
  "• Crveni krst Srbije (građani + IPS QR kod): 205-32824-71 (NLB banka AD Beograd), svrha: Pomoć za Barič",
  "• Humanitarni SMS (SPC): 2844 (200 RSD) | Onlajn: https://www.donacije.rs/projekat/solidarnost-za-baric/",
  "• Besplatna 24/7 psihološka podrška: 0800 309 309",
  "",
  "Kompletan pregled i IPS QR kod: https://eef.rs/podrska-za-baric",
].join("\n");

export default function PodrskaZaBaric() {
  const [activeSection, setActiveSection] = useState("novcane-donacije");
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  // Scroll to hash anchor on entry or top of page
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

  // Scroll-spy for sticky navigation
  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -60% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Escape key handler & body scroll lock for QR Lightbox
  useEffect(() => {
    if (!qrModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQrModalOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [qrModalOpen]);

  const handleSharePage = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "https://eef.rs/podrska-za-baric";
    const shareData = {
      title: "Podrška za Barič — Zvanični kanali za pomoć | Eko Elektrofrigo",
      text: "Objedinjeni zvanični računi za donacije, IPS QR kod Crvenog krsta Srbije, servisne informacije i 24/7 psihološka podrška.",
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2400);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F6F3] font-sans text-slate-800 selection:bg-[#171A54]/15 selection:text-[#171A54]">
      <div className="print:hidden">
        <Navbar />
      </div>

      {/* ================================================================== */}
      {/* REFINED CORPORATE NAVY HEADER WITH VISIBLE EDITORIAL FOCAL VISUAL  */}
      {/* ================================================================== */}
      <header className="relative pt-32 pb-20 md:pt-44 md:pb-24 bg-[#0E1035] text-white overflow-hidden">
        {/* Subtle architectural depth without obscuring anything */}
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_80%_20%,rgba(230,207,168,0.12),transparent_58%)]"
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {/* Breadcrumb & Share/Print Utilities */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav
                aria-label="Navigacija"
                className="flex items-center gap-2 text-xs sm:text-sm text-slate-300"
              >
                <Link
                  href="/"
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  Početna
                </Link>
                <span aria-hidden="true" className="text-slate-500">
                  /
                </span>
                <span className="text-[#E6CFA8] font-medium">Podrška za Barič</span>
              </nav>

              <div className="flex items-center gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={handleSharePage}
                  aria-label="Podeli link ove stranice"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/16 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CFA8]"
                >
                  {shareCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                      <span className="text-emerald-200">Link kopiran!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-[#E6CFA8]" aria-hidden="true" />
                      <span>Podeli stranicu</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Odštampaj ili sačuvaj stranicu kao PDF"
                  className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/12 border border-white/12 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CFA8]"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                  <span>Štampaj / PDF</span>
                </button>
              </div>
            </div>

            {/* 12-Column Split: Editorial Intro (7 cols) + Clearly Visible Gallery Visual (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-3">
                  <span className="h-px w-8 bg-[#E6CFA8]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#E6CFA8]">
                    In Memoriam & Solidarnost · 12. decembar 2026.
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-[56px] font-heading font-semibold text-white tracking-[-0.03em] leading-[1.04]">
                  Podrška za Barič
                </h1>

                <div className="space-y-4 text-base sm:text-lg text-slate-200 leading-[1.68]">
                  <p>
                    Povodom teške tragedije koja se 12. decembra 2026. godine dogodila u fabrici
                    „Prva iskra – Namenska“ u Bariču, kolektiv kompanije{" "}
                    <span className="text-white font-semibold">Eko Elektrofrigo</span> izražava
                    najdublje saučešće porodicama nastradalih i upućuje iskrenu podršku povređenima
                    i svim stanovnicima Bariča.
                  </p>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Ova stranica namenjena je našim zaposlenima, poslovnim partnerima i posetiocima
                    sajta kako bi na jednom mestu imali pouzdan, ažuriran pregled zvaničnih i
                    proverenih kanala za novčanu pomoć, doprinos privrede i stručnu psihološku
                    podršku.
                  </p>
                </div>
              </div>

              {/* Clearly Visible, Un-Dimmed Editorial Visual Frame */}
              <div className="lg:col-span-5">
                <figure className="rounded-3xl overflow-hidden bg-[#ECEAE4] ring-1 ring-white/20 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)] aspect-[4/3]">
                  <img
                    src="/assets/podrska-baric-editorial.webp"
                    alt="Pravoslavna voštana sveća u mesinganoj posudi sa peskom i dve bele ruže kao simbol saučešća, pijeteta i solidarnosti sa Baričem"
                    width={1280}
                    height={960}
                    className="w-full h-full object-cover object-[56%_48%]"
                  />
                </figure>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* ELEVATED 4-TILE EXECUTIVE SUMMARY BAR (STRADDLING HERO TO LIGHT)   */}
      {/* ================================================================== */}
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl -mt-10 relative z-20 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <a
            href="#servisne-informacije"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#8B5E26]/50 p-4 sm:p-5 shadow-[0_14px_35px_-16px_rgba(14,16,53,0.18)] transition-all duration-200 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A5B13]">
                Prioritet pomoći
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-[#171A54] transition-colors"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-[#171A54]">Novčane donacije</div>
              <div className="text-xs text-slate-600 mt-0.5">
                Robna pomoć je privremeno obustavljena
              </div>
            </div>
          </a>

          <a
            href="#servisne-informacije"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-sky-500/45 p-4 sm:p-5 shadow-[0_14px_35px_-16px_rgba(14,16,53,0.18)] transition-all duration-200 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-800">
                Davanje krvi (ITKS)
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-sky-800 transition-colors"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-[#171A54]">
                Odložiti za narednu sedmicu
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Prikupljeno ~2.300 jedinica · Zalihe stabilne
              </div>
            </div>
          </a>

          <a
            href="#ips-qr"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#171A54]/45 p-4 sm:p-5 shadow-[0_14px_35px_-16px_rgba(14,16,53,0.18)] transition-all duration-200 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B5E26]">
                Brza uplata
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-[#171A54] transition-colors"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-[#171A54]">
                IPS QR kod & SMS 2844
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Crveni krst Srbije, Uprava za trezor, SPC
              </div>
            </div>
          </a>

          <a
            href="#psiholoska-podrska"
            className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#171A54]/45 p-4 sm:p-5 shadow-[0_14px_35px_-16px_rgba(14,16,53,0.18)] transition-all duration-200 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Psihološka podrška
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-[#171A54] transition-colors"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="text-sm sm:text-base font-mono font-bold text-[#171A54] tracking-wider">
                0800 309 309
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                24/7 besplatno i anonimno · Klik za poziv
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* ================================================================== */}
      {/* STICKY LIGHT GLASS SECTION NAVIGATION RAIL                         */}
      {/* ================================================================== */}
      <nav
        aria-label="Sekcije stranice"
        className="sticky top-0 z-30 bg-white/92 backdrop-blur-xl border-y border-slate-200/90 print:hidden"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-3">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] ${
                    isActive
                      ? "bg-[#171A54] text-white font-semibold shadow-sm"
                      : "bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 hover:text-[#171A54]"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] ${isActive ? "text-[#E6CFA8]" : "text-[#8B5E26]"}`}
                  >
                    {section.num}
                  </span>
                  <span>{section.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 space-y-16 md:space-y-20 max-w-6xl">
          {/* ============================================================== */}
          {/* 01. NOVČANE DONACIJE — GRAĐANI                                 */}
          {/* ============================================================== */}
          <section
            id="novcane-donacije"
            aria-labelledby="heading-donacije-gradjani"
            className="scroll-mt-24 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#8B5E26]">01</span>
                  <span className="h-px w-8 bg-[#8B5E26]/50" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B5E26]">
                    Zvanični kanali za uplatu
                  </span>
                </div>
                <h2
                  id="heading-donacije-gradjani"
                  className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#171A54] tracking-[-0.02em]"
                >
                  Novčane donacije — Građani
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base max-w-md md:text-right">
                Novčana pomoć trenutno predstavlja najefikasniji vid podrške za sanaciju štete i
                direktno zbrinjavanje pogođenih porodica.
              </p>
            </div>

            {/* FLAGSHIP CARD: Crveni krst Srbije — Light Architectural Payment Slip + 1080px IPS QR Pedestal */}
            <article
              id="ips-qr"
              className="scroll-mt-24 rounded-[28px] bg-white border border-slate-200/90 shadow-[0_24px_60px_-28px_rgba(14,16,53,0.14)] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Column: Structured Bank Slip (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-7 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#171A54]/[0.07] border border-[#171A54]/12 flex items-center justify-center text-[#171A54] shrink-0">
                          <HeartHandshake className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8B5E26]">
                            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Dinarski namenski račun · Verifikovano</span>
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#171A54] mt-0.5">
                            Crveni krst Srbije
                          </h3>
                        </div>
                      </div>

                      <a
                        href="https://www.redcross.org.rs/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#171A54] transition-colors"
                      >
                        <span>redcross.org.rs</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#8B5E26]" aria-hidden="true" />
                      </a>
                    </div>

                    {/* Crisp Light Bank Transfer Slip */}
                    <div className="rounded-2xl bg-[#F8F9FB] border border-slate-200/90 divide-y divide-slate-200/90 overflow-hidden">
                      {/* Account Number Hero Row */}
                      <div className="p-5 sm:p-6 bg-white">
                        <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
                          Broj dinarskog računa primaoca
                        </div>
                        <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <span className="text-2xl sm:text-3xl font-mono font-bold tracking-[0.06em] text-[#171A54] tabular-nums">
                            205-32824-71
                          </span>
                          <CopyButton
                            value="205-32824-71"
                            ariaLabel="Kopiraj broj dinarskog računa Crvenog krsta Srbije 205-32824-71"
                            variant="navy"
                          />
                        </div>
                      </div>

                      {/* Primalac & Banka */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90">
                        <div className="p-4 sm:p-5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Primalac
                          </div>
                          <div className="text-sm sm:text-base font-bold text-[#171A54] mt-1">
                            Crveni krst Srbije
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">Simina 19, Beograd</div>
                        </div>
                        <div className="p-4 sm:p-5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Banka primaoca
                          </div>
                          <div className="text-sm sm:text-base font-bold text-[#171A54] mt-1">
                            NLB banka AD Beograd
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">NLB Komercijalna banka</div>
                        </div>
                      </div>

                      {/* Svrha uplate & Šifra plaćanja */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90">
                        <div className="sm:col-span-8 p-4 sm:p-5 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                              Svrha uplate
                            </div>
                            <div className="text-sm sm:text-base font-bold text-[#171A54] mt-1">
                              Pomoć za Barič
                            </div>
                          </div>
                          <CopyButton
                            value="Pomoć za Barič"
                            ariaLabel="Kopiraj svrhu uplate Pomoć za Barič"
                            label="Kopiraj"
                            variant="ghostLight"
                            size="sm"
                          />
                        </div>
                        <div className="sm:col-span-4 p-4 sm:p-5">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Šifra plaćanja
                          </div>
                          <div className="text-sm sm:text-base font-mono font-bold text-[#171A54] mt-1">
                            289
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Secondary utility: Copy Complete Slip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <CopyButton
                      value={RED_CROSS_FULL_SLIP}
                      ariaLabel="Kopiraj kompletne podatke za nalog za uplatu Crvenom krstu Srbije"
                      label="Kopiraj sve podatke za uplatu"
                      copiedLabel="Podaci za uplatu kopirani!"
                      variant="light"
                      size="sm"
                    />
                    <span className="text-xs text-slate-500">
                      Za uplate iz inostranstva: svrha{" "}
                      <span className="font-mono font-semibold text-slate-700">
                        POMOC STANOVNISTVU BARIC
                      </span>
                    </span>
                  </div>
                </div>

                {/* Right Column: Precision IPS QR Studio (5 cols) */}
                <div className="lg:col-span-5 bg-[#FAF9F6] border-t lg:border-t-0 lg:border-l border-slate-200/90 p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center text-center space-y-5">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#8B5E26]">
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zvanični NBS IPS QR kod</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-xs leading-relaxed">
                      Skenirajte putem opcije „IPS skeniraj“ u m-banking aplikaciji i po želji
                      izmenite iznos donacije.
                    </p>
                  </div>

                  {/* Razor-Sharp 1080x1080 IPS QR Frame */}
                  <div className="w-56 h-56 sm:w-60 sm:h-60 rounded-2xl bg-white p-3 shadow-[0_18px_45px_-18px_rgba(14,16,53,0.22)] border border-slate-200 flex items-center justify-center">
                    <img
                      src="/assets/crveni-krst-ips-qr.png"
                      alt="Zvanični NBS IPS QR kod Crvenog krsta Srbije za dinarski račun 205-32824-71 — Pomoć za Barič"
                      width={240}
                      height={240}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* QR Actions */}
                  <div className="w-full max-w-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 print:hidden">
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      aria-label="Uvećaj IPS QR kod preko celog ekrana radi lakšeg skeniranja"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#171A54] hover:bg-[#202570] text-white px-4 py-2.5 text-sm font-semibold transition-colors min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
                    >
                      <Maximize2 className="w-4 h-4 text-[#E6CFA8]" aria-hidden="true" />
                      <span>Uvećaj QR kod</span>
                    </button>

                    <a
                      href="/assets/crveni-krst-ips-qr.png"
                      download="crveni-krst-ips-qr.png"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#171A54] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
                    >
                      <Download className="w-4 h-4 text-[#8B5E26]" aria-hidden="true" />
                      <span>Sačuvaj sliku QR koda (HD)</span>
                    </a>
                  </div>

                  {/* Mobile Usage Tip */}
                  <div className="w-full max-w-xs rounded-xl bg-white border border-slate-200/90 p-3.5 text-left flex items-start gap-2.5">
                    <Smartphone
                      className="w-4 h-4 text-[#8B5E26] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Na telefonu? Sačuvajte sliku QR koda i učitajte je u m-banking aplikaciji, ili
                      kopirajte broj računa.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* 3-COLUMN CITIZEN CHANNELS GRID: Uprava za trezor, SPC SMS 2844, Donacije.rs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card A: Uprava za trezor NBS — Vlada Srbije */}
              <article className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#171A54]/30 shadow-[0_14px_35px_-20px_rgba(14,16,53,0.12)] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#171A54]/[0.07] border border-[#171A54]/10 flex items-center justify-center text-[#171A54] shrink-0">
                      <Landmark className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B5E26]">
                        Vlada Srbije · Uprava za trezor
                      </span>
                      <h3 className="text-lg font-bold text-[#171A54] mt-0.5">
                        Ministarstvo finansija
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Zvanični namenski računi otvoreni kod Uprave za trezor za uplate fizičkih i
                    pravnih lica iz zemlje i inostranstva.
                  </p>

                  <div className="space-y-3 rounded-2xl bg-[#F8F9FB] border border-slate-200/90 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Dinarski račun (RSD)
                        </div>
                        <div className="text-base sm:text-lg font-mono font-bold text-[#171A54] tracking-wider tabular-nums mt-0.5">
                          840-593845-95
                        </div>
                      </div>
                      <CopyButton
                        value="840-593845-95"
                        ariaLabel="Kopiraj dinarski namenski račun Uprave za trezor 840-593845-95"
                        label="Kopiraj"
                        variant="ghostLight"
                        size="sm"
                      />
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Devizni račun (inostranstvo)
                        </div>
                        <div className="text-base font-mono font-bold text-slate-800 tracking-wider tabular-nums mt-0.5">
                          840-19855-24
                        </div>
                      </div>
                      <CopyButton
                        value="840-19855-24"
                        ariaLabel="Kopiraj devizni namenski račun Uprave za trezor 840-19855-24"
                        label="Kopiraj"
                        variant="ghostLight"
                        size="sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <CopyButton
                    value="840-593845-95"
                    ariaLabel="Kopiraj dinarski račun Uprave za trezor 840-593845-95"
                    label="Kopiraj dinarski račun"
                    variant="light"
                    className="w-full"
                  />
                  <a
                    href="https://www.mfin.gov.rs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#171A54] underline underline-offset-4 transition-colors"
                  >
                    <span>Devizne instrukcije (IBAN/SWIFT): mfin.gov.rs</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Card B: Humanitarni SMS (SPC) */}
              <article className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#171A54]/30 shadow-[0_14px_35px_-20px_rgba(14,16,53,0.12)] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#171A54]/[0.07] border border-[#171A54]/10 flex items-center justify-center text-[#171A54] shrink-0">
                      <MessageSquare className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B5E26]">
                        Srpska pravoslavna crkva
                      </span>
                      <h3 className="text-lg font-bold text-[#171A54] mt-0.5">
                        Humanitarni SMS broj
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F8F9FB] border border-slate-200/90 p-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Pošaljite SMS na
                      </div>
                      <div className="text-3xl font-mono font-bold text-[#171A54] tracking-[0.12em] tabular-nums mt-0.5">
                        2844
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#171A54] text-xs font-semibold text-white">
                        200 RSD
                      </span>
                      <div className="text-[11px] text-slate-500">Sve mreže u RS</div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Slanjem poruke na <strong className="text-[#171A54]">2844</strong> podržavate
                    akciju Verskog dobrotvornog starateljstva SPC za porodice u Bariču.
                  </p>

                  <div className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 p-4 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                    <p className="font-bold text-[#171A54]">
                      Devizne i dinarske uplate — Arhiepiskopija beogradsko-karlovačka
                    </p>
                    <p>
                      SWIFT/BIC:{" "}
                      <span className="font-mono font-bold text-[#171A54]">RZBSRSBG</span>{" "}
                      (Raiffeisen banka a.d. Beograd)
                    </p>
                    <p>
                      Dinarski račun:{" "}
                      <span className="font-mono font-semibold text-slate-800">205-58219-31</span>{" "}
                      (poziv na broj: <span className="font-mono text-slate-800">230102</span>)
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href="sms:2844"
                      aria-label="Otvori SMS aplikaciju za slanje poruke na humanitarni broj 2844"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#171A54] text-white hover:bg-[#202570] px-3 py-2.5 text-xs sm:text-sm font-semibold transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Pošalji SMS</span>
                    </a>
                    <CopyButton
                      value="RZBSRSBG"
                      ariaLabel="Kopiraj SWIFT/BIC kod Arhiepiskopije beogradsko-karlovačke RZBSRSBG"
                      label="Kopiraj SWIFT"
                      variant="light"
                      className="text-xs sm:text-sm px-3"
                    />
                  </div>
                  <a
                    href="https://spc.rs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#171A54] underline underline-offset-4 transition-colors"
                  >
                    <span>Zvanično saopštenje: spc.rs</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Card C: Donacije.rs — Onlajn karticom */}
              <article className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#171A54]/30 shadow-[0_14px_35px_-20px_rgba(14,16,53,0.12)] p-6 sm:p-7 flex flex-col justify-between gap-6 md:col-span-2 lg:col-span-1 transition-colors duration-200">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#171A54]/[0.07] border border-[#171A54]/10 flex items-center justify-center text-[#171A54] shrink-0">
                      <CreditCard className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B5E26]">
                        Onlajn donacija karticom
                      </span>
                      <h3 className="text-lg font-bold text-[#171A54] mt-0.5">
                        Kampanja „Solidarnost za Barič“
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Jednostavna i bezbedna onlajn donacija platnom karticom iz zemlje i inostranstva
                    putem proverene neprofitne platforme{" "}
                    <strong className="text-[#171A54]">Donacije.rs</strong>.
                  </p>

                  <div className="rounded-2xl bg-[#F8F9FB] border border-slate-200/90 p-4 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Platforma</span>
                      <span className="font-semibold text-[#171A54]">
                        Donacije.rs (Catalyst Balkans)
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Način uplate</span>
                      <span className="font-semibold text-[#171A54]">
                        Kartice · Zemlja i inostranstvo
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://www.donacije.rs/projekat/solidarnost-za-baric/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171A54] text-white hover:bg-[#202570] px-5 py-3 text-sm font-semibold transition-colors min-h-[44px] shadow-[0_10px_24px_-10px_rgba(23,26,84,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] focus-visible:ring-offset-2"
                  >
                    <span>Donirajte karticom na Donacije.rs</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="text-xs text-slate-500">
                    Eksterni link vodi direktno na zvaničnu stranicu kampanje.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 02. POMOĆ PRIVREDE I KOMPANIJA (EXECUTIVE NAVY B2B ANCHOR)     */}
          {/* ============================================================== */}
          <section
            id="pomoc-privrede"
            aria-labelledby="heading-pomoc-privrede"
            className="scroll-mt-24"
          >
            <div className="rounded-[28px] bg-[#10143A] text-white border border-[#171A54] shadow-[0_28px_70px_-28px_rgba(14,16,53,0.45)] p-6 sm:p-9 lg:p-12 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#171A54] via-[#E6CFA8] to-[#171A54]"
                aria-hidden="true"
              />

              <div className="space-y-8 relative z-10">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/12">
                  <div className="space-y-3 max-w-2xl">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#E6CFA8]">02</span>
                      <span className="h-px w-8 bg-[#E6CFA8]/60" aria-hidden="true" />
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6CFA8]">
                        <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Za pravna lica i B2B partnere eef.rs</span>
                      </span>
                    </div>

                    <h2
                      id="heading-pomoc-privrede"
                      className="text-2xl sm:text-3xl md:text-4xl font-heading font-semibold text-white tracking-[-0.02em]"
                    >
                      Pomoć privrede i kompanija
                    </h2>

                    <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                      Pozivamo poslovne partnere, dobavljače i kolege iz industrije koji su u
                      mogućnosti da se uključe u korporativnu podršku putem zvaničnog namenskog
                      računa Privredne komore Srbije ili računa Uprave za trezor.
                    </p>
                  </div>

                  {/* B2B Utility: Copy Internal Memo */}
                  <div className="shrink-0 print:hidden">
                    <CopyButton
                      value={B2B_MEMO_TEXT}
                      ariaLabel="Kopiraj kratko obaveštenje sa svim zvaničnim računima za slanje kolegama i partnerima"
                      label="Kopiraj obaveštenje za kolege"
                      copiedLabel="Obaveštenje kopirano!"
                      variant="subtleOnDark"
                    />
                  </div>
                </div>

                {/* Two B2B Corporate Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Primary B2B: PKS */}
                  <div className="lg:col-span-7 rounded-2xl bg-white/[0.06] border border-white/12 p-6 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6CFA8]">
                            Koordinacija privrede
                          </span>
                          <h3 className="text-xl font-semibold text-white mt-0.5">
                            Privredna komora Srbije (PKS)
                          </h3>
                          <p className="text-sm text-slate-300 mt-0.5">Banka Poštanska štedionica</p>
                        </div>
                        <a
                          href="https://pks.rs/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/16 border border-white/15 px-3 py-1 text-xs font-medium text-white transition-colors"
                        >
                          <span>pks.rs</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#E6CFA8]" aria-hidden="true" />
                        </a>
                      </div>

                      <div className="rounded-xl bg-[#0A0D29]/80 border border-white/12 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-[11px] uppercase tracking-wider text-slate-300">
                            Namenski račun za donacije privrede
                          </div>
                          <div className="text-xl sm:text-2xl font-mono font-bold text-white tracking-wider tabular-nums mt-1 break-all sm:break-normal">
                            200-2278590101868-55
                          </div>
                        </div>
                        <CopyButton
                          value="200-2278590101868-55"
                          ariaLabel="Kopiraj namenski račun Privredne komore Srbije 200-2278590101868-55"
                          variant="ivoryOnDark"
                          className="shrink-0"
                        />
                      </div>
                    </div>

                    {/* PKS Crisis Desk Contact Chips */}
                    <div className="pt-4 border-t border-white/10 space-y-2.5">
                      <p className="text-xs text-slate-300">
                        Kontakt centar PKS za korporativne ponude pomoći (smeštaj, mehanizacija,
                        građevinski materijal i logistika):
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href="tel:+381668750600"
                          className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 px-3.5 py-2 text-xs sm:text-sm font-medium text-white transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#E6CFA8]" aria-hidden="true" />
                          <span className="font-mono">066 875 06 00</span>
                        </a>
                        <a
                          href="mailto:kriznistab@pks.rs"
                          className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 px-3.5 py-2 text-xs sm:text-sm font-medium text-white transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#E6CFA8]" aria-hidden="true" />
                          <span>kriznistab@pks.rs</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Secondary B2B: Uprava za trezor for Legal Entities */}
                  <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                          Direktna uplata pravnih lica
                        </span>
                        <h3 className="text-lg font-semibold text-white mt-0.5">
                          Uprava za trezor (Ministarstvo finansija)
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                          Domaće i strane kompanije mogu izvršiti direktnu uplatu i na zvanične
                          namenske račune Vlade Republike Srbije.
                        </p>
                      </div>

                      <div className="space-y-3 rounded-xl bg-[#0A0D29]/70 border border-white/10 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-[11px] text-slate-300 uppercase tracking-wider">
                              Dinarski račun
                            </div>
                            <div className="text-base font-mono font-bold text-white tracking-wider tabular-nums mt-0.5">
                              840-593845-95
                            </div>
                          </div>
                          <CopyButton
                            value="840-593845-95"
                            ariaLabel="Kopiraj dinarski račun Uprave za trezor za pravna lica 840-593845-95"
                            label="Kopiraj"
                            variant="subtleOnDark"
                            size="sm"
                          />
                        </div>
                        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-[11px] text-slate-300 uppercase tracking-wider">
                              Devizni račun
                            </div>
                            <div className="text-base font-mono font-semibold text-slate-100 tracking-wider tabular-nums mt-0.5">
                              840-19855-24
                            </div>
                          </div>
                          <CopyButton
                            value="840-19855-24"
                            ariaLabel="Kopiraj devizni račun Uprave za trezor za pravna lica 840-19855-24"
                            label="Kopiraj"
                            variant="subtleOnDark"
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>

                    <a
                      href="https://www.mfin.gov.rs/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6CFA8] hover:text-white underline underline-offset-4 transition-colors"
                    >
                      <span>Uputstvo za devizna plaćanja na mfin.gov.rs</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 03. VAŽNE SERVISNE INFORMACIJE (HIGH-LEGIBILITY LIGHT CARDS)   */}
          {/* ============================================================== */}
          <section
            id="servisne-informacije"
            aria-labelledby="heading-servisne-informacije"
            className="scroll-mt-24 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#8B5E26]">03</span>
                  <span className="h-px w-8 bg-[#8B5E26]/50" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B5E26]">
                    Aktuelno stanje na terenu · 14. decembar 2026.
                  </span>
                </div>
                <h2
                  id="heading-servisne-informacije"
                  className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#171A54] tracking-[-0.02em]"
                >
                  Važne servisne informacije
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Alert Card 1: Robna pomoć */}
              <div
                role="region"
                aria-label="Obaveštenje o robnoj pomoći"
                className="rounded-3xl bg-[#FFFBF2] border border-amber-300/80 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-900 shrink-0">
                      <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 border border-amber-300/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-950">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-700" aria-hidden="true" />
                      <span>Prijem obustavljen</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#171A54]">Robna i materijalna pomoć</h3>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Crveni krst Srbije je{" "}
                    <strong className="text-slate-950">
                      privremeno obustavio prijem robne i materijalne pomoći
                    </strong>{" "}
                    (hrane, vode, garderobe i higijenskih sredstava) jer su skladišni kapaciteti na
                    terenu u potpunosti popunjeni i u toku je sortiranje pristiglih donacija.
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-100/70 border border-amber-300/70 p-4 text-sm text-amber-950 font-semibold leading-relaxed">
                  Trenutni prioritet za građane i kompanije predstavljaju isključivo novčane
                  donacije putem zvaničnih računa.
                </div>
              </div>

              {/* Alert Card 2: Davanje krvi */}
              <div
                role="region"
                aria-label="Aktuelni status dobrovoljnog davanja krvi"
                className="rounded-3xl bg-[#F4F9FE] border border-sky-200 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-900 shrink-0">
                      <Droplets className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 border border-sky-300/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-950">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-700" aria-hidden="true" />
                      <span>Odložiti za narednu sedmicu</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#171A54]">
                    Dobrovoljno davanje krvi — Institut za transfuziju krvi Srbije
                  </h3>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Zahvaljujući izuzetnom odzivu građana, tokom vikenda je prikupljeno skoro{" "}
                    <strong className="text-slate-950">2.300 jedinica krvi</strong> (958 u subotu i
                    1.318 u nedelju), čime su zalihe svih krvnih grupa stabilizovane. Institut je
                    apelovao na građane da{" "}
                    <strong className="text-slate-950">
                      privremeno odlože davanje krvi za narednu sedmicu
                    </strong>{" "}
                    radi ravnomernog obnavljanja rezervi.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-sky-200/90 p-4 space-y-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                      <span>Svetog Save 39, Beograd</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                      <span>Pon–Pet 07–19h · Sub 08–15h</span>
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href="https://itks.rs/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-sky-900 hover:text-[#171A54] underline underline-offset-4 transition-colors"
                    >
                      <span>Raspored akcija za naredne dane (itks.rs)</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                    <a
                      href="tel:+381113812700"
                      className="text-xs font-mono font-semibold text-slate-700 hover:text-[#171A54] transition-colors"
                    >
                      +381 11 381 2700
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 04. BESPLATNA PSIHOLOŠKA PODRŠKA (24/7)                        */}
          {/* ============================================================== */}
          <section
            id="psiholoska-podrska"
            aria-labelledby="heading-psiholoska-podrska"
            className="scroll-mt-24 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#8B5E26]">04</span>
                  <span className="h-px w-8 bg-[#8B5E26]/50" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B5E26]">
                    Stručna pomoć i razgovor
                  </span>
                </div>
                <h2
                  id="heading-psiholoska-podrska"
                  className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#171A54] tracking-[-0.02em]"
                >
                  Besplatna psihološka podrška (24/7)
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base max-w-md md:text-right">
                Ukoliko ste vi, vaši bližnji ili kolege uznemireni, dostupne su besplatne i
                poverljive linije podrške. Na telefonu dodirnite broj za direktan poziv.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PSYCHOLOGICAL_SUPPORT.map((line) => (
                <article
                  key={line.phoneDisplay}
                  className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#171A54]/30 shadow-[0_14px_35px_-20px_rgba(14,16,53,0.12)] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block text-[11px] font-bold text-[#8B5E26] bg-[#FAF6EE] border border-[#E6CFA8] rounded-full px-3 py-1">
                        {line.availability}
                      </span>
                      <span className="inline-block text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 rounded-full px-3 py-1">
                        {line.badge}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#171A54] leading-snug">
                      {line.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{line.note}</p>
                  </div>

                  <div>
                    <a
                      href={line.phoneHref}
                      aria-label={`Pozovi ${line.name} na broj ${line.phoneDisplay}`}
                      className="inline-flex items-center justify-center gap-3 w-full sm:w-auto rounded-xl bg-[#171A54] text-white hover:bg-[#202570] px-6 py-3.5 text-base font-mono font-bold tracking-wider transition-colors min-h-[52px] shadow-[0_10px_24px_-10px_rgba(23,26,84,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] focus-visible:ring-offset-2"
                    >
                      <Phone className="w-4 h-4 text-[#E6CFA8] shrink-0" aria-hidden="true" />
                      <span>{line.phoneDisplay}</span>
                    </a>
                  </div>
                </article>
              ))}

              {/* Filozofski fakultet u Beogradu — Onlajn podrška */}
              <article className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#171A54]/30 shadow-[0_14px_35px_-20px_rgba(14,16,53,0.12)] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block text-[11px] font-bold text-[#8B5E26] bg-[#FAF6EE] border border-[#E6CFA8] rounded-full px-3 py-1">
                      Besplatna onlajn podrška
                    </span>
                    <span className="inline-block text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 rounded-full px-3 py-1">
                      Savetovalište
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#171A54] leading-snug">
                    Psihološka podrška Filozofskog fakulteta u Beogradu
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Besplatno onlajn psihološko savetovanje i podrška u kriznim situacijama putem
                    elektronske pošte i zvaničnog profila savetovališta.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href="mailto:psiholoskapodrskastudentima@gmail.com"
                    className="inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-300/90 px-4 py-3 text-xs sm:text-sm font-semibold text-[#171A54] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#8B5E26]" aria-hidden="true" />
                    <span className="break-all">psiholoskapodrskastudentima@gmail.com</span>
                  </a>
                  <a
                    href="https://www.instagram.com/psiholoskapodrskastudentima/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#171A54] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
                  >
                    <span>Instagram: @psiholoskapodrskastudentima</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#8B5E26]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 05. TRANSPARENTNOST & ZVANIČNI IZVORI                          */}
          {/* ============================================================== */}
          <section
            aria-label="Zvanični izvori i napomena o ažuriranju"
            className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-6 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="flex items-start gap-3 max-w-2xl">
                <Info className="w-5 h-5 text-[#8B5E26] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Informacije su prikupljene i proverene iz zvaničnih izvora institucija i
                    organizacija.{" "}
                    <span className="text-[#171A54] font-bold">
                      Poslednje ažuriranje: 14. decembar 2026.
                    </span>
                  </p>
                  <p className="text-slate-500 text-xs">
                    Eko Elektrofrigo ne prikuplja novčana sredstva u svoje ime — sve uplate se vrše
                    isključivo direktno na zvanične račune nadležnih institucija i humanitarnih
                    organizacija.
                  </p>
                </div>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#171A54] transition-colors shrink-0 self-start print:hidden"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Nazad na početnu</span>
              </Link>
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-wrap gap-2">
              {OFFICIAL_SOURCES.map((source) => (
                <a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F9FB] hover:bg-slate-100 border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:text-[#171A54] transition-colors"
                >
                  <span>{source.name}</span>
                  <ExternalLink className="w-3 h-3 text-[#8B5E26]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>

      {/* HIGH-CONTRAST FULL-SCREEN IPS QR CODE LIGHTBOX MODAL */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            onClick={() => setQrModalOpen(false)}
            className="fixed inset-0 z-[100] bg-[#0E1035]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl text-center space-y-5 relative"
            >
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                aria-label="Zatvori uvećani prikaz IPS QR koda"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-[#171A54] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="space-y-1 pt-2">
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B5E26]">
                  Crveni krst Srbije · NBS IPS
                </div>
                <h3 id="qr-modal-title" className="text-xl font-bold text-[#171A54]">
                  Skenirajte IPS QR kod
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Račun <span className="font-mono font-bold text-[#171A54]">205-32824-71</span> ·
                  Iznos donacije možete izmeniti u aplikaciji
                </p>
              </div>

              <div className="mx-auto w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-white p-3 border border-slate-200 shadow-inner flex items-center justify-center">
                <img
                  src="/assets/crveni-krst-ips-qr.png"
                  alt="Uvećani zvanični NBS IPS QR kod Crvenog krsta Srbije za račun 205-32824-71"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <CopyButton
                  value="205-32824-71"
                  ariaLabel="Kopiraj broj računa Crvenog krsta Srbije 205-32824-71"
                  variant="navy"
                  className="flex-1"
                />
                <a
                  href="/assets/crveni-krst-ips-qr.png"
                  download="crveni-krst-ips-qr.png"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#171A54] transition-colors min-h-[44px]"
                >
                  <Download className="w-4 h-4 text-[#8B5E26]" aria-hidden="true" />
                  <span>Sačuvaj PNG</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
