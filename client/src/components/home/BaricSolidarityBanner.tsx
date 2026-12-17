import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export function BaricSolidarityBanner() {
  const { isEnglish } = useLang();
  const [copied, setCopied] = useState(false);

  const href = isEnglish ? "/en/support-for-baric" : "/podrska-za-baric";

  const handleCopy = async () => {
    const value = "205-32824-71";
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      aria-labelledby="baric-solidarity-heading"
      className="bg-[#F5F7FA] border-y border-slate-200/90 py-12 sm:py-16 md:py-20 relative z-20 overflow-x-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Text & Direct Action */}
          <div className="lg:col-span-7 space-y-5 min-w-0">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-primary">
              {isEnglish ? "Barič · December 12, 2026" : "Barič · 12. decembar 2026."}
            </p>

            <h2
              id="baric-solidarity-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-[#171A54] tracking-tight leading-tight"
            >
              {isEnglish ? "Solidarity with Barič" : "Solidarnost sa Baričem"}
            </h2>

            <p className="text-slate-600 text-[15px] sm:text-[17px] leading-relaxed max-w-2xl">
              {isEnglish
                ? "We express our deepest condolences to the families of the victims and our sincere support to the injured and all residents of Barič. In one place, we have gathered verified channels for financial aid and free psychological support."
                : "Izražavamo duboko saučešće porodicama nastradalih i iskrenu podršku povređenima i svim meštanima Bariča. Na jednom mestu objedinili smo proverene kanale za novčanu pomoć i besplatnu psihološku podršku."}
            </p>

            {/* Mobile-First Responsive Key Details */}
            <div className="border-t border-slate-200 pt-4 space-y-3 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2.5 text-sm text-slate-600">
              <div className="flex items-center justify-between sm:justify-start gap-2.5">
                <div className="flex flex-wrap items-baseline gap-x-2 min-w-0">
                  <span className="text-slate-500 text-xs sm:text-sm">
                    {isEnglish ? "Red Cross:" : "Crveni krst:"}
                  </span>
                  <span className="font-mono font-bold text-[#171A54] tabular-nums whitespace-nowrap">
                    205-32824-71
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={
                    isEnglish
                      ? "Copy Red Cross of Serbia account number 205-32824-71"
                      : "Kopiraj broj računa Crvenog krsta Srbije 205-32824-71"
                  }
                  aria-live="polite"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 min-h-[36px] sm:min-h-[32px] text-xs font-semibold transition-all duration-300 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    copied
                      ? "bg-primary text-white border border-primary"
                      : "bg-white text-[#171A54] border border-[#171A54]/15 hover:border-primary/50 hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEnglish ? "Copied" : "Kopirano"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEnglish ? "Copy" : "Kopiraj"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="inline-flex items-center gap-1.5">
                  <span className="text-slate-500 text-xs sm:text-sm">SMS:</span>
                  <a
                    href="sms:2844"
                    className="font-mono font-bold text-[#171A54] hover:text-primary transition-colors tabular-nums py-1"
                  >
                    2844
                  </a>
                </div>

                <div className="inline-flex items-center gap-1.5">
                  <span className="text-slate-500 text-xs sm:text-sm">
                    {isEnglish ? "24/7 Support:" : "Psihološka pomoć:"}
                  </span>
                  <a
                    href="tel:0800309309"
                    className="font-mono font-bold text-[#171A54] hover:text-primary transition-colors tabular-nums py-1 whitespace-nowrap"
                  >
                    0800 309 309
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={href}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#171A54] hover:bg-primary text-white pl-7 pr-4 py-3 min-h-[50px] text-sm sm:text-[15px] font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>
                  {isEnglish ? "Find out how you can help" : "Saznajte kako možete pomoći"}
                </span>
                <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          {/* Real Orthodox Candlelight Photograph — Clean, Unobstructed */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#0e1035] aspect-[16/10] sm:aspect-[4/3] border border-slate-200 shadow-md">
              <img
                src="/assets/podrska-baric-editorial.webp"
                alt={
                  isEnglish
                    ? "Orthodox beeswax candles burning quietly in sand"
                    : "Pravoslavne voštane sveće u pesku kao znak pijeteta i solidarnosti"
                }
                width={1920}
                height={1440}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
