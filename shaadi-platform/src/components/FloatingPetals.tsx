import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
}

const COLORS = [
  'rgba(255, 191, 0, 0.7)',  // Amber Marigold
  'rgba(255, 140, 0, 0.6)',  // Dark Orange
  'rgba(255, 215, 0, 0.7)',  // Gold
  'rgba(255, 69, 0, 0.5)',   // Orange Red
  'rgba(255, 165, 0, 0.6)',  // Orange
];

function createPetal(canvasWidth: number): Petal {
  return {
    x: Math.random() * canvasWidth,
    y: -20,
    size: Math.random() * 10 + 5,
    speedY: Math.random() * 1.2 + 0.4,
    speedX: (Math.random() - 0.5) * 0.8,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 2,
    opacity: Math.random() * 0.6 + 0.3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, petal: Petal) {
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate((petal.rotation * Math.PI) / 180);
  ctx.globalAlpha = petal.opacity;
  ctx.fillStyle = petal.color;
  ctx.beginPath();
  // Ruffled Marigold shape
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI * 2) / 6;
    const r = petal.size * (1 + Math.sin(i * 2) * 0.2);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.quadraticCurveTo(0, 0, x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function FloatingPetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed initial petals spread across the screen
    petalsRef.current = Array.from({ length: 30 }, () => {
      const p = createPetal(canvas.width);
      p.y = Math.random() * canvas.height; // start spread out
      return p;
    });

    let lastSpawn = 0;
    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn new petal every ~600ms
      if (time - lastSpawn > 600) {
        petalsRef.current.push(createPetal(canvas.width));
        lastSpawn = time;
      }

      petalsRef.current = petalsRef.current.filter((p) => p.y < canvas.height + 30);

      for (const petal of petalsRef.current) {
        petal.y += petal.speedY;
        petal.x += petal.speedX + Math.sin(petal.y * 0.02) * 0.4;
        petal.rotation += petal.rotationSpeed;
        drawPetal(ctx, petal);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    />
  );
}
