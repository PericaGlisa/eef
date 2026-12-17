import { useRoute, Link, useLocation } from "wouter";
import { getSolutionsData } from "@/data/solutions";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Gallery } from "@/components/Gallery";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Settings, Phone, FileText, ArrowRight } from "lucide-react";
import NotFound from "@/pages/not-found";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useMemo, useEffect } from "react";
import { getSolutionSeoDetails } from "@/data/seo-enhancements";
import { useLang } from "@/contexts/LanguageContext";
import { useTranslation } from "@/lib/i18n";
import { getCounterpartPath } from "@/lib/route-map";

const EN_SLUG_MAP: Record<string, string> = {
  "cold-rooms": "rashladne-komore",
  "freezing-tunnels": "tuneli-za-smrzavanje",
  "ulo-rooms": "ulo-komore",
  "cooling-units": "rashladni-agregati",
  "chillers": "cileri",
  "electrical-cabinets": "elektro-ormani",
  "thermal-insulation": "termoizolacija",
};

const SR_SLUG_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(EN_SLUG_MAP).map(([en, sr]) => [sr, en])
);

export default function SolutionDetail() {
  const [srMatch, srParams] = useRoute("/eko-rashlada/:slug");
  const [enMatch, enParams] = useRoute("/en/eco-cooling/:slug");
  const [, setLocation] = useLocation();
  const match = srMatch || enMatch;
  const params = srParams || enParams;
  const containerRef = useRef(null);
  const { isEnglish } = useLang();
  const { t } = useTranslation();
  const l = (srHref: string) => isEnglish ? getCounterpartPath(srHref, "en") : srHref;

  const solutionsData = useMemo(() => getSolutionsData(isEnglish), [isEnglish]);
  const solutionSeoDetails = useMemo(() => getSolutionSeoDetails(isEnglish), [isEnglish]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  if (!match || !params) return <NotFound />;

  const slug = params.slug;
  const solutionId = EN_SLUG_MAP[slug] || slug;
  const solution = solutionsData.find((s: { id: string }) => s.id === solutionId);

  // Fallback: If not found, check if it's the other language's slug
  useEffect(() => {
    if (!solution) {
      const otherLangSolutions = getSolutionsData(!isEnglish);
      const otherId = (isEnglish ? EN_SLUG_MAP[slug] : SR_SLUG_MAP[slug]) || slug;
      const foundInOther = otherLangSolutions.find((s: { id: string }) => s.id === otherId);
      
      if (foundInOther) {
        const correctSlug = isEnglish ? SR_SLUG_MAP[foundInOther.id] || foundInOther.id : foundInOther.id;
        const correctPath = isEnglish ? `/en/eco-cooling/${correctSlug}` : `/eko-rashlada/${correctSlug}`;
        setLocation(correctPath, { replace: true });
      }
    }
  }, [solution, slug, isEnglish, setLocation]);

  if (!solution) return <NotFound />;

  const Icon = solution.icon;
  const details = solutionSeoDetails[solution.id];

  // Find next solution for navigation
  const currentIndex = solutionsData.findIndex((s: { id: string }) => s.id === solutionId);
  const nextSolution = solutionsData[(currentIndex + 1) % solutionsData.length];

  return (
    <div className="bg-background min-h-screen" ref={containerRef}>
      <Navbar />
      
      {/* Hero Section - Modernized */}
      <section className="relative pt-32 md:pt-48 pb-20 md:pb-32 overflow-hidden bg-[#0e1035]">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
             <div className="absolute inset-0 bg-[#0e1035]/80 z-10 mix-blend-multiply" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#0e1035] via-transparent to-transparent z-10" />
             <div className="absolute inset-0 bg-[url('/assets/grid-pattern.svg')] opacity-10 z-10" />
             {/* Use solution image as hero background if available, otherwise fallback */}
             <img 
               src={solution.image || "/assets/hero-bg.jpg"} 
               alt={solution.title} 
               className="w-full h-full object-cover"
               loading="eager"
               fetchPriority="high"
               decoding="async"
               width={1920}
               height={1080}
             />
          </motion.div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <Link href={l("/eko-rashlada")}>
            <Button variant="ghost" className="mb-8 rounded-full text-white/75 hover:text-white hover:bg-white/10 -ml-4 px-5 group backdrop-blur-sm border border-transparent hover:border-white/15">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> {t("common.solutionDetail.backToSolutions")}
            </Button>
          </Link>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-primary backdrop-blur-md border border-white/20 shadow-lg shadow-primary/10">
                <Icon className="w-7 h-7" />
              </div>
              <div className="h-px w-20 bg-gradient-to-r from-white/20 to-transparent" />
              <span className="text-primary font-mono text-sm tracking-widest uppercase">{t("common.solutionDetail.techSpec")}</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-8 leading-tight tracking-tight">
              {solution.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 max-w-3xl font-light leading-relaxed border-l-4 border-primary/50 pl-6">
              {solution.shortDesc}
            </p>
          </motion.div>
        </div>
      </section>

      <main className="py-20 bg-[#F5F7FA]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content - Left Column */}
            <div className="lg:col-span-8">
              {/* Featured Image - Enhanced */}
              {solution.image && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="mb-12 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 border border-slate-200 h-[300px] md:h-[450px] relative group"
                >
                  <div className="absolute inset-0 bg-[#0e1035]/10 group-hover:bg-transparent transition-all duration-500 z-10" />
                  <img 
                    src={solution.image} 
                    alt={solution.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                  />
                  
                  {/* Image overlay badge */}
                  <div className="absolute bottom-6 right-6 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-white/50 shadow-lg flex items-center gap-2">
                    <Settings className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-[#171A54] uppercase tracking-wider">{t("common.solutionDetail.indStandard")}</span>
                  </div>
                </motion.div>
              )}

              {/* Content Body */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100"
              >
                <h2 className="text-3xl font-bold text-[#171A54] mb-4">
                  {t("common.solutionDetail.introTitle")}{solution.title}
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  {t("common.solutionDetail.introText")}
                </p>
                <div 
                  className="prose prose-lg max-w-none text-slate-600 
                    [&_p]:leading-relaxed [&_p]:mb-6 
                    [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-[#171A54] [&_h3]:mt-10 [&_h3]:mb-6 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-3
                    [&_h4]:text-xl [&_h4]:font-bold [&_h4]:text-primary [&_h4]:mb-3
                    [&_ul]:space-y-3 [&_ul]:my-6
                    [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:pl-0
                    [&_li::before]:content-[''] [&_li::before]:hidden
                    [&_strong]:text-[#171A54] [&_strong]:font-semibold"
                  dangerouslySetInnerHTML={{ 
                    __html: solution.fullContent
                      // Add checkmarks to list items via string replacement for visual flair
                      .replace(/<li>/g, '<li><span class="inline-flex items-center justify-center w-5 h-5 mt-1 mr-2 rounded-full bg-primary/10 text-primary flex-shrink-0"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span><span>')
                      .replace(/<\/li>/g, '</span></li>')
                  }}
                />
              </motion.div>

              {details?.faqs?.length ? (
                <section className="mt-12 bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                  <h2 className="text-3xl font-bold text-[#171A54] mb-6">{t("common.solutionDetail.faqTitle")}</h2>
                  <div className="space-y-6">
                    {details.faqs.map((item: { question: string; answer: string }) => (
                      <article key={item.question} className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0">
                        <h3 className="text-xl font-semibold text-[#171A54] mb-2">{item.question}</h3>
                        <p className="text-slate-600 leading-relaxed">{item.answer}</p>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="mt-12 bg-[#0e1035] rounded-3xl p-8 md:p-10 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-3">{t("common.solutionDetail.quoteTitle")}</h2>
                <p className="text-white/70 mb-6">
                  {t("common.solutionDetail.quoteText")}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="rounded-full px-6 bg-primary hover:bg-primary/90 text-white font-semibold">
                    <Link href={l("/kontakt")}>{t("common.solutionDetail.contactUs")}</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full px-6 border-white/20 text-white bg-white/5 hover:bg-white/10 hover:text-white hover:border-primary/50 font-semibold transition-all">
                    <Link href={l("/usluge/inzenjering")}>{t("common.solutionDetail.viewEngineering")}</Link>
                  </Button>
                </div>
              </section>

              {/* Gallery Section - Only for Rashladne Komore */}
              {solution.id === "rashladne-komore" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/rashladne-komore/gallery-1.webp",
                    "/assets/solutions/rashladne-komore/gallery-2.webp",
                    "/assets/solutions/rashladne-komore/gallery-3.webp",
                    "/assets/solutions/rashladne-komore/gallery-4.webp",
                    "/assets/solutions/rashladne-komore/gallery-5.webp",
                    "/assets/solutions/rashladne-komore/gallery-6.webp",
                    "/assets/solutions/rashladne-komore/gallery-7.webp",
                    "/assets/solutions/rashladne-komore/gallery-8.webp",
                  ]} 
                  embedded={true}
                />
              )}

              {/* Gallery Section - Only for Tuneli za Smrzavanje */}
              {solution.id === "tuneli-za-smrzavanje" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/tuneli-za-smrzavanje/gallery-1.webp",
                    "/assets/solutions/tuneli-za-smrzavanje/gallery-2.webp",
                    "/assets/solutions/tuneli-za-smrzavanje/gallery-3.webp",
                    "/assets/solutions/tuneli-za-smrzavanje/gallery-4.webp",
                  ]} 
                  embedded={true}
                />
              )}

              {/* Gallery Section - Only for ULO Komore */}
              {solution.id === "ulo-komore" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/ulo-komore/gallery-1.webp",
                    "/assets/solutions/ulo-komore/gallery-2.webp",
                    "/assets/solutions/ulo-komore/gallery-3.webp",
                    "/assets/solutions/ulo-komore/gallery-4.webp",
                    "/assets/solutions/ulo-komore/gallery-5.webp",
                    "/assets/solutions/ulo-komore/gallery-6.webp",
                    "/assets/solutions/ulo-komore/gallery-7.webp",
                    "/assets/solutions/ulo-komore/gallery-8.webp",
                    "/assets/solutions/ulo-komore/gallery-9.webp",
                    "/assets/solutions/ulo-komore/gallery-10.webp",
                    "/assets/solutions/ulo-komore/gallery-11.webp",
                    "/assets/solutions/ulo-komore/gallery-12.webp",
                    "/assets/solutions/ulo-komore/gallery-13.webp",
                  ]} 
                  embedded={true}
                />
              )}

              {/* Gallery Section - Only for Rashladni Agregati */}
              {solution.id === "rashladni-agregati" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/rashladni-agregati/gallery-1.webp",
                    "/assets/solutions/rashladni-agregati/gallery-2.webp",
                    "/assets/solutions/rashladni-agregati/gallery-3.webp",
                    "/assets/solutions/rashladni-agregati/gallery-4.webp",
                    "/assets/solutions/rashladni-agregati/gallery-5.webp",
                    "/assets/solutions/rashladni-agregati/gallery-6.webp",
                    "/assets/solutions/rashladni-agregati/gallery-7.webp",
                    "/assets/solutions/rashladni-agregati/gallery-8.webp",
                    "/assets/solutions/rashladni-agregati/gallery-9.webp",
                    "/assets/solutions/rashladni-agregati/gallery-10.webp",
                  ]} 
                  embedded={true}
                />
              )}

              {/* Gallery Section - Only for Cileri */}
              {solution.id === "cileri" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/cileri/gallery-1.webp",
                    "/assets/solutions/cileri/gallery-2.webp",
                    "/assets/solutions/cileri/gallery-3.webp",
                    "/assets/solutions/cileri/gallery-4.webp",
                    "/assets/solutions/cileri/gallery-5.webp",
                    "/assets/solutions/cileri/gallery-6.webp",
                    "/assets/solutions/cileri/gallery-7.webp",
                    "/assets/solutions/cileri/gallery-8.webp",
                  ]} 
                  embedded={true}
                />
              )}

              {/* Gallery Section - Only for Elektro Ormani */}
              {solution.id === "elektro-ormani" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/elektro-ormani/gallery-1.webp",
                    "/assets/solutions/elektro-ormani/gallery-2.webp",
                    "/assets/solutions/elektro-ormani/gallery-3.webp",
                    "/assets/solutions/elektro-ormani/gallery-4.webp",
                    "/assets/solutions/elektro-ormani/gallery-5.webp",
                    "/assets/solutions/elektro-ormani/gallery-6.webp",
                    "/assets/solutions/elektro-ormani/gallery-7.webp",
                    "/assets/solutions/elektro-ormani/gallery-8.webp",
                    "/assets/solutions/elektro-ormani/gallery-9.webp",
                    "/assets/solutions/elektro-ormani/gallery-10.webp",
                    "/assets/solutions/elektro-ormani/gallery-11.webp",
                    "/assets/solutions/elektro-ormani/gallery-12.webp",
                  ]} 
                  embedded={true}
                />
              )}

              {/* Gallery Section - Only for Termoizolacija */}
              {solution.id === "termoizolacija" && (
                <Gallery 
                  title={t("common.solutionDetail.galleryTitle")} 
                  images={[
                    "/assets/solutions/termoizolacija/gallery-1.webp",
                    "/assets/solutions/termoizolacija/gallery-2.webp",
                    "/assets/solutions/termoizolacija/gallery-3.webp",
                    "/assets/solutions/termoizolacija/gallery-4.webp",
                    "/assets/solutions/termoizolacija/gallery-5.webp",
                    "/assets/solutions/termoizolacija/gallery-6.webp",
                    "/assets/solutions/termoizolacija/gallery-7.webp",
                    "/assets/solutions/termoizolacija/gallery-8.webp",
                  ]} 
                  embedded={true}
                />
              )}
            </div>

            {/* Sidebar - Right Column */}
            <div className="lg:col-span-4 space-y-8 sticky top-32 self-start">
              
              {/* Technical Specs Card - Enhanced */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-[#0e1035] rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-primary/10"
              >
                {/* Decorative background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[40px] pointer-events-none" />
                <div className="absolute inset-0 bg-[url('/assets/grid-pattern.svg')] opacity-5 pointer-events-none" />

                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                      <Settings className="w-5 h-5 text-primary" />
                    </div>
                    {t("common.solutionDetail.keyFeatures")}
                  </h3>
                  
                  <div className="space-y-4">
                    {solution.specs.map((spec, i) => (
                      <div key={i} className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-300">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/20 group-hover:scale-110 transition-transform">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-white/90">{spec}</span>
                      </div>
                    ))}
                  </div>


                </div>
              </motion.div>

              {/* Next Solution Teaser */}
              {nextSolution && (
                <div>
                  <Link href={l(`/eko-rashlada/${nextSolution.id}`)}>
                    <div className="block bg-gradient-to-br from-[#0e1035] to-[#1a1d5c] rounded-3xl p-1 cursor-pointer group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300">
                      <div className="bg-[#0e1035] rounded-[22px] p-6 h-full relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                          <ArrowRight className="w-12 h-12 text-white" />
                        </div>
                        
                        <p className="text-xs text-primary font-mono uppercase tracking-widest mb-2">{t("common.solutionDetail.nextSolution")}</p>
                        <h4 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{nextSolution.title}</h4>
                        <p className="text-white/40 text-sm line-clamp-1">{nextSolution.shortDesc}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {/* Call to Action Card - Enhanced */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] group-hover:bg-primary/10 transition-colors" />
                
                <h3 className="text-2xl font-bold text-[#171A54] mb-3 relative z-10">{t("common.solutionDetail.needQuote")}</h3>
                <p className="text-slate-500 mb-8 text-sm leading-relaxed relative z-10">
                  {t("common.solutionDetail.quoteDesc")}
                </p>
                
                <div className="grid gap-3 relative z-10">
                  <Button className="w-full rounded-full bg-[#171A54] hover:bg-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 h-12 text-base" asChild>
                    <Link href={l("/kontakt")}>
                      <FileText className="w-4 h-4 mr-2" />
                      {t("common.serviceDetail.requestQuote")}
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-full border-[#171A54]/15 bg-white text-[#171A54] hover:border-primary/50 hover:bg-primary/5 hover:text-primary font-semibold transition-all duration-300 h-12 text-base"
                    asChild
                  >
                    <a href="tel:+381113757287">
                      <Phone className="w-4 h-4 mr-2" />
                      +381 11 375 72 87
                    </a>
                  </Button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>



      <Footer />
    </div>
  );
}
