/**
 * Canvas-based confetti particle system.
 * Lightweight, no external dependencies.
 * Returns a cleanup function to cancel the animation loop.
 */

export interface ConfettiOptions {
  colors?: string[];
  particleCount?: number;
  duration?: number; // ms
}

const DEFAULT_COLORS = [
  "#ff6b9d",
  "#ffd1dc",
  "#e84580",
  "#d4a574",
  "#f5deb3",
  "#ff9a9e",
  "#fecfef",
  "#ffffff",
];

export function launchConfetti(
  canvas: HTMLCanvasElement,
  options: ConfettiOptions = {}
): () => void {
  const {
    colors = DEFAULT_COLORS,
    particleCount = 150,
    duration = 3000,
  } = options;

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const context = ctx;

  const particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    color: string;
    size: number;
    rotation: number;
    rotationSpeed: number;
    opacity: number;
    shape: "heart" | "circle" | "square";
  }> = [];

  for (let i = 0; i < particleCount; i++) {
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5);
    const speed = 4 + Math.random() * 8;
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 100,
      y: canvas.height * 0.7,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 4 + Math.random() * 8,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
      shape: Math.random() < 0.3 ? "heart" : Math.random() < 0.5 ? "square" : "circle",
    });
  }

  const startTime = performance.now();
  let rafId = 0;

  function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 15, size / 15);
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.bezierCurveTo(-5, -15, -20, -10, -20, 0);
    ctx.bezierCurveTo(-20, 10, 0, 18, 0, 22);
    ctx.bezierCurveTo(0, 18, 20, 10, 20, 0);
    ctx.bezierCurveTo(20, -10, 5, -15, 0, -5);
    ctx.closePath();
    ctx.restore();
  }

  function frame(now: number) {
    const elapsed = now - startTime;
    const progress = elapsed / duration;

    if (progress >= 1) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      p.vx *= 0.99;
      p.rotation += p.rotationSpeed;
      p.opacity = Math.max(0, 1 - progress * 1.2);

      if (p.opacity <= 0) continue;

      context.save();
      context.globalAlpha = p.opacity;
      context.translate(p.x, p.y);
      context.rotate((p.rotation * Math.PI) / 180);
      context.fillStyle = p.color;

      if (p.shape === "heart") {
        drawHeart(context, 0, 0, p.size);
        context.fill();
      } else if (p.shape === "square") {
        context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        context.beginPath();
        context.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    }

    rafId = requestAnimationFrame(frame);
  }

  rafId = requestAnimationFrame(frame);

  return () => cancelAnimationFrame(rafId);
}
