import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Pause, Play, X } from "lucide-react";
import { LogoSnowflake } from "@/components/ui/LogoSnowflake";
import { useLang } from "@/contexts/LanguageContext";
import {
  isHolidayBreakNoticeActive,
  isHolidaySeasonActive,
} from "@/lib/holiday-season";

const STORAGE_KEY = "eef-winter-snow-enabled";
const HOME_PATHS = ["/", "/en"];

type FlakeKind = "brandWhite" | "brandIce" | "mote";

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  angle: number;
  angularVel: number;
  opacity: number;
  depth: number;
  kind: FlakeKind;
}

/**
 * Renders the exact Eko Elektrofrigo logo snowflake (hollow center ring + 6 arms
 * with outward V-branches) onto an offscreen canvas sprite for 60fps rendering.
 */
function createBrandFlakeSprite(
  pixelSize: number,
  coreInnerColor: string,
  coreOuterColor: string,
  haloStroke: string,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = pixelSize;
  canvas.height = pixelSize;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const scale = pixelSize / 512;
  ctx.save();
  ctx.scale(scale, scale);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawLogoGeometry = () => {
    ctx.beginPath();
    ctx.arc(256, 256, 50, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate((i * 60 * Math.PI) / 180);
      ctx.translate(-256, -256);

      ctx.beginPath();
      ctx.moveTo(256, 206);
      ctx.lineTo(256, 44);
      ctx.moveTo(256, 144);
      ctx.lineTo(184, 86);
      ctx.moveTo(256, 144);
      ctx.lineTo(328, 86);
      ctx.stroke();

      ctx.restore();
    }
  };

  // Subtle dark-navy outline so white/ice flakes stay legible on light sections too
  ctx.strokeStyle = haloStroke;
  ctx.lineWidth = 46;
  drawLogoGeometry();

  // Preserve the transparent hollow ring center
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(256, 256, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Crisp snow/ice core matching the logo snowflake palette
  const coreGrad = ctx.createRadialGradient(256, 256, 34, 256, 256, 232);
  coreGrad.addColorStop(0, coreInnerColor);
  coreGrad.addColorStop(1, coreOuterColor);
  ctx.strokeStyle = coreGrad;
  ctx.lineWidth = 32;
  drawLogoGeometry();

  ctx.restore();
  return canvas;
}

function createMoteSprite(pixelSize: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = pixelSize;
  canvas.height = pixelSize;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const half = pixelSize / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
  grad.addColorStop(0.5, "rgba(214, 232, 252, 0.45)");
  grad.addColorStop(0.8, "rgba(23, 26, 84, 0.1)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, half, 0, Math.PI * 2);
  ctx.fill();
  return canvas;
}

function spawnFlake(width: number, height: number, randomY: boolean): Flake {
  const depth = 0.3 + Math.random() * 0.7;
  const roll = Math.random();
  const kind: FlakeKind =
    roll < 0.38 ? "brandWhite" : roll < 0.54 ? "brandIce" : "mote";

  const baseSize =
    kind === "mote"
      ? 3.5 + depth * 5
      : 12 + depth * 15;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -baseSize - Math.random() * 40,
    size: baseSize,
    speedY: 15 + depth * 28,
    driftX: (Math.random() - 0.5) * 9,
    swayAmp: 10 + depth * 20,
    swayFreq: 0.35 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    angularVel: (Math.random() - 0.5) * 0.38,
    opacity:
      kind === "mote"
        ? 0.22 + depth * 0.36
        : 0.36 + depth * 0.44,
    depth,
    kind,
  };
}

export function BrandSnowfall() {
  const [location] = useLocation();
  const { isEnglish } = useLang();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  const seasonActive = isHolidaySeasonActive();
  const breakNoticeActive = isHolidayBreakNoticeActive();

  const [snowEnabled, setSnowEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (!isHolidaySeasonActive()) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === null ? true : saved === "true";
  });

  const [cardOpen, setCardOpen] = useState(false);

  const normalizedLoc = location.replace(/\/+$/, "").toLowerCase() || "/";
  const isHomeRoute = HOME_PATHS.includes(normalizedLoc);
  const isActive = seasonActive && isHomeRoute;

  useEffect(() => {
    if (!isActive) setCardOpen(false);
  }, [isActive]);

  const toggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (!cardOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCardOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cardOpen]);

  useEffect(() => {
    if (!isActive || !snowEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spriteSize = 80;
    const sprites: Record<FlakeKind, HTMLCanvasElement> = {
      brandWhite: createBrandFlakeSprite(
        spriteSize,
        "rgba(255, 255, 255, 0.98)",
        "rgba(236, 245, 255, 0.94)",
        "rgba(23, 26, 84, 0.22)",
      ),
      brandIce: createBrandFlakeSprite(
        spriteSize,
        "rgba(188, 222, 252, 0.95)",
        "rgba(116, 168, 224, 0.90)",
        "rgba(23, 26, 84, 0.20)",
      ),
      mote: createMoteSprite(32),
    };

    const targetCount = width < 640 ? 20 : width < 1024 ? 30 : 42;
    const flakes: Flake[] = Array.from({ length: targetCount }, () =>
      spawnFlake(width, height, true),
    );

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const render = (now: number) => {
      if (document.visibilityState === "hidden") {
        lastTime = now;
        rafId = window.requestAnimationFrame(render);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const pointer = pointerRef.current;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const sway = Math.cos(elapsed * f.swayFreq + f.phase) * f.swayAmp * dt;
        f.x += f.driftX * dt + sway;
        f.angle += f.angularVel * dt;

        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 130;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const push = ((radius - dist) / radius) * 38 * f.depth * dt;
            f.x += (dx / dist) * push;
            f.y += (dy / dist) * push * 0.35;
          }
        }

        if (f.y > height + f.size) {
          flakes[i] = spawnFlake(width, height, false);
          continue;
        }
        if (f.x < -f.size * 2) f.x = width + f.size;
        if (f.x > width + f.size * 2) f.x = -f.size;

        const sprite = sprites[f.kind];
        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        if (f.kind !== "mote") {
          ctx.rotate(f.angle);
        }
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      ctx.clearRect(0, 0, width, height);
    };
  }, [isActive, snowEnabled]);

  if (!isActive) return null;

  return (
    <>
      {snowEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-[45] pointer-events-none print:hidden"
        />
      )}

      <div className="fixed bottom-4 left-4 z-[46] print:hidden">
        {cardOpen && (
          <div
            role="dialog"
            aria-label={isEnglish ? "Holiday notice" : "Praznično obaveštenje"}
            className="mb-2.5 w-[min(312px,calc(100vw-2rem))] rounded-2xl bg-[#0e1035] border border-white/15 p-5 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[15px] font-heading font-semibold text-white tracking-tight">
                {isEnglish ? "Season's Greetings" : "Srećni praznici"}
              </h3>
              <button
                type="button"
                onClick={() => setCardOpen(false)}
                aria-label={isEnglish ? "Close" : "Zatvori"}
                className="-mt-1 -mr-1 w-7 h-7 rounded-full hover:bg-white/10 text-white/60 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2 text-[13px] text-slate-300 leading-relaxed">
              {isEnglish
                ? "Thank you for your trust in 2026. Wishing you happy holidays and a successful 2027 — Eko Elektrofrigo."
                : "Hvala na poverenju u 2026. godini. Srećne praznike i uspešnu 2027. želi vam Eko Elektrofrigo."}
            </p>

            {breakNoticeActive && (
              <div className="mt-4 pt-3.5 border-t border-white/10">
                <p className="text-[11px] font-medium text-white/60 mb-2">
                  {isEnglish ? "Holiday hours" : "Praznično radno vreme"}
                </p>
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-white/50 text-[11px]">
                      {isEnglish ? "Last working day" : "Poslednji radni dan"}
                    </dt>
                    <dd className="text-white font-medium mt-0.5">
                      {isEnglish ? "Thu, Dec 31" : "Četvrtak, 31. dec"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/50 text-[11px]">
                      {isEnglish ? "Back in office" : "Povratak na posao"}
                    </dt>
                    <dd className="text-white font-medium mt-0.5">
                      {isEnglish ? "Mon, Jan 11" : "Ponedeljak, 11. jan"}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        )}

        <div className="inline-flex items-center rounded-full bg-[#0e1035]/95 border border-white/15 text-white shadow-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setCardOpen((prev) => !prev)}
            aria-expanded={cardOpen}
            className="inline-flex items-center gap-2 pl-3.5 pr-3 py-2 text-xs font-medium text-white/95 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <LogoSnowflake
              className="w-3.5 h-3.5 text-sky-200 shrink-0"
              aria-hidden="true"
            />
            <span>{isEnglish ? "Happy 2027" : "Srećna 2027."}</span>
          </button>

          <span className="w-px h-3.5 bg-white/15" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleSnow}
            aria-label={
              snowEnabled
                ? isEnglish
                  ? "Pause snowfall"
                  : "Zaustavi pahulje"
                : isEnglish
                  ? "Enable snowfall"
                  : "Pokreni pahulje"
            }
            title={
              snowEnabled
                ? isEnglish
                  ? "Pause snowfall"
                  : "Zaustavi pahulje"
                : isEnglish
                  ? "Enable snowfall"
                  : "Pokreni pahulje"
            }
            className="px-2.5 py-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {snowEnabled ? (
              <Pause className="w-3 h-3" aria-hidden="true" />
            ) : (
              <Play className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}

export default BrandSnowfall;
