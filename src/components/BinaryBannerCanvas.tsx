import { useEffect, useRef } from "react";

type Cell = {
  x: number;
  y: number;
  base: number;
  phase: number;
  initialType: number;
  size: number;
};

const BASE_RADIUS = 128.7;
const SHAPE_RADIUS = BASE_RADIUS * 1.3;
const DIGIT_RADIUS = BASE_RADIUS * 4;
const MIN_SCALE = 0.18;
const MAX_SHAPE_SCALE = 0.8 * 0.85;
const SHAPE_SPEED = 0.001333333;
const GRID_SHADES = Array.from({ length: 103 }, (_, index) => {
  const channel = 26 + index; // 10% to 50% white.
  return `rgb(${channel} ${channel} ${channel})`;
});

function smooth(a: number, b: number, t: number) {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Rasterize both digits once per scale instead of shaping text for every cell.
const STEPS = 32;
const TILE = 20;
function digitAtlas(font: string) {
  const atlas = document.createElement("canvas");
  atlas.width = TILE * (STEPS + 1);
  atlas.height = TILE * 2;
  const ctx = atlas.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = font;
  for (let i = 1; i <= STEPS; i++) {
    const scale = i / STEPS;
    ctx.fillStyle = GRID_SHADES[Math.round(scale * 102)];
    for (let digit = 0; digit <= 1; digit++) {
      ctx.setTransform(2 * scale, 0, 0, 2 * scale, (i + 0.5) * TILE, (digit + 0.5) * TILE);
      ctx.fillText(String(digit), 0, 0);
    }
  }
  return atlas;
}

function drawShape(ctx: CanvasRenderingContext2D, type: number, size: number) {
  ctx.beginPath();
  if (type === 0) {
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.87, size * 0.68);
    ctx.lineTo(-size * 0.87, size * 0.68);
    ctx.closePath();
  } else if (type === 1) {
    ctx.arc(0, 0, size * 0.78, 0, Math.PI * 2);
  } else {
    ctx.rect(-size * 0.74, -size * 0.74, size * 1.48, size * 1.48);
  }
  ctx.fill();
}

