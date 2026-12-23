/**
 * Bidirectional route mapping between Serbian (default) and English URLs.
 * Serbian routes have no prefix, English routes have /en prefix.
 */

export const srToEn: Record<string, string> = {
  "/": "/en",
  "/o-nama": "/en/about",
  "/kontakt": "/en/contact",
  "/usluge": "/en/services",
  "/usluge/inzenjering": "/en/services/engineering",
  "/usluge/izvodjenje": "/en/services/execution",
  "/usluge/servis": "/en/services/maintenance",
  "/usluge/energetska-revizija": "/en/services/energy-audit",
  "/usluge/konsalting": "/en/services/consulting",
  "/usluge/sigurnost": "/en/services/safety",
  "/eko-rashlada": "/en/eco-cooling",
  "/eko-rashlada/rashladne-komore": "/en/eco-cooling/cold-rooms",
  "/eko-rashlada/tuneli-za-smrzavanje": "/en/eco-cooling/freezing-tunnels",
  "/eko-rashlada/ulo-komore": "/en/eco-cooling/ulo-rooms",
  "/eko-rashlada/rashladni-agregati": "/en/eco-cooling/cooling-units",
  "/eko-rashlada/cileri": "/en/eco-cooling/chillers",
  "/eko-rashlada/elektro-ormani": "/en/eco-cooling/electrical-cabinets",
  "/eko-rashlada/termoizolacija": "/en/eco-cooling/thermal-insulation",
  "/partneri": "/en/partners",
  "/dokumentacija": "/en/documentation",
  "/dokumentacija/sertifikati": "/en/documentation/certificates",
  "/dokumentacija/diplome": "/en/documentation/diplomas",
  "/reference": "/en/references",
  "/reference/agrounija": "/en/references/agrounija",
  "/vesti": "/en/news",
  "/vesti/svecana-sednica-masinskog-fakulteta": "/en/news/ceremonial-session-council-faculty-mechanical-engineering",
  "/vesti/zavrseni-radovi-zitostok-velika-plana": "/en/news/completed-works-zitostok-velika-plana",
  "/vesti/modifikacija-masine-sortiranje-tresnja-delta-agrar-zajecar": "/en/news/modification-cherry-sorting-machine-delta-agrar-zajecar",
  "/vesti/minusna-komora-arhiv-rgz-zemun": "/en/news/negative-temperature-room-archive-rgz-zemun",
  "/vesti/maf-roda-agrobotic-poljoprivredni-sajam-novi-sad": "/en/news/maf-roda-agrobotic-agricultural-fair-novi-sad",
  "/vesti/ralu-logistika-srbija-minusna-komora": "/en/news/ralu-logistika-srbija-negative-temperature-room",
  "/vesti/danfoss-eer-summit-industrijsko-hladjenje-2022": "/en/news/danfoss-eer-summit-industrial-refrigeration-2022",
  "/vesti/sirogojno-company-isporuka-opreme-bajina-basta": "/en/news/sirogojno-company-equipment-delivery-bajina-basta",
  "/politika-privatnosti": "/en/privacy",
  "/uslovi-koriscenja": "/en/terms",
  "/podrska-za-baric": "/en/support-for-baric",
  "/groq-dijagnostika": "/en/groq-diagnostic",
};

export const enToSr: Record<string, string> = Object.fromEntries(
  Object.entries(srToEn).map(([sr, en]) => [en, sr])
);

/**
 * Get the counterpart URL for a given path and target language.
 */
export function getCounterpartPath(path: string, targetLang: "sr" | "en"): string {
  const normalized = path.replace(/\/+$/, "") || "/";

  if (targetLang === "en") {
    if (normalized === "/en" || normalized.startsWith("/en/")) return normalized;

    // Check for exact match first
    if (srToEn[normalized]) return srToEn[normalized];

    // Check for subpaths (e.g., /vesti/slug -> /en/news/slug)
    for (const [sr, en] of Object.entries(srToEn)) {
      if (sr !== "/" && normalized.startsWith(sr + "/")) {
        return en + normalized.slice(sr.length);
      }
    }

    return `/en${normalized}`;
  }

  // targetLang === "sr"
  if (normalized === "/en" || normalized.startsWith("/en/")) {
    // Check for exact match first
    if (enToSr[normalized]) return enToSr[normalized];

    // Check for subpaths (e.g., /en/news/slug -> /vesti/slug)
    for (const [en, sr] of Object.entries(enToSr)) {
      if (en !== "/en" && normalized.startsWith(en + "/")) {
        return sr + normalized.slice(en.length);
      }
    }

    return normalized.replace(/^\/en/, "") || "/";
  }
  return normalized;
}

/**
 * Return both canonical language paths ({ srPath, enPath }) for any route.
 */
export function getAlternatePaths(path: string): { srPath: string; enPath: string } {
  const normalized = path.replace(/\/+$/, "") || "/";
  if (isEnglishPath(normalized)) {
    return {
      srPath: getCounterpartPath(normalized, "sr"),
      enPath: normalized,
    };
  }
  return {
    srPath: normalized,
    enPath: getCounterpartPath(normalized, "en"),
  };
}

/**
 * Strip /en prefix from a path for route matching.
 */
export function stripEnPrefix(path: string): string {
  if (path.startsWith("/en/")) {
    return path.slice(3) || "/";
  }
  if (path === "/en") return "/";
  return path;
}

/**
 * Check if a path is an English route.
 */
export function isEnglishPath(path: string): boolean {
  return path === "/en" || path.startsWith("/en/");
}
