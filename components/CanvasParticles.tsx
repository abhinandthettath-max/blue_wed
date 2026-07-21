"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type ParticleVariant = "gold" | "petals" | "dust";

type CanvasParticlesProps = {
  variant?: ParticleVariant;
  className?: string;
  density?: number;
  intensity?: number;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  spin: number;
  rotation: number;
};

function createParticle(width: number, height: number, variant: ParticleVariant): Particle {
  const isPetal = variant === "petals";
  const isDust = variant === "dust";

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * (isPetal ? 0.22 : 0.08),
    vy: isPetal ? 0.26 + Math.random() * 0.48 : isDust ? 0.035 + Math.random() * 0.06 : -0.04 + Math.random() * 0.08,
    size: isPetal ? 5 + Math.random() * 12 : isDust ? 1.4 + Math.random() * 3.2 : 1.2 + Math.random() * 4.8,
    alpha: isPetal ? 0.3 + Math.random() * 0.46 : 0.22 + Math.random() * 0.78,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * (isPetal ? 0.022 : 0.012),
    rotation: Math.random() * Math.PI * 2,
  };
}

export function CanvasParticles({
  variant = "gold",
  density = 1,
  intensity = 1,
  className,
}: CanvasParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      return;
    }

    let frame = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let animationFrame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const base = variant === "petals" ? 0.000035 : variant === "dust" ? 0.0001 : 0.000085;
      const targetCount = Math.min(variant === "petals" ? 80 : 210, Math.max(32, Math.floor(area * base * density)));
      particles = Array.from({ length: targetCount }, () => createParticle(width, height, variant));
    };

    const drawGold = (particle: Particle, twinkle: number) => {
      const radius = particle.size * (0.65 + twinkle * 0.55);
      const gradient = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, radius * 3.2);
      gradient.addColorStop(0, `rgba(255, 245, 188, ${particle.alpha})`);
      gradient.addColorStop(0.42, `rgba(222, 179, 76, ${particle.alpha * 0.38})`);
      gradient.addColorStop(1, "rgba(222, 179, 76, 0)");

      context.fillStyle = gradient;
      context.beginPath();
      context.arc(particle.x, particle.y, radius * 3.2, 0, Math.PI * 2);
      context.fill();
    };

    const drawPetal = (particle: Particle) => {
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.scale(1, 0.56);
      context.fillStyle = `rgba(248, 192, 205, ${particle.alpha})`;
      context.beginPath();
      context.ellipse(0, 0, particle.size * 0.68, particle.size, 0, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = `rgba(255, 244, 229, ${particle.alpha * 0.42})`;
      context.lineWidth = 0.45;
      context.stroke();
      context.restore();
    };

    const render = () => {
      frame += 1;
      context.clearRect(0, 0, width, height);

      const boost = intensityRef.current;
      particles.forEach((particle) => {
        const wave = Math.sin(frame * 0.008 + particle.phase);
        const twinkle = (Math.sin(frame * 0.035 + particle.phase) + 1) / 2;

        particle.x += (particle.vx + wave * 0.08) * boost;
        particle.y += particle.vy * boost;
        particle.rotation += particle.spin * boost;

        if (particle.x < -30) {
          particle.x = width + 30;
        }
        if (particle.x > width + 30) {
          particle.x = -30;
        }

        if (variant === "gold" && particle.y < -30) {
          particle.y = height + 30;
        }
        if (particle.y > height + 40) {
          particle.y = -40;
          particle.x = Math.random() * width;
        }

        if (variant === "petals") {
          drawPetal(particle);
        } else {
          drawGold(particle, twinkle);
        }
      });

      animationFrame = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [density, variant]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
