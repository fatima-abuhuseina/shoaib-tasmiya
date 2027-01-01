"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import ScratchReveal from "./ScratchReveal";
import Image from "next/image";
import { ChevronDown, MapPin, Cake, Coffee, Sparkles } from "lucide-react";

// Custom interlocking engagement rings SVG
const RingsIcon = ({
  className = "w-6 h-6 text-[#A47F52]",
}: {
  className?: string;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className={className}
  >
    <circle cx="9" cy="14" r="5" />
    <circle cx="15.5" cy="10.5" r="5" />
    <path
      d="M12.5 8.5l1.5-2 1.5 2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Custom utensils SVG for Dinner
const UtensilsIcon = ({
  className = "w-6 h-6 text-[#A47F52]",
}: {
  className?: string;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
    <path d="M15 11v11" />
    <path d="M5 2v10a3 3 0 0 0 3 3 3 3 0 0 0 3-3V2" />
    <path d="M8 15v7" />
  </svg>
);

// Timeline events data for Shoaib & Tasmiya
interface EngagementEventItem {
  title: string;
  time: string;
  renderIcon: (isActive: boolean) => React.ReactNode;
}

const iconClass = (isActive: boolean) =>
  `w-6 h-6 transition-colors duration-500 ${
    isActive
      ? "text-[#8C5D24] drop-shadow-[0_2px_6px_rgba(212,175,55,0.45)]"
      : "text-[#A47F52]"
  }`;

// Local calendar date in Belagavi (YYYY-MM-DD).
const engagementDate = "2027-01-08";

function EngagementCountdown({ date }: { date: string }) {
  const start = Date.parse(`${date}T19:00:00+05:30`);
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let timer: number;
    function tick() {
      const seconds = Math.max(0, Math.ceil((start - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) timer = window.setTimeout(tick, 1000);
    }
    tick();
    return () => window.clearTimeout(timer);
  }, [start]);

  if (!Number.isFinite(start)) return null;
  const seconds = remaining ?? 0;
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];

  return (
    <section aria-label="Engagement ceremony" className="w-full text-center font-serif text-[#4A3B2C]">
      <p className="mb-1 text-[12px] font-bold uppercase tracking-[0.2em] text-[#7A4515]">Engagement Date</p>
      <h2 className="text-2xl sm:text-4xl">
        <time dateTime={date}>
          {new Date(start).toLocaleDateString("en-IN", {
            dateStyle: "full",
            timeZone: "Asia/Kolkata",
          })}
        </time>
      </h2>
      {seconds > 0 && (
        <div role="timer" className="mx-auto mt-5 grid max-w-sm grid-cols-4 divide-x divide-[#E3D3BE]">
          {["Days", "Hours", "Minutes", "Seconds"].map((label, index) => (
            <div key={label}>
              <span className="block text-3xl tabular-nums sm:text-4xl">
                {String(values[index]).padStart(2, "0")}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-wider text-[#805B35]">{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

const engagementTimelineEvents: EngagementEventItem[] = [
  {
    title: "Welcome & Gathering",
    time: "05:00 PM",
    renderIcon: (isActive: boolean) => (
      <Sparkles strokeWidth={1.6} className={iconClass(isActive)} />
    ),
  },
  {
    title: "Snacks & Refreshments",
    time: "06:00 PM",
    renderIcon: (isActive: boolean) => (
      <Coffee strokeWidth={1.6} className={iconClass(isActive)} />
    ),
  },
  {
    title: "Engagement Ceremony",
    time: "07:00 PM",
    renderIcon: (isActive: boolean) => (
      <RingsIcon className={iconClass(isActive)} />
    ),
  },
  {
    title: "Birthday Celebration",
    time: "08:00 PM",
    renderIcon: (isActive: boolean) => (
      <Cake strokeWidth={1.6} className={iconClass(isActive)} />
    ),
  },
  {
    title: "Dinner",
    time: "09:00 PM",
    renderIcon: (isActive: boolean) => (
      <UtensilsIcon className={iconClass(isActive)} />
    ),
  },
];

// Interactive scroll-driven shining timeline for Screen 1
function EventsTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndices, setActiveIndices] = useState<boolean[]>(
    engagementTimelineEvents.map(() => false)
  );
  const [lineGeometry, setLineGeometry] = useState({
    top: 48,
    totalHeight: 400,
    centerX: 36,
  });

  const updateMeasurements = useCallback(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const c0 = circleRefs.current[0];
    const cLast = circleRefs.current[circleRefs.current.length - 1];

    if (!c0 || !cLast) return;

    const r0 = c0.getBoundingClientRect();
    const rLast = cLast.getBoundingClientRect();

    const top = r0.top - containerRect.top + r0.height / 2;
    const bottom = rLast.top - containerRect.top + rLast.height / 2;
    const centerX = r0.left - containerRect.left + r0.width / 2;

    setLineGeometry({
      top,
      totalHeight: Math.max(0, bottom - top),
      centerX,
    });
  }, []);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const windowHeight = window.innerHeight;
    const triggerY = windowHeight * 0.68;

    const c0 = circleRefs.current[0];
    const cLast = circleRefs.current[circleRefs.current.length - 1];

    if (!c0 || !cLast) return;

    const r0 = c0.getBoundingClientRect();
    const rLast = cLast.getBoundingClientRect();
    const center0 = r0.top + r0.height / 2;
    const centerLast = rLast.top + rLast.height / 2;

    const totalDistance = centerLast - center0;
    if (totalDistance <= 0) return;

    const rawProgress = (triggerY - center0) / totalDistance;
    const p = Math.min(1, Math.max(0, rawProgress));
    setScrollProgress(p);

    const newActives = circleRefs.current.map((c) => {
      if (!c) return false;
      const r = c.getBoundingClientRect();
      const center = r.top + r.height / 2;
      return triggerY >= center - 20;
    });

    setActiveIndices(newActives);
  }, []);

  useEffect(() => {
    updateMeasurements();
    handleScroll();

    const timer = setTimeout(() => {
      updateMeasurements();
      handleScroll();
    }, 250);

    const onScrollOrResize = () => {
      updateMeasurements();
      handleScroll();
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [updateMeasurements, handleScroll]);

  const currentLineHeight = lineGeometry.totalHeight * scrollProgress;

  return (
    <div ref={containerRef} className="relative pl-2 pr-2 py-5 sm:py-6 z-20">
      {/* 1. Base Dashed Connector Line */}
      <div
        className="absolute w-[2px] border-l-2 border-dashed border-[#DCC5A3] pointer-events-none -translate-x-1/2"
        style={{
          left: `${lineGeometry.centerX}px`,
          top: `${lineGeometry.top}px`,
          height: `${lineGeometry.totalHeight}px`,
        }}
      />

      {/* 2. Active Glowing Line */}
      <div
        className="absolute w-[3.5px] rounded-full pointer-events-none overflow-hidden transition-[height] duration-75 ease-out -translate-x-1/2"
        style={{
          left: `${lineGeometry.centerX}px`,
          top: `${lineGeometry.top}px`,
          height: `${currentLineHeight}px`,
          background:
            "linear-gradient(180deg, #C59A4E 0%, #E5C378 30%, #FFF4D9 65%, #D4AF37 100%)",
          boxShadow:
            "0 0 12px rgba(212, 175, 55, 0.95), 0 0 24px rgba(245, 215, 110, 0.65), 0 0 4px rgba(255, 255, 255, 0.8)",
        }}
      >
        <div
          className="absolute inset-0 w-full animate-timeline-line-beam"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.95) 50%, transparent 100%)",
            backgroundSize: "100% 60px",
          }}
        />
      </div>

      {/* 3. Glowing Spark Head */}
      {scrollProgress > 0 && (
        <div
          className="absolute pointer-events-none z-30 transition-[top] duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${lineGeometry.centerX}px`,
            top: `${lineGeometry.top + currentLineHeight}px`,
          }}
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute w-7 h-7 rounded-full bg-[#D4AF37]/45 blur-sm" />
            <div className="w-4 h-4 rounded-full bg-[#FFFDF6] border-2 border-[#D4AF37] shadow-[0_0_14px_#D4AF37,0_0_24px_rgba(255,230,130,0.9)] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8C5D24]" />
            </div>
          </div>
        </div>
      )}

      {/* 4. Timeline Events List */}
      <div className="space-y-9 sm:space-y-11">
        {engagementTimelineEvents.map((event, index) => {
          const isActive = activeIndices[index] ?? false;

          return (
            <div
              key={event.title}
              className="relative flex items-center gap-4 sm:gap-5 group cursor-default"
            >
              {/* Icon Circle Wrapper */}
              <div className="relative shrink-0">
                <div
                  className={`absolute -inset-2 rounded-full bg-gradient-to-tr from-[#D4AF37]/30 via-[#F3DE9C]/20 to-transparent blur-md transition-opacity duration-500 pointer-events-none ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div
                  ref={(el) => {
                    circleRefs.current[index] = el;
                  }}
                  className={`relative z-10 w-13 h-13 sm:w-15 sm:h-15 rounded-full flex items-center justify-center shrink-0 transition-colors duration-500 overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-br from-[#FFFDF9] via-[#FAF1E3] to-[#F1E0C4] border-2 border-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.35),0_4px_12px_rgba(80,55,30,0.08)]"
                      : "bg-[#EFE3CF] border border-[#DECFB5] shadow-sm group-hover:border-[#C5A880]"
                  }`}
                >
                  <div
                    className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <div
                      className="absolute top-1/2 left-1/2 w-8 h-32 -translate-y-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent animate-timeline-shine pointer-events-none"
                      style={{
                        animationDelay: `${index * 0.65}s`,
                      }}
                    />
                  </div>

                  <div className="relative z-10">
                    {event.renderIcon(isActive)}
                  </div>
                </div>
              </div>

              {/* Event Text Info */}
              <div className="transition-all duration-500">
                <h3
                  className={`font-serif text-lg sm:text-xl font-normal tracking-wide leading-tight transition-colors duration-300 ${
                    isActive ? "text-[#2B1F15] font-medium" : "text-[#3E3024]"
                  }`}
                >
                  {event.title}
                </h3>
                <p
                  className={`text-[12px] sm:text-sm font-sans tracking-wide mt-0.5 transition-colors duration-300 ${
                    isActive ? "text-[#8C5D24] font-medium" : "text-[#7D6856]"
                  }`}
                >
                  {event.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const TOTAL_FRAMES = 52;

const getRingFrameSrc = (index: number) => {
  if (index === 0) {
    return "/cards/demo1/ring-walkthrough/empty-ring-frame.png";
  }
  const padNum = String(index).padStart(3, "0");
  return `/cards/demo1/ring-walkthrough/ezgif-frame-${padNum}.jpg`;
};

export default function ShoaibTasmiyaInvitationPage() {
  const [isOpened, setIsOpened] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const videoTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const cardRef = useRef<HTMLDivElement>(null);
  const floatingRingRef = useRef<HTMLDivElement>(null);
  const stickyFrameRef = useRef<HTMLDivElement>(null);
  const finaleContainerBgRef = useRef<HTMLDivElement>(null);
  const finaleOverlayRef = useRef<HTMLDivElement>(null);
  const finaleRingRef = useRef<HTMLDivElement>(null);
  const finaleTaglineRef = useRef<HTMLParagraphElement>(null);
  const finaleNamesRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const animFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (videoTimeoutRef.current) clearTimeout(videoTimeoutRef.current);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const targetWidth = 1440;
    const targetHeight = 2560;

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  }, []);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      img.src = getRingFrameSrc(i);

      img.onload = () => {
        if (i === 0 && canvasRef.current) {
          drawFrame(0);
        }
      };

      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;
  }, [drawFrame]);

  const handleCompleteReveal = () => {
    if (videoTimeoutRef.current) {
      clearTimeout(videoTimeoutRef.current);
      videoTimeoutRef.current = null;
    }
    setIsVideoPlaying(false);
    setIsOpened(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleOpenInvitation = () => {
    if (isOpened) return;

    setIsVideoPlaying(true);

    if (videoTimeoutRef.current) clearTimeout(videoTimeoutRef.current);
    videoTimeoutRef.current = setTimeout(() => {
      handleCompleteReveal();
    }, 6000);

    if (videoRef.current) {
      try {
        videoRef.current.muted = true;
        videoRef.current.currentTime = 0;
        const playPromise = videoRef.current.play();
        if (playPromise) {
          playPromise.catch((err) => {
            console.warn("Video playback intercepted, opening directly:", err);
            handleCompleteReveal();
          });
        }
      } catch (err) {
        console.warn("Video error, opening directly:", err);
        handleCompleteReveal();
      }
    }
  };

  useEffect(() => {
    if (!isOpened) return;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const stickyFrame = stickyFrameRef.current;
      const frameHeight = stickyFrame ? stickyFrame.offsetHeight : 700;
      const totalScrollableDistance = container.offsetHeight - frameHeight;

      if (totalScrollableDistance <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(
        1,
        Math.max(0, currentScroll / totalScrollableDistance)
      );

      targetProgressRef.current = progress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpened]);

  useEffect(() => {
    if (!isOpened) return;

    let isRunning = true;
    drawFrame(0);

    const tick = () => {
      if (!isRunning) return;

      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        currentProgressRef.current += diff * 0.18;
      } else {
        currentProgressRef.current = targetProgressRef.current;
      }

      const animProgress = Math.min(1, currentProgressRef.current / 0.75);
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(animProgress * (TOTAL_FRAMES - 1)))
      );

      drawFrame(frameIdx);

      const p = currentProgressRef.current;

      if (finaleOverlayRef.current) {
        const bgOpacity = Math.min(1, Math.max(0, (p - 0.7) / 0.1));
        finaleOverlayRef.current.style.opacity = String(bgOpacity);
        finaleOverlayRef.current.style.pointerEvents =
          bgOpacity > 0.5 ? "auto" : "none";
      }

      if (finaleContainerBgRef.current) {
        const bgOpacity = Math.min(1, Math.max(0, (p - 0.7) / 0.1));
        finaleContainerBgRef.current.style.opacity = String(bgOpacity);
      }

      if (finaleRingRef.current) {
        const ringOpacity = Math.min(1, Math.max(0, (p - 0.71) / 0.1));
        const ringScale = 0.94 + 0.06 * ringOpacity;
        finaleRingRef.current.style.opacity = String(ringOpacity);
        finaleRingRef.current.style.transform = `scale(${ringScale})`;
      }

      if (finaleTaglineRef.current) {
        const t1 = Math.min(1, Math.max(0, (p - 0.78) / 0.09));
        finaleTaglineRef.current.style.opacity = String(t1);
        finaleTaglineRef.current.style.transform = `translate3d(0, ${
          (1 - t1) * 16
        }px, 0)`;
      }

      if (finaleNamesRef.current) {
        const t2 = Math.min(1, Math.max(0, (p - 0.85) / 0.09));
        finaleNamesRef.current.style.opacity = String(t2);
        finaleNamesRef.current.style.transform = `translate3d(0, ${
          (1 - t2) * 16
        }px, 0)`;
      }

      if (floatingRingRef.current && cardRef.current && stickyFrameRef.current) {
        const scrollY = window.scrollY || 0;

        const cardRect = cardRef.current.getBoundingClientRect();
        const cardRingCenterX = cardRect.left + cardRect.width * 0.5;
        const cardRingCenterY = cardRect.top + cardRect.height * 0.75;
        const cardRingSize = cardRect.width * 0.32;

        const destRect = stickyFrameRef.current.getBoundingClientRect();
        const destRingCenterX = destRect.left + destRect.width * 0.5;
        const destRingCenterY = destRect.top + destRect.height * 0.483;
        const destRingSize = destRect.width * 0.545;

        const cardHeight = cardRect.height || 1;
        const scrollProgress = Math.min(1, Math.max(0, scrollY / cardHeight));
        const t = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);

        const currentX =
          cardRingCenterX + (destRingCenterX - cardRingCenterX) * t;
        const currentY =
          cardRingCenterY + (destRingCenterY - cardRingCenterY) * t;
        const currentSize = cardRingSize + (destRingSize - cardRingSize) * t;

        let ringOpacity = 1;
        if (scrollProgress >= 1) {
          ringOpacity = Math.max(0, 1 - currentProgressRef.current / 0.04);
        }

        if (containerRef.current) {
          const containerRect = containerRef.current.getBoundingClientRect();
          if (containerRect.bottom <= 0) {
            ringOpacity = 0;
          }
        }

        floatingRingRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0px) translate(-50%, -50%)`;
        floatingRingRef.current.style.width = `${currentSize}px`;
        floatingRingRef.current.style.height = `${currentSize}px`;
        floatingRingRef.current.style.opacity = String(ringOpacity);
      }

      animFrameIdRef.current = requestAnimationFrame(tick);
    };

    animFrameIdRef.current = requestAnimationFrame(tick);

    return () => {
      isRunning = false;
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [isOpened, drawFrame]);

  return (
    <div className="relative min-h-screen bg-[#FBF7F2] text-[#2C2420] overflow-x-clip selection:bg-[#EBDDCB] selection:text-[#2C2420]">
      {/* Subtle paper noise texture */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(#2C2420 0.8px, transparent 0.8px)`,
          backgroundSize: "22px 22px",
        }}
      />

      {/* Fullscreen Cinematic Opening Video Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-[#FAF4ED] transition-opacity duration-700 flex items-center justify-center ${
          isVideoPlaying
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <video
          ref={videoRef}
          src="/cards/demo1/shoaib-tasmiya-intro.mp4"
          playsInline
          muted
          preload="auto"
          onEnded={handleCompleteReveal}
          onError={handleCompleteReveal}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* 1. INITIAL SCREEN: FULLSCREEN INTRO CARD & CENTER HITBOX */}
      {!isOpened && (
        <main
          className="fixed inset-0 z-20 w-full h-[100dvh] overflow-hidden bg-[#FAF4ED] cursor-pointer select-none"
        >
          <div className="relative w-full h-full">
            <Image
              src="/cards/demo1/intro_card.png"
              alt="Engagement Invitation Envelope"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center pointer-events-none"
            />

            {!isVideoPlaying && (
              <button
                type="button"
                onClick={handleOpenInvitation}
                aria-label="Tap to reveal the engagement invitation"
                className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#75421F]"
              >
                <span className="absolute top-[clamp(10%,calc(48%_-_max(17dvh,32vw)),31%)] left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#BB8D61] bg-[#FFF7EE]/95 px-5 py-2 font-serif text-xl font-semibold text-[#60391F] shadow-sm sm:text-2xl">
                  Tap to reveal
                </span>
              </button>
            )}
          </div>
        </main>
      )}

      {/* 2. REVEALED STATE */}
      {isOpened && (
        <div className="relative z-10 w-full animate-in fade-in duration-1000">
          {/* A. REVEALED INVITATION CARD */}
          <section className="relative w-full max-w-[540px] mx-auto select-none bg-[#FAF0E8]">
            <div
              ref={cardRef}
              className="relative w-full aspect-[941/1672] overflow-hidden shadow-[0_15px_45px_rgba(44,36,32,0.08)] sm:rounded-2xl"
            >
              <Image
                src="/cards/demo1/shoaib-tasmiya-section1.jpg"
                alt="Engagement Celebration of Shoaib and Tasmiya"
                width={941}
                height={1672}
                priority
                sizes="(max-width: 540px) 100vw, 540px"
                className="w-full h-auto block"
              />

              {/* Scroll Indicator */}
              <div className="absolute bottom-5 inset-x-0 flex flex-col items-center justify-center text-[#8C7665]/80 pointer-events-none">
                <span className="text-[10px] tracking-[0.25em] uppercase font-sans mb-1 text-[#8C7665]/70">
                  Scroll to explore
                </span>
                <ChevronDown className="w-5 h-5 animate-bounce" />
              </div>
            </div>
          </section>

          {/* Floating Gold Solitaire Ring */}
          <div
            ref={floatingRingRef}
            className="fixed top-0 left-0 z-30 pointer-events-none will-change-transform flex items-center justify-center opacity-0"
            style={{
              display: isOpened ? "flex" : "none",
            }}
          >
            <div className="absolute inset-0 bg-[#E5D2BA]/55 rounded-full blur-xl pointer-events-none" />
            <Image
              src="/cards/demo1/ring/gold-solitaire-engagement-ring-with-pave-shoulders-1.png"
              alt="Gold Solitaire Engagement Ring with Pavé Shoulders"
              width={400}
              height={400}
              priority
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_30px_rgba(110,85,55,0.32)]"
            />
          </div>

          {/* B. SCROLL-BASED RING WALKTHROUGH */}
          <section
            ref={containerRef}
            className="relative w-full bg-[#FAF4ED]"
            style={{
              height: "calc(min(100vw, 540px) * (1672 / 941) * 3.2)",
            }}
          >
            <div
              ref={finaleContainerBgRef}
              className="absolute inset-0 bg-white pointer-events-none opacity-0 z-0"
            />

            <div
              ref={stickyFrameRef}
              className="sticky top-0 w-full max-w-[540px] mx-auto aspect-[941/1672] overflow-hidden flex items-center justify-center bg-[#FAF4ED] shadow-[0_15px_45px_rgba(44,36,32,0.08)] sm:rounded-2xl z-10"
            >
              <canvas
                ref={canvasRef}
                className="w-full h-full object-cover object-center block"
              />

              {/* Finale Overlay: White BG + S & T Monogram Ring + Animated Texts */}
              <div
                ref={finaleOverlayRef}
                className="absolute inset-0 bg-white flex flex-col items-center justify-center px-6 text-center opacity-0 pointer-events-none z-20"
              >
                <div
                  ref={finaleRingRef}
                  className="relative w-72 max-w-[min(100%,40svh)] sm:w-84 md:w-96 aspect-[1448/1086] flex items-center justify-center mb-6 sm:mb-8 -mt-8 sm:-mt-12 will-change-transform"
                >
                  <div className="absolute inset-0 bg-[#E5D2BA]/40 rounded-full blur-3xl pointer-events-none" />
                  <Image
                    src="/cards/demo1/ring/gold-diamond-ring-st-botanical.png"
                    alt="Gold Diamond Ring with S and T Monogram — Shoaib & Tasmiya"
                    width={1448}
                    height={1086}
                    priority
                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_45px_rgba(110,85,55,0.22)] hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <p
                  ref={finaleTaglineRef}
                  className="font-serif italic text-base sm:text-xl md:text-2xl text-[#A68356] tracking-[0.14em] sm:tracking-[0.18em] mb-2 sm:mb-3 will-change-transform opacity-0"
                >
                  Union of hearts
                </p>

                <div ref={finaleNamesRef} className="will-change-transform opacity-0">
                  <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#2C2420] tracking-[0.1em] sm:tracking-[0.14em] font-normal leading-tight uppercase px-4">
                    Shoaib Shaikh{" "}
                    <span className="text-[#A68356] italic font-serif lowercase text-xl sm:text-3xl select-none">
                      &amp;
                    </span>{" "}
                    Tasmiya Bagawan
                  </h2>
                  <p className="mx-auto mt-4 max-w-lg font-serif text-base leading-snug text-[#4A3B2C] sm:text-xl text-pretty">
                    With the blessings of the Almighty and our elders, we joyfully
                    invite you to grace our engagement ceremony and bless us as we
                    begin this beautiful new chapter of our lives.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTIONS BELOW UNION OF HEARTS: PURE WHITE BACKGROUND */}
          <div className="relative w-full bg-white z-10">
            <section className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 bg-white">
              <ScratchReveal>
                <EngagementCountdown date={engagementDate} />
              </ScratchReveal>
              <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-center gap-8 sm:gap-10">
                {/* SCREEN 1: THE EVENTS */}
                <div className="relative w-full max-w-[420px] mx-auto rounded-[2.75rem] border border-[#E3D3BE] shadow-[0_18px_45px_rgba(75,55,35,0.08)] bg-white p-8 sm:p-9 overflow-hidden pt-16">
                  <div className="absolute -top-3 -left-3 w-36 h-36 sm:w-42 sm:h-42 pointer-events-none select-none z-10">
                    <Image
                      src="/cards/demo1/grass/grass-left.png"
                      alt="Botanical Decor"
                      width={200}
                      height={200}
                      className="object-contain opacity-90"
                    />
                  </div>

                  <div className="absolute -bottom-3 -right-3 w-36 h-36 sm:w-42 sm:h-42 pointer-events-none select-none z-10">
                    <Image
                      src="/cards/demo1/grass/grass-right-bottom.png"
                      alt="Botanical Decor"
                      width={200}
                      height={200}
                      className="object-contain opacity-90"
                    />
                  </div>

                  <div className="text-center pt-2 pb-2 relative z-20">
                    <h2 className="font-serif italic text-3xl sm:text-4xl text-[#4A3B2C] font-bold tracking-wide">
                      The Events
                    </h2>
                  </div>

                  <EventsTimeline />

                  <p className="relative z-20 text-center font-serif italic text-base sm:text-lg text-[#7D6856] leading-relaxed mt-4 mb-2 px-2">
                    An evening filled with love, joy and double celebrations!
                  </p>
                </div>

                {/* SCREEN 2: VENUE */}
                <div className="relative w-full max-w-[420px] mx-auto rounded-[2.75rem] border border-[#E3D3BE] shadow-[0_18px_45px_rgba(75,55,35,0.08)] bg-white p-8 sm:p-9 overflow-hidden pt-16">
                  <div className="absolute -top-3 -left-3 w-36 h-36 sm:w-42 sm:h-42 pointer-events-none select-none z-10">
                    <Image
                      src="/cards/demo1/grass/grass-left.png"
                      alt="Botanical Decor"
                      width={200}
                      height={200}
                      className="object-contain opacity-90"
                    />
                  </div>

                  <div className="absolute -bottom-3 -right-3 w-36 h-36 sm:w-42 sm:h-42 pointer-events-none select-none z-10">
                    <Image
                      src="/cards/demo1/grass/grass-right-bottom.png"
                      alt="Botanical Decor"
                      width={200}
                      height={200}
                      className="object-contain opacity-90"
                    />
                  </div>

                  <div className="relative z-20 text-center pt-1">
                    <h2 className="font-serif italic text-3xl sm:text-4xl text-[#4A3B2C] font-bold tracking-wide">
                      Venue
                    </h2>

                    <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_12px_28px_rgba(70,50,30,0.12)] border border-[#E5D7C3] my-4">
                      <Image
                        src="/cards/demo1/wedding-sections/woodrose-belagavi.jpg"
                        alt="Woodrose Hotel Belagavi"
                        fill
                        sizes="(max-width: 640px) 90vw, 380px"
                        className="object-cover"
                      />
                    </div>

                    <div className="mt-4 mb-1">
                      <h3 className="font-serif text-xl sm:text-2xl text-[#3E3024] font-normal tracking-wide">
                        Woodrose Hotel
                      </h3>
                      <p className="text-xs sm:text-[13px] font-sans tracking-wide text-[#7D6856] mt-1.5 leading-relaxed">
                        RS No. 46,47, KIADB, Industrial area, Kakati, Belagavi, Karnataka 591113
                      </p>

                      <div className="mt-5 mb-2">
                        <a
                          href="https://maps.app.goo.gl/9Uf84nkx6ZygQ3Q38?g_st=aw"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-[#C5A880] bg-white hover:bg-[#F0E4D2] text-[#4A3B2C] text-xs font-sans tracking-wider shadow-sm transition-all duration-300 active:scale-95"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#8C4B33]" />
                          <span>View on Google Maps</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Closing Family Sign-off */}
              <div className="max-w-md mx-auto text-center mt-14 sm:mt-16 pt-6 border-t border-[#E3D3BE]/70">
                <p className="font-serif text-xl sm:text-2xl text-[#2C2420] tracking-[0.1em] font-normal uppercase text-balance">
                  From Shaikh and Bagawan Family
                </p>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
