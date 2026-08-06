"use client";

import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
};

const DOT_SPACING = 28;
const DOT_RADIUS = 1.2;
const INTERACTION_RADIUS = 120;
const MAX_MOVEMENT = 7;

export default function DotBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;

    if (!canvas || !parent) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;
    let dots: Dot[] = [];

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const createDots = () => {
      dots = [];

      for (let y = DOT_SPACING / 2; y < height; y += DOT_SPACING) {
        for (let x = DOT_SPACING / 2; x < width; x += DOT_SPACING) {
          dots.push({ x, y });
        }
      }
    };

    const resizeCanvas = () => {
      const bounds = parent.getBoundingClientRect();
      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = bounds.width;
      height = bounds.height;

      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
      );

      createDots();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      dots.forEach((dot) => {
        let offsetX = 0;
        let offsetY = 0;
        let opacity = 0.35;
        let radius = DOT_RADIUS;

        if (mouse.active) {
          const differenceX = dot.x - mouse.x;
          const differenceY = dot.y - mouse.y;
          const distance = Math.hypot(differenceX, differenceY);

          if (distance < INTERACTION_RADIUS && distance > 0) {
            const influence = 1 - distance / INTERACTION_RADIUS;
            const force = influence * MAX_MOVEMENT;

            offsetX = (differenceX / distance) * force;
            offsetY = (differenceY / distance) * force;

            opacity = 0.35 + influence * 0.45;
            radius = DOT_RADIUS + influence * 0.8;
          }
        }

        context.beginPath();
        context.arc(
          dot.x + offsetX,
          dot.y + offsetY,
          radius,
          0,
          Math.PI * 2
        );

        context.fillStyle = `rgba(37, 99, 235, ${opacity})`;
        context.fill();
      });

      animationFrameId = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = parent.getBoundingClientRect();

      mouse.x = event.clientX - bounds.left;
      mouse.y = event.clientY - bounds.top;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resizeObserver = new ResizeObserver(resizeCanvas);

    resizeObserver.observe(parent);
    resizeCanvas();

    parent.addEventListener("pointermove", handlePointerMove);
    parent.addEventListener("pointerleave", handlePointerLeave);

    if (reducedMotion) {
      draw();
      window.cancelAnimationFrame(animationFrameId);
    } else {
      draw();
    }

    return () => {
      resizeObserver.disconnect();

      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);

      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 -z-10 h-full w-full"
    />
  );
}