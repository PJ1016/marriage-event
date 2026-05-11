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
  'rgba(201,169,110,0.6)',
  'rgba(255,200,150,0.5)',
  'rgba(255,180,180,0.45)',
  'rgba(255,220,180,0.5)',
  'rgba(220,160,120,0.4)',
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
  // Petal shape using bezier curves
  ctx.moveTo(0, -petal.size);
  ctx.bezierCurveTo(
    petal.size * 0.8, -petal.size * 0.5,
    petal.size * 0.8, petal.size * 0.5,
    0, petal.size
  );
  ctx.bezierCurveTo(
    -petal.size * 0.8, petal.size * 0.5,
    -petal.size * 0.8, -petal.size * 0.5,
    0, -petal.size
  );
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
