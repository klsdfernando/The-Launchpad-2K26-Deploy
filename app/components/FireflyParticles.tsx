"use client";

import React, { useEffect, useRef } from 'react';

interface FireflyProps {
  /** Number of fireflies to render. Defaults to 50. */
  count?: number;
  /** Primary glow color (Hex or RGB). Defaults to a yellowish-green. */
  color?: string;
}

// Particle representation
class Firefly {
  x: number;
  y: number;
  size: number;
  angle: number;
  speed: number;
  alpha: number;
  alphaDelta: number;
  color: string;

  constructor(canvasWidth: number, canvasHeight: number, color: string) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.size = Math.random() * 2 + 1; // Size between 1px and 3px
    this.angle = Math.random() * 2 * Math.PI;
    this.speed = Math.random() * 0.5 + 0.1; // Slow, meandering speed
    this.alpha = Math.random(); // Starting opacity
    this.alphaDelta = (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1); // Blinking speed
    this.color = color;
  }

  update(canvasWidth: number, canvasHeight: number) {
    // Meandering movement (change angle slightly over time)
    this.angle += (Math.random() - 0.5) * 0.2;
    
    // Move particle
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;

    // Wrap around screen edges
    if (this.x < 0) this.x = canvasWidth;
    if (this.x > canvasWidth) this.x = 0;
    if (this.y < 0) this.y = canvasHeight;
    if (this.y > canvasHeight) this.y = 0;

    // Blinking effect
    this.alpha += this.alphaDelta;
    if (this.alpha <= 0.1 || this.alpha >= 1) {
      this.alphaDelta *= -1; // Reverse fade direction when hitting min/max opacity
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(164, 0, 255, ${this.alpha})`; // Tailwind yellow-300
    
    // The Glow Effect
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.fill();
  }
}

const FireflyParticles: React.FC<FireflyProps> = ({ 
  count = 60, 
  color = '#d9f99d' // Tailwind lime-200
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let fireflies: Firefly[] = [];

    // Handle high DPI displays for crisp rendering
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    const init = () => {
      setCanvasSize();
      fireflies = Array.from({ length: count }, () => 
        new Firefly(window.innerWidth, window.innerHeight, color)
      );
    };

    const animate = () => {
      // Clear previous frame
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Update and draw each firefly
      fireflies.forEach((firefly) => {
        firefly.update(window.innerWidth, window.innerHeight);
        firefly.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Initialize and start loop
    init();
    animate();

    // Handle window resize
    window.addEventListener('resize', init);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count, color]);

  return (
    <canvas
      ref={canvasRef}
      // Tailwind classes keep it fixed behind your content, passing clicks through
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
};

export default FireflyParticles;