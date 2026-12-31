"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/data/portfolio";

const SLIDE_INTERVAL_MS = 20000;
const RAIN_DURATION_MS = 1600;
const SWAP_AT_MS = 800;
const FAST_RAIN_DURATION_MS = 750;
const FAST_SWAP_AT_MS = 340;
const PROFILE_SLIDE_HEIGHT = 248;
const PHOTO_SLIDE_HEIGHT = 336;
const FONT_SIZE = 12;
const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}[]";

type Slide = "profile" | "photo";
type RainConfig = { duration: number; swapAt: number; fast: boolean };

function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
      </div>
      <span className="font-mono text-[10px] text-subtle">{title}</span>
    </div>
  );
}

function ProfileSlide() {
  const rows = [
    { label: "nome", value: site.name },
    { label: "atuação", value: site.role },
    { label: "foco", value: site.hero.focus },
    { label: "base", value: site.location },
    { label: "status", value: site.status.toLowerCase() },
  ];

  return (
    <div className="flex h-full flex-col">
      <WindowChrome title="perfil · ficha técnica" />
      <div className="px-4 py-4 font-mono text-[10px] sm:text-[11px]">
        <p className="mb-3 flex items-center gap-1.5 text-accent" aria-hidden="true">
          <span>&gt;</span>
          <span className="animate-caret inline-block h-3.5 w-1.5 bg-accent" />
        </p>
        <dl className="space-y-2.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[54px_1fr] gap-2 sm:grid-cols-[72px_1fr]"
            >
              <dt className="text-subtle">{row.label}</dt>
              <dd className="text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function PhotoSlide() {
  return (
    <div className="flex h-full flex-col">
      <WindowChrome title="perfil · sobre mim" />
      <div className="flex flex-1 flex-col overflow-hidden sm:flex-row">
        <div className="relative h-28 w-full shrink-0 overflow-hidden border-b border-line sm:h-auto sm:w-[150px] sm:border-r sm:border-b-0">
          <Image
            src={site.photo}
            alt={`Foto de ${site.name}`}
            width={1254}
            height={1254}
            unoptimized
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-surface/35" />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2 p-4">
          <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            {site.hero.photoLabel}
          </p>
          <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
            {site.name}
          </p>
          <p className="text-[11px] leading-relaxed text-muted">
            {site.hero.photoCaption}
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroCard() {
  const [slide, setSlide] = useState<Slide>("profile");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [rainConfig, setRainConfig] = useState<RainConfig>({
    duration: RAIN_DURATION_MS,
    swapAt: SWAP_AT_MS,
    fast: false,
  });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const remainingRef = useRef(SLIDE_INTERVAL_MS);
  const isTransitioningRef = useRef(false);
  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetCountdown = useCallback(() => {
    remainingRef.current = SLIDE_INTERVAL_MS;
    if (progressRef.current) {
      progressRef.current.style.width = "0%";
    }
  }, []);

  const startTransition = useCallback(
    (fast = false) => {
      if (isTransitioningRef.current) return;
      if (!fast) resetCountdown();
      isTransitioningRef.current = true;

    const config: RainConfig = fast
      ? {
          duration: FAST_RAIN_DURATION_MS,
          swapAt: FAST_SWAP_AT_MS,
          fast: true,
        }
      : { duration: RAIN_DURATION_MS, swapAt: SWAP_AT_MS, fast: false };

    setRainConfig(config);
    setIsTransitioning(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    swapTimerRef.current = setTimeout(
      () => setSlide((current) => (current === "profile" ? "photo" : "profile")),
      reduced ? 0 : config.swapAt
    );

      endTimerRef.current = setTimeout(
        () => {
          isTransitioningRef.current = false;
          setIsTransitioning(false);
        },
        reduced ? 200 : config.duration
      );
    },
    [resetCountdown]
  );

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (isHovered || isTransitioning) return;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      remainingRef.current = Math.max(0, remainingRef.current - dt);

      const progress = 1 - remainingRef.current / SLIDE_INTERVAL_MS;
      if (progressRef.current) {
        progressRef.current.style.width = `${progress * 100}%`;
      }

      if (remainingRef.current <= 0 && !isTransitioningRef.current) {
        startTransition(false);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isHovered, isTransitioning, startTransition]);

  useEffect(
    () => () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
    },
    []
  );

  useEffect(() => {
    if (!isTransitioning) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { width, height } = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const step = FONT_SIZE + 4;
    const columns = Math.ceil(width / step);
    const drops = Array.from(
      { length: columns },
      () => (Math.random() * height) / FONT_SIZE - 6
    );

    ctx.font = `${FONT_SIZE}px ui-monospace, monospace`;
    const started = performance.now();
    let last = started;
    let frame = 0;

    const render = (now: number) => {
      const progress = Math.min(1, (now - started) / rainConfig.duration);
      const envelope = Math.min(1, progress / 0.16, (1 - progress) / 0.28);
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      const tick = Math.floor(now / 90);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < columns; i++) {
        const x = i * step;
        const headY = drops[i] * FONT_SIZE;
        const trailLength = 7 + (i % 7);

        ctx.shadowBlur = 0;
        for (let t = trailLength; t >= 1; t--) {
          const y = headY - t * FONT_SIZE;
          if (y < 0 || y > height) continue;
          const alpha = (1 - t / trailLength) * 0.75 * envelope;
          const glyph = GLYPHS[(i * 7 + t * 13 + tick) % GLYPHS.length];
          ctx.fillStyle = `rgba(38, 255, 105, ${alpha})`;
          ctx.fillText(glyph, x, y);
        }

        if (headY >= 0 && headY <= height) {
          ctx.shadowColor = "rgba(38, 255, 105, 0.7)";
          ctx.shadowBlur = 6;
          ctx.fillStyle = `rgba(210, 255, 225, ${envelope})`;
          ctx.fillText(GLYPHS[(i * 11 + tick) % GLYPHS.length], x, headY);
        }

        drops[i] += (0.9 + (i % 5) * 0.2) * (rainConfig.fast ? 2.2 : 1) * dt;
        if (headY - trailLength * FONT_SIZE > height) {
          drops[i] = -Math.random() * 8;
        }
      }

      if (progress < 1) frame = requestAnimationFrame(render);
      else ctx.clearRect(0, 0, width, height);
    };

    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
    };
  }, [isTransitioning, rainConfig]);

  return (
    <div className="relative flex w-full items-start justify-start lg:h-full lg:min-h-[520px] lg:items-center lg:justify-center">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />

      <div className="relative flex w-full max-w-[380px] flex-col">
        <div
          role="button"
          tabIndex={0}
          aria-label="Alternar card do perfil"
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={() => {
            if (!isHovered) setIsHovered(true);
          }}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => {
            resetCountdown();
            startTransition(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              resetCountdown();
              startTransition(true);
            }
          }}
          className="relative cursor-pointer overflow-hidden rounded-lg border border-line-strong/80 bg-surface/90 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9),0_0_50px_-30px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] backdrop-blur-sm"
        >
          <div className="h-[3px] w-full" aria-hidden="true">
            <span
              ref={progressRef}
              style={{ width: "0%" }}
              className={`block h-full bg-accent shadow-[0_0_10px_color-mix(in_srgb,var(--color-accent)_70%,transparent)] transition-opacity duration-200 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            />
          </div>

          <div
            className="relative transition-[height] duration-200 ease-out"
            style={{
              height:
                slide === "photo" ? PHOTO_SLIDE_HEIGHT : PROFILE_SLIDE_HEIGHT,
            }}
          >
            <div
              className={`absolute inset-0 transition-opacity duration-200 ${
                slide === "profile"
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              <ProfileSlide />
            </div>
            <div
              className={`absolute inset-0 transition-opacity duration-200 ${
                slide === "photo"
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              <PhotoSlide />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-line px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span
                className={`h-1 w-4 rounded-full transition-colors duration-300 ${
                  slide === "profile" ? "bg-accent" : "bg-line-strong"
                }`}
              />
              <span
                className={`h-1 w-4 rounded-full transition-colors duration-300 ${
                  slide === "photo" ? "bg-accent" : "bg-line-strong"
                }`}
              />
            </div>
            <span className="font-mono text-[9px] tracking-[0.12em] text-subtle uppercase">
              {isTransitioning ? "decodificando..." : "clique para alternar"}
            </span>
          </div>

          {isTransitioning && !reducedMotion ? (
            <div
              aria-hidden="true"
              className="animate-card-veil pointer-events-none absolute inset-0 z-10"
              style={
                {
                  backgroundColor: "var(--color-bg)",
                  "--veil-duration": `${rainConfig.duration}ms`,
                } as CSSProperties
              }
            />
          ) : null}

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          />
        </div>

        <div
          aria-hidden={slide !== "profile"}
          className={`-mt-3 ml-auto hidden w-48 rounded-md border border-line-strong/70 bg-elevated/95 p-3 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-opacity duration-300 lg:block ${
            slide === "profile"
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
              status
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
          <p className="mt-2 font-mono text-[11px] text-ink">
            {site.status.toLowerCase()}
          </p>
          <div className="mt-2.5 flex items-end gap-1" aria-hidden="true">
            {[35, 55, 42, 70, 48, 85, 62].map((height, i) => (
              <span
                key={i}
                className="w-3 rounded-[1px] bg-line-strong"
                style={{ height: `${height * 0.32}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
