"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

export default function ScratchReveal({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stroke = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const [revealed, setRevealed] = useState(false);

  useLayoutEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const width = 400, height = 200;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    // 1. Royal Metallic Gold Foil Gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#E8CF94");
    gradient.addColorStop(0.2, "#DFB76C");
    gradient.addColorStop(0.45, "#FFF5D6");
    gradient.addColorStop(0.7, "#D4AF37");
    gradient.addColorStop(0.88, "#B8892E");
    gradient.addColorStop(1, "#8A611B");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Diagonal Specular Sheen
    const sheen = ctx.createLinearGradient(0, 0, width * 0.85, height * 0.85);
    sheen.addColorStop(0, "rgba(255, 255, 255, 0.4)");
    sheen.addColorStop(0.5, "rgba(255, 255, 255, 0.08)");
    sheen.addColorStop(1, "rgba(70, 35, 10, 0.2)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // 3. Subtle Golden Sparkle Specks
    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    for (let i = 0; i < 50; i++) {
      const sx = (i * 67 + 19) % width;
      const sy = (i * 89 + 31) % height;
      ctx.fillRect(sx, sy, 1.8, 1.8);
    }

    // 4. Hairline Frame
    ctx.strokeStyle = "rgba(100, 60, 20, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(4, 4, width - 8, height - 8);

    ctx.textAlign = "center";
    ctx.fillStyle = "#583213";
    ctx.font = "400 41px " + getComputedStyle(canvas).fontFamily;
    ctx.fillText("Scratch to Reveal", 200, 101, 360);
    ctx.font = "14px Georgia, serif";
    ctx.letterSpacing = "2px";
    ctx.fillText("DATE & COUNTDOWN", 200, 136);
  }, []);

  function scratch(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || revealed) return;
    const button = event.currentTarget;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left) * 400 / rect.width;
    const y = (event.clientY - rect.top) * 200 / rect.height;
    if (event.type === "pointerdown") {
      button.setPointerCapture(event.pointerId);
      stroke.current = { x, y, moved: false };
    }
    const prev = stroke.current;
    if (!prev || !button.hasPointerCapture(event.pointerId)) return;
    const distance = Math.hypot(x - prev.x, y - prev.y);
    if (distance < 4) return;
    stroke.current = { x, y, moved: true };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 52;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(x, y);
    ctx.stroke();

    // Sample the foil on a grid so repeated strokes count only once.
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let erased = 0;
    for (let row = 5; row < canvas.height; row += 10) {
      for (let col = 5; col < canvas.width; col += 10) {
        if (pixels[4 * (row * canvas.width + col) + 3] < 128) erased++;
      }
    }
    if (erased >= 0.4 * canvas.width * canvas.height / 100) setRevealed(true);
  }

  return (
    <div className="relative mx-auto mb-12 max-w-[420px] overflow-hidden rounded-2xl bg-[#FFFBF5] shadow-[0_8px_26px_#805B351C] ring-1 ring-[#DCC5A3]">
      <div aria-hidden={!revealed} className="grid min-h-[200px] items-center px-2 py-6">
        {children}
      </div>
      <button
        type="button"
        disabled={revealed}
        aria-label="Tap or scratch to reveal the engagement date and countdown"
        onPointerDown={scratch}
        onPointerMove={scratch}
        onClick={(event) => {
          if (event.detail === 0 || !stroke.current?.moved) setRevealed(true);
        }}
        className={`absolute inset-0 touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:-outline-offset-4 motion-safe:transition-opacity duration-500 ${revealed ? "pointer-events-none opacity-0" : ""}`}
      >
        <canvas ref={canvasRef} width={800} height={400} className="block h-full w-full font-brush" />
      </button>
    </div>
  );
}
