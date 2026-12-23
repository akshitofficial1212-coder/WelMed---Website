import React, { useEffect, useRef } from "react";
import { audioManager } from "./audio";

export interface PhysicsParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  type: "leaf" | "petal" | "thread" | "cotton" | "gem";
  rotation: number;
  vRot: number;
  color: string;
  opacity: number;
  points?: { x: number; y: number }[]; // for threads
}

interface PhysicsCanvasProps {
  palette?: "matcha" | "saffron" | "indigo" | "terracotta";
  interactive?: boolean;
}

export const PhysicsCanvas: React.FC<PhysicsCanvasProps> = ({
  palette = "terracotta",
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PhysicsParticle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; px: number; py: number; isDown: boolean; grabbedId: number | null }>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    isDown: false,
    grabbedId: null,
  });
  const animationFrameId = useRef<number | null>(null);

  const getColorsForPalette = () => {
    switch (palette) {
      case "matcha":
        return ["#4A6B53", "#7A9E7E", "#2B4B34", "#E8EFE9", "#A4C2A5"];
      case "saffron":
        return ["#D97706", "#B45309", "#F59E0B", "#FDE68A", "#78350F"];
      case "indigo":
        return ["#3B82F6", "#1D4ED8", "#6366F1", "#818CF8", "#1E1B4B"];
      case "terracotta":
      default:
        return ["#8B2020", "#A83232", "#4A6B53", "#FAF2DD", "#2B2320"];
    }
  };

  const spawnParticles = (width: number, height: number, count: number = 24) => {
    const colors = getColorsForPalette();
    const types: PhysicsParticle["type"][] = ["leaf", "petal", "thread", "cotton", "gem"];
    const newParticles: PhysicsParticle[] = [];

    for (let i = 0; i < count; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const radius = type === "thread" ? 18 : type === "cotton" ? 16 : 12 + Math.random() * 8;
      
      let points;
      if (type === "thread") {
        points = [
          { x: 0, y: 0 },
          { x: (Math.random() - 0.5) * 20, y: 10 + Math.random() * 10 },
          { x: (Math.random() - 0.5) * 30, y: 25 + Math.random() * 15 },
        ];
      }

      newParticles.push({
        id: Math.random() + Date.now(),
        x: Math.random() * width,
        y: Math.random() * (height * 0.7),
        vx: (Math.random() - 0.5) * 1.5,
        vy: Math.random() * 0.8 + 0.2,
        radius,
        type,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.04,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.35 + Math.random() * 0.45,
        points,
      });
    }
    particlesRef.current = newParticles;
  };

  const spawnBurst = (x: number, y: number, count: number = 6) => {
    const colors = getColorsForPalette();
    const types: PhysicsParticle["type"][] = ["leaf", "petal", "gem"];
    
    for (let i = 0; i < count; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const speed = 2 + Math.random() * 4;

      particlesRef.current.push({
        id: Math.random() + Date.now(),
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        radius: 10 + Math.random() * 8,
        type,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.7,
      });
    }

    audioManager.playChime(undefined, 0.8);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    spawnParticles(width, height, 22);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Mouse wake & interaction
    const handleMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const dx = mouse.x - mouse.px;
      const dy = mouse.y - mouse.py;
      const mouseSpeed = Math.sqrt(dx * dx + dy * dy);

      // Aerodynamic wake push on nearby particles
      if (mouseSpeed > 3) {
        particlesRef.current.forEach((p) => {
          const distSq = (p.x - mouse.x) ** 2 + (p.y - mouse.y) ** 2;
          if (distSq < 120 * 120) {
            const dist = Math.sqrt(distSq) || 1;
            const force = (1 - dist / 120) * 0.8;
            p.vx += (dx / mouseSpeed) * force * 3;
            p.vy += (dy / mouseSpeed) * force * 3;
          }
        });
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      mouseRef.current.isDown = true;
      spawnBurst(e.clientX, e.clientY, 5);
    };

    const handleMouseUp = () => {
      mouseRef.current.isDown = false;
      mouseRef.current.grabbedId = null;
    };

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mouseup", handleMouseUp);
    }

    // Physics Animation Loop
    let time = 0;
    const gravity = 0.04;
    const windBase = 0.02;

    const render = () => {
      time += 0.015;
      const wind = Math.sin(time * 0.5) * 0.15 + windBase;

      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Apply forces
        p.vx += wind * 0.1;
        p.vy += gravity * (p.type === "cotton" ? 0.3 : p.type === "leaf" ? 0.7 : 1);
        p.rotation += p.vRot;

        // Air drag
        p.vx *= 0.985;
        p.vy *= 0.985;

        // Leaf fluttering sway
        if (p.type === "leaf" || p.type === "petal") {
          p.vx += Math.sin(time * 2 + p.id) * 0.08;
        }

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wall collisions / wrapping
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        if (p.y > height + 20) {
          // Soft bounce or respawn at top
          p.y = -20;
          p.x = Math.random() * width;
          p.vy = Math.random() * 0.5 + 0.2;
        }

        // Draw particle based on type
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;

        if (p.type === "leaf") {
          // Botanical Leaf
          ctx.beginPath();
          ctx.ellipse(0, 0, p.radius * 1.4, p.radius * 0.7, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(-p.radius * 1.3, 0);
          ctx.lineTo(p.radius * 1.3, 0);
          ctx.strokeStyle = "rgba(255,255,255,0.4)";
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (p.type === "petal") {
          // Petal
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI);
          ctx.lineTo(0, -p.radius * 1.5);
          ctx.closePath();
          ctx.fillStyle = p.color;
          ctx.fill();
        } else if (p.type === "cotton") {
          // Soft Cotton Puff
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.radius * 0.4, -p.radius * 0.3, p.radius * 0.7, 0, Math.PI * 2);
          ctx.arc(-p.radius * 0.4, p.radius * 0.3, p.radius * 0.7, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.3)";
          ctx.fill();
        } else if (p.type === "gem") {
          // Diamond Gem
          ctx.beginPath();
          ctx.moveTo(0, -p.radius);
          ctx.lineTo(p.radius, 0);
          ctx.lineTo(0, p.radius);
          ctx.lineTo(-p.radius, 0);
          ctx.closePath();
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.6)";
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (p.type === "thread" && p.points) {
          // Khadi Thread
          ctx.beginPath();
          ctx.moveTo(p.points[0].x, p.points[0].y);
          for (let pt = 1; pt < p.points.length; pt++) {
            ctx.lineTo(p.points[pt].x, p.points[pt].y);
          }
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        ctx.restore();
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener("resize", handleResize);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mousedown", handleMouseDown);
        window.removeEventListener("mouseup", handleMouseUp);
      }
    };
  }, [palette, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
