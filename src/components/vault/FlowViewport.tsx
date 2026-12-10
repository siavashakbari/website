import { useEffect, useRef, useState, type ReactNode } from "react";
import { Maximize, Minus, Plus } from "lucide-react";
import { button } from "./ProjectManagementFields";

const initialView = { x: 0, y: 0, scale: 1 };
const zoomLimit = (scale: number) => Math.max(0.03, Math.min(3, scale));

export function FlowViewport({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const spaceHeld = useRef(false);
  const [panning, setPanning] = useState(false);
  const [view, setView] = useState(initialView);

  function zoom(factor: number, x: number, y: number) {
    setView((current) => {
      const scale = zoomLimit(current.scale * factor);
      const ratio = scale / current.scale;
      return { x: x - (x - current.x) * ratio, y: y - (y - current.y) * ratio, scale };
    });
  }

  useEffect(() => {
    const element = viewport.current!;
    function onWheel(event: WheelEvent) {
      event.preventDefault();
      const bounds = element.getBoundingClientRect();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      const delta = event.deltaY * unit;
      zoom(
        Math.exp(-Math.max(-250, Math.min(250, delta)) * 0.0025),
        event.clientX - bounds.left,
        event.clientY - bounds.top,
      );
    }
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  function zoomFromCenter(factor: number) {
    const element = viewport.current;
    if (element) zoom(factor, element.clientWidth / 2, element.clientHeight / 2);
  }

  function fit() {
    const element = viewport.current;
    if (!element) return;
    const scale = zoomLimit(
      Math.min(1, element.clientWidth / width, element.clientHeight / height),
    );
    setView({
      x: Math.max(0, (element.clientWidth - width * scale) / 2),
      y: Math.max(0, (element.clientHeight - height * scale) / 2),
      scale,
    });
  }

  function stopPan(id: number) {
    if (drag.current?.id !== id) return;
    drag.current = null;
    setPanning(false);
  }

  return (
    <div className="relative min-w-0 bg-[#101010]">
      <div
        ref={viewport}
        role="region"
        aria-label="Project flow diagram"
        aria-describedby="flow-viewport-controls"
        tabIndex={0}
        className={`relative h-[65vh] min-h-56 touch-none select-none overflow-clip focus-visible:outline focus-visible:outline-inset focus-visible:outline-[#2CE3C0] ${panning ? "cursor-grabbing" : "cursor-grab"}`}
        style={{
          backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
          backgroundSize: `${16 * view.scale}px ${16 * view.scale}px`,
          backgroundPosition: `${view.x}px ${view.y}px`,
        }}
        onPointerDown={(event) => {
          if (drag.current || (event.button !== 0 && event.button !== 1)) return;
          if (
            event.button === 0 &&
            !spaceHeld.current &&
            (event.target as Element).closest("button")
          )
            return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          setPanning(true);
        }}
        onPointerMove={(event) => {
          const pointer = drag.current;
          if (pointer?.id !== event.pointerId) return;
          const dx = event.clientX - pointer.x;
          const dy = event.clientY - pointer.y;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }));
        }}
        onPointerUp={(event) => stopPan(event.pointerId)}
        onPointerCancel={(event) => stopPan(event.pointerId)}
        onLostPointerCapture={(event) => stopPan(event.pointerId)}
        onFocus={(event) => {
          if (event.target === event.currentTarget || !event.target.matches(":focus-visible"))
            return;
          const frame = event.currentTarget.getBoundingClientRect();
          const node = event.target.getBoundingClientRect();
          const dx =
            node.left < frame.left ? frame.left - node.left : Math.min(0, frame.right - node.right);
          const dy =
            node.top < frame.top ? frame.top - node.top : Math.min(0, frame.bottom - node.bottom);
          if (dx || dy)
            setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }));
        }}
        onBlur={() => {
          spaceHeld.current = false;
        }}
        onKeyUp={(event) => {
          if (event.key === " ") spaceHeld.current = false;
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          switch (event.key) {
            case " ":
              spaceHeld.current = true;
              break;
            case "+":
            case "=":
              zoomFromCenter(1.2);
              break;
            case "-":
              zoomFromCenter(1 / 1.2);
              break;
            case "0":
              fit();
              break;
            case "ArrowLeft":
            case "ArrowRight":
            case "ArrowUp":
            case "ArrowDown": {
              const dx = event.key === "ArrowLeft" ? 48 : event.key === "ArrowRight" ? -48 : 0;
              const dy = event.key === "ArrowUp" ? 48 : event.key === "ArrowDown" ? -48 : 0;
              setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }));
              break;
            }
            default:
              return;
          }
          event.preventDefault();
        }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width,
            height,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
        >
          {children}
        </div>
      </div>
      <div id="flow-viewport-controls" className="sr-only">
        Drag the background or use the arrow keys to pan. Scroll or press plus and minus to zoom.
        Press zero to fit.
      </div>
      <div
        role="group"
        aria-label="Flow zoom controls"
        className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-[#171717] p-1 shadow-lg"
      >
        <button
          type="button"
          className={button}
          aria-label="Zoom out"
          title="Zoom out"
          onClick={() => zoomFromCenter(1 / 1.2)}
        >
          <Minus size={16} />
        </button>
        <span className="min-w-11 text-center text-xs tabular-nums text-neutral-300">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          type="button"
          className={button}
          aria-label="Zoom in"
          title="Zoom in"
          onClick={() => zoomFromCenter(1.2)}
        >
          <Plus size={16} />
        </button>
        <button
          type="button"
          className={button}
          aria-label="Fit flow to window"
          title="Fit flow to window"
          onClick={fit}
        >
          <Maximize size={16} />
        </button>
      </div>
    </div>
  );
}
