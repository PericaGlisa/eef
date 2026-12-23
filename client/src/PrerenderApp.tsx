import React from "react";
import { Route, Router, Switch } from "wouter";
import type { BaseLocationHook } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { isEnglishPath } from "@/lib/route-map";
import Home from "@/pages/home";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Services from "@/pages/services";
import ServiceDetail from "@/pages/service-detail";
import EcoCooling from "@/pages/eco-cooling";
import SolutionDetail from "@/pages/solution-detail";
import Partners from "@/pages/partners";
import Documentation from "@/pages/documentation";
import References from "@/pages/references";
import ProjectAgrounija from "@/pages/project-agrounija";
import Blog from "@/pages/blog";
import NewsPost from "@/pages/news-post";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import PodrskaZaBaric from "@/pages/podrska-za-baric";
import NotFound from "@/pages/not-found";

type Props = {
  pathname: string;
};

export function PrerenderApp({ pathname }: Props) {
  const hook: BaseLocationHook = () => [pathname, () => undefined];
  const searchHook = () => "";
  const initialLang = isEnglishPath(pathname) ? "en" : "sr";

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider initialLang={initialLang}>
          <Router hook={hook} searchHook={searchHook}>
            <Switch>
              {/* Serbian routes */}
              <Route path="/" component={Home} />
              <Route path="/o-nama" component={About} />
              <Route path="/kontakt" component={Contact} />
              <Route path="/usluge" component={Services} />
              <Route path="/usluge/:slug" component={ServiceDetail} />
              <Route path="/eko-rashlada" component={EcoCooling} />
              <Route path="/eko-rashlada/:slug" component={SolutionDetail} />
              <Route path="/partneri" component={Partners} />
              <Route path="/dokumentacija" component={Documentation} />
              <Route path="/dokumentacija/sertifikati" component={Documentation} />
              <Route path="/dokumentacija/diplome" component={Documentation} />
              <Route path="/reference" component={References} />
              <Route path="/reference/agrounija" component={ProjectAgrounija} />
              <Route path="/vesti" component={Blog} />
              <Route path="/vesti/:slug" component={NewsPost} />
              <Route path="/politika-privatnosti" component={Privacy} />
              <Route path="/uslovi-koriscenja" component={Terms} />
              <Route path="/podrska-za-baric" component={PodrskaZaBaric} />
              {/* English routes */}
              <Route path="/en" component={Home} />
              <Route path="/en/about" component={About} />
              <Route path="/en/contact" component={Contact} />
              <Route path="/en/services" component={Services} />
              <Route path="/en/services/:slug" component={ServiceDetail} />
              <Route path="/en/eco-cooling" component={EcoCooling} />
              <Route path="/en/eco-cooling/:slug" component={SolutionDetail} />
              <Route path="/en/partners" component={Partners} />
              <Route path="/en/documentation" component={Documentation} />
              <Route path="/en/documentation/certificates" component={Documentation} />
              <Route path="/en/documentation/diplomas" component={Documentation} />
              <Route path="/en/references" component={References} />
              <Route path="/en/references/agrounija" component={ProjectAgrounija} />
              <Route path="/en/news" component={Blog} />
              <Route path="/en/news/:slug" component={NewsPost} />
              <Route path="/en/privacy" component={Privacy} />
              <Route path="/en/terms" component={Terms} />
              <Route path="/en/support-for-baric" component={PodrskaZaBaric} />
              <Route component={NotFound} />
            </Switch>
          </Router>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
