import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { ArrowRight, Cpu, Wind, Settings, Zap } from "lucide-react";
import { LogoSnowflake } from "@/components/ui/LogoSnowflake";
import { useTranslation } from "@/lib/i18n";
import { getCounterpartPath } from "@/lib/route-map";
import { useLang } from "@/contexts/LanguageContext";

const FloatingIcon = ({ icon: Icon, initialX, initialY, delay, isBrandSnowflake }: any) => (
  <motion.div
    initial={{ opacity: 0, x: initialX, y: initialY }}
    animate={{ 
        opacity: [0.05, 0.15, 0.05], 
        y: [initialY, initialY - 30, initialY],
        rotate: [0, 10, -10, 0]
    }}
    transition={{ 
        duration: 8, 
        repeat: Infinity, 
        delay: delay,
        ease: "easeInOut"
    }}
    className="absolute text-primary/20 pointer-events-none z-10"
  >
    {isBrandSnowflake ? (
      <Icon className="w-16 h-16" aria-hidden="true" />
    ) : (
      <Icon size={64} strokeWidth={1} />
    )}
  </motion.div>
);

const heroSlides = [
  "/assets/hero-slide-1.webp",
  "/assets/hero-slide-2.webp",
  "/assets/hero-slide-3.webp",
  "/assets/hero-slide-4.webp",
  "/assets/hero-slide-5.webp"
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [firstSlideReady, setFirstSlideReady] = useState(false);
  const [enableBackgroundMotion, setEnableBackgroundMotion] = useState(false);
  const reduceMotion = useReducedMotion();
  const { t } = useTranslation();
  const { lang } = useLang();
  const isEnglish = lang === "en";
  const l = (srHref: string) => isEnglish ? getCounterpartPath(srHref, "en") : srHref;

  // Check for mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const shouldAnimateBackground = !isMobile && !reduceMotion;

  useEffect(() => {
    const img = new Image();
    img.src = heroSlides[0];
    img.onload = () => setFirstSlideReady(true);
  }, []);

  useEffect(() => {
    if (!shouldAnimateBackground || !firstSlideReady) {
      setCurrentSlide(0);
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [shouldAnimateBackground, firstSlideReady]);

  useEffect(() => {
    if (!shouldAnimateBackground) return;
    const nextIndex = (currentSlide + 1) % heroSlides.length;
    const img = new Image();
    img.src = heroSlides[nextIndex];
  }, [currentSlide, shouldAnimateBackground]);

  useEffect(() => {
    if (!firstSlideReady) return;
    const rafId = window.requestAnimationFrame(() => setEnableBackgroundMotion(true));
    return () => window.cancelAnimationFrame(rafId);
  }, [firstSlideReady]);

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={ref} className="relative min-h-[100svh] lg:min-h-[100dvh] w-full overflow-hidden bg-background">
      {/* Background Image Layer with Overlay */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <motion.img 
          src={heroSlides[currentSlide]}
          alt={currentSlide === 0 ? "Industrijska rashladna tehnika" : `Slide ${currentSlide + 1}`}
          initial={false}
          animate={
            enableBackgroundMotion && shouldAnimateBackground
              ? {
                  opacity: 1,
                  scale: 1.12,
                  x: ["0%", "-1.5%", "0%", "1.5%", "0%"],
                  y: ["0%", "-1.5%", "0%", "1.5%", "0%"],
                }
              : { opacity: 1, scale: 1.02, x: "0%", y: "0%" }
          }
          transition={
            enableBackgroundMotion && shouldAnimateBackground
              ? {
                  scale: { duration: 22, ease: "linear" },
                  x: { duration: 22, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
                  y: { duration: 22, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
                }
              : { opacity: { duration: 0 } }
          }
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          loading={currentSlide === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={currentSlide === 0 ? "high" : "low"}
          width={1920}
          height={1080}
          onLoad={() => {
            if (currentSlide === 0) setFirstSlideReady(true);
          }}
        />
        
         {/* Lightened overlays for reliability/clarity */}
        <div className="absolute inset-0 bg-[#0e1035]/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1035] via-[#0e1035]/40 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(86,170,74,0.03),transparent_70%)]" /> {/* Subtle brand green tint */}
         
         {/* Technical Grid Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_80%)]" />
         
         {/* Noise Texture */}
         <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-20 mix-blend-overlay" />
      </motion.div>

      {/* Floating Technical Icons - Hidden on mobile for better performance */}
      {!reduceMotion && (
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingIcon icon={LogoSnowflake} initialX="10%" initialY="20%" delay={0} isBrandSnowflake />
          <FloatingIcon icon={Cpu} initialX="85%" initialY="15%" delay={2} />
          <FloatingIcon icon={Wind} initialX="75%" initialY="65%" delay={1} />
          <FloatingIcon icon={Settings} initialX="15%" initialY="70%" delay={3} />
          <FloatingIcon icon={Zap} initialX="50%" initialY="85%" delay={1.5} />
      </div>
      )}

      {/* Content Layer */}
      <div className="relative z-30 container mx-auto px-4 sm:px-6 h-full flex flex-col justify-center pt-28 pb-16 sm:pt-30 sm:pb-20 md:pt-24 md:pb-8 lg:pt-30 lg:pb-0">
        <div className="max-w-5xl lg:max-w-6xl space-y-5 sm:space-y-7 lg:space-y-8">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full shimmer-badge text-primary font-mono text-xs uppercase tracking-widest mb-6 cursor-default group"
          >
            <span className="w-2 h-2 rounded-full bg-primary emerald-pulse-gem"></span>
            <span className="tracking-[0.2em] font-bold text-emerald-400/90">{t("hero.badge")}</span>
          </motion.div>

          <div className="space-y-4 relative">
            <div className="absolute -inset-20 bg-primary/20 blur-[120px] rounded-full opacity-40 pointer-events-none" />
            
            {/* Split Headline for Modern Look */}
            <motion.h1 
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-5xl sm:text-6xl md:text-[clamp(4.2rem,7.3vw,6.6rem)] lg:text-8xl font-bold text-white leading-[0.88] font-heading tracking-tight drop-shadow-2xl"
            >
              <span className="bg-gradient-to-r from-white via-slate-100 to-white/90 bg-clip-text text-transparent">
                {t("hero.headline1")}
              </span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-300 to-primary/90 relative inline-block">
                {t("hero.headline2")}
                <svg className="absolute -bottom-4 left-0 w-1/2 h-4 text-primary opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2.5" fill="none" />
                </svg>
                <span className="absolute -bottom-3 left-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(86,170,74,0.9)] -translate-x-1/2 hidden sm:inline-block" />
              </span>
            </motion.h1>

            <motion.p
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="text-xl sm:text-2xl md:text-[clamp(1.35rem,2.2vw,1.9rem)] lg:text-3xl text-white/70 font-light max-w-2xl lg:max-w-3xl border-l-2 border-primary/40 pl-5 lg:pl-6 mt-5 lg:mt-6"
            >
              {isEnglish ? (
                <>Design, construction, and maintenance of <span className="text-white font-medium">the most advanced</span> refrigeration systems.</>
              ) : (
                <>Projektovanje, izvođenje i održavanje <span className="text-white font-medium">najsavremenijih</span> rashladnih sistema.</>
              )}
            </motion.p>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="text-base sm:text-lg text-white/50 font-mono h-[30px] lg:h-[32px] flex items-center gap-3 mt-3 lg:mt-4"
          >
             <div className="w-1 h-6 bg-gradient-to-b from-primary via-emerald-400 to-transparent rounded-full shadow-[0_0_8px_rgba(86,170,74,0.6)]" />
            <TypewriterText text={t("hero.typewriter")} />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-6 lg:pt-8"
          >
            <Magnetic>
              <Button 
                size="lg" 
                className="relative bg-primary hover:bg-emerald-600 text-white px-6 py-3 text-base md:px-8 md:py-5 md:text-base lg:px-9 lg:py-6 lg:text-lg overflow-hidden group border border-white/20 shadow-[0_0_35px_rgba(86,170,74,0.4)] hover:shadow-[0_0_60px_rgba(86,170,74,0.6)] transition-all duration-500 rounded-full font-bold"
                onClick={() => import("@/lib/audio").then(m => m.audio.playClick())}
                asChild
              >
                <Link href={l("/kontakt")}>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  {t("hero.ctaPrimary")} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button 
                size="lg" 
                variant="ghost" 
                className="beveled-glass text-white/80 hover:text-white hover:border-white/30 px-6 py-3 text-base md:px-6 md:py-5 md:text-base lg:py-6 lg:text-lg transition-all duration-300 rounded-full"
                onClick={() => import("@/lib/audio").then(m => m.audio.playClick())}
                asChild
              >
                <Link href={l("/eko-rashlada")}>{t("hero.ctaSecondary")}</Link>
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: isMobile ? 1.9 : 1.2 }}
            className="flex flex-wrap items-center gap-3 text-[10px] sm:text-xs uppercase tracking-widest text-white/70"
          >
            <span className="px-4 py-2 rounded-full beveled-glass flex items-center gap-2 hover:border-primary/40 hover:text-white transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(86,170,74,0.8)]" />
              {t("hero.stat1")}
            </span>
            <span className="px-4 py-2 rounded-full beveled-glass flex items-center gap-2 hover:border-primary/40 hover:text-white transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(86,170,74,0.8)]" />
              {t("hero.stat2")}
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-5 lg:mt-6 flex md:hidden flex-col items-center gap-2 text-white/50"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-primary/80">{t("common.scrollDown")}</span>
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-2 md:bottom-8 left-1/2 -translate-x-1/2 z-30 hidden md:flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-primary/80">{t("common.scrollDown")}</span>
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 50); // Typing speed
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return (
    <span>
      {displayedText}
    </span>
  );
}
