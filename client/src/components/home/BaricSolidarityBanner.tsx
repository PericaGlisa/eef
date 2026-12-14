import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Phone, QrCode, ShieldCheck } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

function QuickCopyButton({
  value,
  ariaLabel,
  copyText,
  copiedText,
}: {
  value: string;
  ariaLabel: string;
  copyText: string;
  copiedText: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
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
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] ${
        copied
          ? "bg-emerald-600 text-white border border-emerald-600"
          : "bg-white hover:bg-slate-100 text-[#171A54] border border-slate-300 shadow-xs"
      }`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copiedText}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#171A54]" aria-hidden="true" />
          <span>{copyText}</span>
        </>
      )}
    </button>
  );
}

export function BaricSolidarityBanner() {
  const { isEnglish } = useLang();

  const href = isEnglish ? "/en/support-for-baric" : "/podrska-za-baric";

  return (
    <section
      aria-labelledby="baric-solidarity-heading"
      className="relative py-12 md:py-16 lg:py-20 bg-[#F7F6F2] border-y border-slate-200/90 overflow-hidden z-20"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-white border border-slate-200/90 shadow-[0_24px_65px_-24px_rgba(14,16,53,0.16)]"
        >
          {/* Subtle refined institutional top rule */}
          <div
            className="h-1 w-full bg-gradient-to-r from-[#171A54] via-[#B8894A] to-[#171A54]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Editorial Content + Quick-Action Strip (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="h-px w-8 bg-[#9A6B2F]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8B5E26]">
                    {isEnglish
                      ? "Solidarity & Support · Barič, Dec 12, 2026"
                      : "Saosećanje i podrška · Barič, 12. decembar 2026."}
                  </span>
                </div>

                <h2
                  id="baric-solidarity-heading"
                  className="text-3xl sm:text-4xl lg:text-[42px] font-heading font-bold text-[#171A54] tracking-[-0.025em] leading-[1.08]"
                >
                  {isEnglish ? "Solidarity with Barič" : "Solidarnost sa Baričem"}
                </h2>

                <p className="text-slate-600 text-base sm:text-[17px] leading-[1.68] max-w-2xl">
                  {isEnglish
                    ? "We express our deepest condolences to the families of the victims and sincere support to the injured and all residents of Barič following the tragedy of December 12, 2026. In one place, we have gathered verified official channels for financial donations, corporate aid, and free 24/7 psychological support."
                    : "Izražavamo duboko saučešće porodicama nastradalih i iskrenu podršku povređenima i svim meštanima Bariča nakon tragedije od 12. decembra 2026. godine. Na jednom mestu objedinili smo proverene zvanične kanale za novčanu pomoć, doprinos privrede i besplatnu psihološku podršku."}
                </p>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                  <Link
                    href={href}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#171A54] hover:bg-[#1F246E] text-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold tracking-tight transition-all duration-200 shadow-[0_12px_28px_-10px_rgba(23,26,84,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A54] focus-visible:ring-offset-2"
                  >
                    <span>
                      {isEnglish ? "Find out how you can help" : "Saznajte kako možete pomoći"}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="inline-flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#8B5E26] shrink-0" aria-hidden="true" />
                    <span>
                      {isEnglish
                        ? "Verified official sources · Updated Dec 14, 2026"
                        : "Provereni zvanični izvori · Ažurirano 14. dec 2026."}
                    </span>
                  </div>
                </div>
              </div>

              {/* Instant-Action Verified Aid Strip */}
              <div className="rounded-2xl bg-[#F8F8FA] border border-slate-200/90 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
                {/* Red Cross Account + Copy */}
                <div className="sm:col-span-6 p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B5E26]">
                        {isEnglish ? "Red Cross of Serbia" : "Crveni krst Srbije"}
                      </span>
                      <Link
                        href={`${href}#ips-qr`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#171A54] hover:underline"
                      >
                        <QrCode className="w-3 h-3" aria-hidden="true" />
                        <span>IPS QR</span>
                      </Link>
                    </div>
                    <div className="text-base sm:text-lg font-mono font-bold text-[#171A54] tracking-wider tabular-nums mt-0.5">
                      205-32824-71
                    </div>
                  </div>
                  <QuickCopyButton
                    value="205-32824-71"
                    ariaLabel="Kopiraj račun Crvenog krsta Srbije 205-32824-71"
                    copyText={isEnglish ? "Copy" : "Kopiraj"}
                    copiedText={isEnglish ? "Copied!" : "Kopirano!"}
                  />
                </div>

                {/* SMS 2844 */}
                <div className="sm:col-span-2 p-4 flex sm:flex-col justify-between sm:justify-center items-center sm:items-start">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    SMS (SPC)
                  </div>
                  <div className="text-base sm:text-lg font-mono font-bold text-[#171A54] tracking-widest tabular-nums sm:mt-0.5">
                    2844
                  </div>
                </div>

                {/* 24/7 Psychological Support */}
                <div className="sm:col-span-4 p-4 flex items-center justify-between sm:flex-col sm:items-start sm:justify-center gap-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {isEnglish ? "24/7 Support" : "Psihološka pomoć 24/7"}
                  </div>
                  <a
                    href="tel:0800309309"
                    aria-label="Pozovi besplatnu 24/7 liniju psihološke podrške 0800 309 309"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-mono font-bold text-[#171A54] hover:text-[#8B5E26] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8B5E26] shrink-0" aria-hidden="true" />
                    <span>0800 309 309</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Framed Editorial Focal Visual — Clearly Visible, Unobstructed (5 cols) */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-[#E8E4DC] border-t lg:border-t-0 lg:border-l border-slate-200/80 overflow-hidden">
              <img
                src="/assets/podrska-baric-editorial.webp"
                alt={
                  isEnglish
                    ? "Serbian Orthodox beeswax candle in a brass sand dish beside two white roses symbolizing condolence and solidarity with Barič"
                    : "Pravoslavna voštana sveća u mesinganoj posudi sa peskom i dve bele ruže kao simbol saučešća, pijeteta i solidarnosti sa Baričem"
                }
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-[56%_48%]"
              />
              {/* Discreet top-left frosted badge in negative space so the candle & rose remain 100% unobstructed */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-md border border-white/80 px-3.5 py-1.5 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5E26]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#171A54]">
                  {isEnglish ? "In Memoriam · Barič" : "In Memoriam · Barič"}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