export function BinaryBannerCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    const frameElement = stage?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !stage || !frameElement || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hoverEnabled = window.matchMedia(
      "(min-width: 701px) and (hover: hover) and (pointer: fine)",
    );
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let cells: Cell[] = [];
    let frame = 0;
    let edgeFrame = 0;
    let edgePointer: PointerEvent;
    let edgeStrength = 0;
    let atlas: HTMLCanvasElement;
    let density = 0;
    let visible = true;
    const fontFamily = getComputedStyle(canvas).fontFamily;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (!hoverEnabled.matches || !rect.width || !rect.height) return;
      if (rect.width === width && rect.height === height && density === dpr) return;
      if (!atlas || width < 600 !== rect.width < 600) {
        atlas = digitAtlas(`500 ${rect.width < 600 ? 6 : 7}px ${fontFamily}`);
      }
      width = rect.width;
      height = rect.height;
      density = dpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cellWidth = width < 600 ? 11.5 : 14.5;
      const cellHeight = width < 600 ? 13.5 : 16.5;
      const columns = Math.ceil(width / cellWidth) + 2;
      const rows = Math.ceil(height / cellHeight) + 1;
      const originX = (width - (columns - 1) * cellWidth) / 2;
      const originY = (height - (rows - 1) * cellHeight) / 2;
      cells = [];
      for (let y = 0; y < rows; y++) {
        const rowOffset = (y % 2) * cellWidth * 0.5;
        for (let x = 0; x < columns; x++) {
          const id = y * columns + x;
          cells.push({
            x: x * cellWidth + originX - cellWidth / 2 + rowOffset,
            y: y * cellHeight + originY - cellHeight / 2,
            base: hash(id * 3.1) > 0.5 ? 1 : 0,
            phase: hash(id * 7.73) * Math.PI * 2,
            initialType: Math.floor(hash(id * 11.2) * 3),
            size: Math.min(cellWidth, cellHeight) * 0.546,
          });
        }
      }
      draw(0);
    };

    const draw = (now: number) => {
      if (!pointer.active) return;
      const { left, top } = stage.getBoundingClientRect();
      const pointerX = pointer.x - left;
      const pointerY = pointer.y - top;
      ctx.clearRect(0, 0, width, height);
      const time = reducedMotion ? 0 : now;
      for (const cell of cells) {
        const dx = pointerX - cell.x;
        const dy = pointerY - cell.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared >= DIGIT_RADIUS * DIGIT_RADIUS) continue;
        const distance = Math.sqrt(distanceSquared);
        const digitScale = 1 - smooth(0, DIGIT_RADIUS, distance);
        const influence = !reducedMotion ? 1 - smooth(18, SHAPE_RADIUS, distance) : 0;

        const step = Math.round(digitScale * STEPS);
        if (step && influence < 0.995) {
          const flip = Math.sin(time * 0.0032 + cell.phase * 1.7) > 0.88;
          const digit = flip ? 1 - cell.base : cell.base;
          if (influence) ctx.globalAlpha = 1 - influence;
          ctx.drawImage(
            atlas,
            step * TILE,
            digit * TILE,
            TILE,
            TILE,
            cell.x - TILE / 4,
            cell.y - TILE / 4,
            TILE / 2,
            TILE / 2,
          );
          if (influence) ctx.globalAlpha = 1;
        }
        if (distance >= SHAPE_RADIUS) continue;

        const shapeIndex = Math.floor((((time * SHAPE_SPEED + cell.phase * 2.5) % 3) + 3) % 3);
        const type = (cell.initialType + shapeIndex) % 3;
        const falloff = Math.pow(1 - Math.min(1, distance / SHAPE_RADIUS), 1.7);
        const scale = cell.size * (MIN_SCALE + (MAX_SHAPE_SCALE - MIN_SCALE) * falloff);
        ctx.save();
        ctx.translate(cell.x, cell.y);
        ctx.fillStyle = GRID_SHADES[Math.round(falloff * 102)];
        drawShape(ctx, type, scale);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    let lastDraw = 0;
    let moved = false;
    const tick = (now: number) => {
      frame = 0;
      if (!visible || !pointer.active) return;
      // Follow input at display speed, but slow down when only digits are changing.
      if (moved || now - lastDraw >= 33) {
        draw(now);
        lastDraw = now;
        moved = false;
      }
      if (!reducedMotion) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!visible || !hoverEnabled.matches || !pointer.active || frame) return;
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (!hoverEnabled.matches || event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      moved = true;
      start();
    };
    const paintEdge = () => {
      edgeFrame = 0;
      const { left, bottom, width } = stage.getBoundingClientRect();
      const x = edgePointer.clientX - left;
      const edgeX = Math.max(0, Math.min(width, x));
      const strength = 1 - smooth(0, 250, Math.hypot(x - edgeX, edgePointer.clientY - bottom));
      if (strength) frameElement.style.setProperty("--edge-x", `${edgeX}px`);
      if (strength !== edgeStrength)
        frameElement.style.setProperty("--edge-strength", String(strength));
      edgeStrength = strength;
    };
    const moveEdge = (event: PointerEvent) => {
      if (!visible || !hoverEnabled.matches || event.pointerType !== "mouse") return;
      edgePointer = event;
      if (!edgeFrame) edgeFrame = requestAnimationFrame(paintEdge);
    };
    const leave = () => {
      pointer.active = false;
      cancelAnimationFrame(frame);
      frame = 0;
      ctx.clearRect(0, 0, width, height);
    };
    const clearEdge = () => {
      cancelAnimationFrame(edgeFrame);
      edgeFrame = 0;
      if (edgeStrength) frameElement.style.removeProperty("--edge-strength");
      edgeStrength = 0;
    };
    const onHoverChange = () => {
      if (hoverEnabled.matches) resize();
      else {
        leave();
        clearEdge();
      }
    };
    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        leave();
        clearEdge();
      }
    });
    resizeObserver.observe(stage);
    visibilityObserver.observe(stage);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", move);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointercancel", leave);
    window.addEventListener("pointermove", moveEdge, { passive: true });
    window.addEventListener("blur", clearEdge);
    document.documentElement.addEventListener("pointerleave", clearEdge);
    window.addEventListener("blur", leave);
    hoverEnabled.addEventListener("change", onHoverChange);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      clearEdge();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", leave);
      window.removeEventListener("pointermove", moveEdge);
      window.removeEventListener("blur", clearEdge);
      document.documentElement.removeEventListener("pointerleave", clearEdge);
      window.removeEventListener("blur", leave);
      hoverEnabled.removeEventListener("change", onHoverChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full font-mono"
    />
  );
}
