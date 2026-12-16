import { memo, useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Ellipsis, GripVertical, X } from "lucide-react";
import { galleryForEditor, saveGalleryOrder, type VaultPageItem } from "@/lib/vault-store";
import { moveGalleryItem } from "@/lib/gallery-order";
import { useResolvedMediaSrc } from "@/lib/local-media-db";
import { retryContentSave, waitForPublishedContentSave } from "@/lib/published-store";
import { VaultVideoPreview } from "./VaultVideoPreview";

type Item = ReturnType<typeof galleryForEditor>["items"][number];

const Thumbnail = memo(function Thumbnail({ item }: { item: Item }) {
  const src = useResolvedMediaSrc(item.src);
  if (!src) return <span className="text-sm text-neutral-300">{item.title}</span>;
  return item.video ? (
    <VaultVideoPreview src={src} />
  ) : (
    <img
      loading="lazy"
      decoding="async"
      draggable={false}
      src={src}
      alt=""
      className="size-full object-cover"
    />
  );
});

export default function ArrangeMedia({
  page,
  onClose,
}: {
  page: VaultPageItem;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [initial] = useState(() => galleryForEditor(page.id));
  const [items, setItems] = useState(initial.items);
  const [menu, setMenu] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const submitted = useRef(false);
  const cancelDrag = useRef<(() => void) | null>(null);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => {
      cancelDrag.current?.();
      element.close();
    };
  }, []);

  const move = useCallback((item: Item, from: number, to: number) => {
    setMenu(null);
    if (from === to) return;
    setItems((current) => moveGalleryItem(current, current.indexOf(item), to));
    setNotice(item.title + " moved to " + (to + 1));
    requestAnimationFrame(() => grid.current?.children[to]?.scrollIntoView({ block: "nearest" }));
  }, []);

  const startDrag = useCallback(
    (event: PointerEvent<HTMLButtonElement>, item: Item) => {
      if (cancelDrag.current || !event.isPrimary || event.button !== 0 || items.length < 2) return;
      setMenu(null);
      const button = event.currentTarget;
      const list = grid.current!;
      const source = button.closest<HTMLElement>("[data-position]")!;
      const rect = button.getBoundingClientRect();
      const id = event.pointerId;
      button.setPointerCapture(id);
      let x = event.clientX,
        y = event.clientY;
      let frame = 0;
      let target: HTMLElement | null = null;
      let ghost: HTMLElement | undefined;

      function highlight() {
        const tile =
          document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-position]") ?? null;
        if (target !== tile) {
          target?.removeAttribute("data-drop");
          target = tile;
          target?.setAttribute("data-drop", "");
        }
      }

      function paint() {
        frame = 0;
        if (!ghost) return;
        const bounds = list.getBoundingClientRect();
        const delta = y < bounds.top + 44 ? -12 : y > bounds.bottom - 44 ? 12 : 0;
        if (delta) list.scrollTop += delta;
        ghost.style.transform =
          "translate3d(" + (x - rect.width / 2) + "px," + (y - rect.height / 2) + "px,0)";
        highlight();
        if (delta) frame = requestAnimationFrame(paint);
      }

      function drag(e: globalThis.PointerEvent) {
        if (e.pointerId !== id) return;
        x = e.clientX;
        y = e.clientY;
        if (!ghost) {
          if (Math.hypot(x - event.clientX, y - event.clientY) < 5) return;
          ghost = button.cloneNode(true) as HTMLElement;
          ghost.setAttribute("aria-hidden", "true");
          ghost.tabIndex = -1;
          ghost.style.cssText =
            "position:fixed;left:0;top:0;z-index:10;pointer-events:none;opacity:.85;width:" +
            rect.width +
            "px;height:" +
            rect.height +
            "px";
          dialog.current!.append(ghost);
          source.style.opacity = "0.35";
        }
        if (!frame) frame = requestAnimationFrame(paint);
      }

      function cleanup() {
        cancelAnimationFrame(frame);
        ghost?.remove();
        source.style.opacity = "";
        target?.removeAttribute("data-drop");
        button.removeEventListener("pointermove", drag);
        button.removeEventListener("pointerup", drop);
        button.removeEventListener("lostpointercapture", cleanup);
        if (button.hasPointerCapture(id)) button.releasePointerCapture(id);
        cancelDrag.current = null;
      }

      function drop(e: globalThis.PointerEvent) {
        if (e.pointerId !== id) return;
        x = e.clientX;
        y = e.clientY;
        highlight();
        cleanup();
        if (ghost && target)
          move(item, Number(source.dataset.position), Number(target.dataset.position));
      }
      cancelDrag.current = cleanup;
      button.addEventListener("pointermove", drag);
      button.addEventListener("pointerup", drop);
      button.addEventListener("lostpointercapture", cleanup);
    },
    [items.length, move],
  );

  async function save() {
    if (saving) return;
    if (items.every((item, i) => item.key === initial.items[i].key)) return onClose();
    setSaving(true);
    setError("");
    try {
      if (submitted.current) await retryContentSave();
      else {
        saveGalleryOrder(
          page.id,
          initial,
          items.map((item) => item.key),
        );
        submitted.current = true;
      }
      await waitForPublishedContentSave();
      onClose();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save this order.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      data-vault-modal=""
      aria-labelledby="arrange-title"
      dir="ltr"
      className="fixed inset-0 m-auto w-[97vw] max-w-none h-[96dvh] max-h-none rounded-2xl border border-white/15 bg-[#111] text-white backdrop:bg-black/80 open:flex open:flex-col"
      onCancel={(event) => {
        event.preventDefault();
        if (cancelDrag.current) cancelDrag.current();
        else if (menu) setMenu(null);
        else if (!saving) onClose();
      }}
      onPointerDown={(event) => {
        if (!(event.target as Element).closest("[data-actions]")) setMenu(null);
      }}
    >
      <header className="flex items-start gap-4 border-b border-white/10 px-4 py-3">
        <div className="min-w-0 flex-1">
          <h2 id="arrange-title" className="text-lg font-semibold">
            Arrange {initial.field === "childOrder" ? "project cards" : "media"} · {page.name} (
            {items.length})
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Drag a thumbnail, edit its position, or use the menu to move it first or last.
          </p>
        </div>
        <button
          type="button"
          className="vault-icon-button"
          disabled={saving}
          onClick={onClose}
          aria-label="Close arrangement"
        >
          <X />
        </button>
      </header>
      <div
        ref={grid}
        inert={saving || submitted.current}
        className="vault-arrange-grid flex-1 min-h-0 overflow-y-auto overscroll-contain grid gap-2 p-2 sm:p-3"
      >
        {items.length === 0 && (
          <p className="col-span-full py-10 text-center text-neutral-400">
            No visible media on this page.
          </p>
        )}
        {items.map((item, index) => (
          <ArrangeTile
            key={item.key}
            item={item}
            index={index}
            count={items.length}
            expanded={menu === item.key}
            setMenu={setMenu}
            setNotice={setNotice}
            move={move}
            startDrag={startDrag}
          />
        ))}
      </div>
      <footer className="flex flex-wrap items-center gap-2 px-4 py-2 border-t border-white/10">
        <p role="status" className="flex-1 basis-40 text-sm text-neutral-300">
          {error ||
            notice ||
            (initial.field === "mediaOrder"
              ? "New uploads appear first."
              : "This page displays project covers.")}
        </p>
        <button
          type="button"
          className="vault-secondary-button"
          disabled={saving}
          onClick={onClose}
        >
          {submitted.current ? "Close" : "Cancel"}
        </button>
        <button
          type="button"
          className="vault-primary-button disabled:opacity-50"
          disabled={saving || items.length < 2}
          onClick={save}
        >
          {saving ? "Saving..." : submitted.current ? "Retry save" : "Save Order"}
        </button>
      </footer>
    </dialog>
  );
}

const ArrangeTile = memo(function ArrangeTile({
  item,
  index,
  count,
  expanded,
  setMenu,
  setNotice,
  move,
  startDrag,
}: {
  item: Item;
  index: number;
  count: number;
  expanded: boolean;
  setMenu: (key: string | null) => void;
  setNotice: (notice: string) => void;
  move: (item: Item, from: number, to: number) => void;
  startDrag: (event: PointerEvent<HTMLButtonElement>, item: Item) => void;
}) {
  return (
    <div
      data-position={index}
      className="relative min-w-0 rounded-xl bg-[#1d1d1d] border border-white/10 p-1.5 data-drop:ring-2 data-drop:ring-[#2ce3c0]"
    >
      <button
        type="button"
        className="vault-media-tile relative block w-full aspect-[4/3] overflow-hidden rounded-lg bg-black touch-none select-none cursor-grab active:cursor-grabbing"
        onPointerDown={(event) => startDrag(event, item)}
        onContextMenu={(event) => {
          event.preventDefault();
          setMenu(item.key);
        }}
        onClick={(event) => {
          if (event.detail === 0) setMenu(item.key);
        }}
        aria-label={"Move " + item.title}
      >
        <Thumbnail item={item} />
        <GripVertical className="absolute left-1 top-1 rounded bg-black/60 text-white" size={22} />
      </button>
      <div className="flex items-center justify-between gap-1 mt-1" data-actions="">
        <input
          key={index}
          type="number"
          inputMode="numeric"
          min={1}
          max={count}
          defaultValue={index + 1}
          aria-label={"Position of " + item.title}
          onFocus={(event) => event.target.select()}
          onClick={(event) => event.currentTarget.select()}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.currentTarget.value = String(index + 1);
              event.currentTarget.blur();
            } else if (event.key === "Enter") {
              event.preventDefault();
              event.currentTarget.blur();
            }
          }}
          onBlur={(event) => {
            const position = event.target.valueAsNumber;
            event.target.value = String(index + 1);
            if (!Number.isInteger(position) || position < 1 || position > count) {
              setNotice("Enter a position between 1 and " + count + ".");
              return;
            }
            move(item, index, position - 1);
          }}
          className="min-w-0 w-16 bg-black/50 text-center text-sm font-mono text-[#2ce3c0]"
        />
        <button
          type="button"
          aria-label={"Options for " + item.title}
          aria-expanded={expanded}
          className="vault-icon-button shrink-0"
          onClick={() => setMenu(expanded ? null : item.key)}
        >
          <Ellipsis />
        </button>
        {expanded && (
          <div className="absolute inset-x-1 bottom-16 z-10 rounded-xl border border-white/15 bg-[#202020] p-1 shadow-xl">
            <button
              type="button"
              disabled={!index}
              className="w-full text-sm hover:bg-white/10 disabled:opacity-40"
              onClick={() => move(item, index, 0)}
            >
              Move to first
            </button>
            <button
              type="button"
              disabled={index === count - 1}
              className="w-full text-sm hover:bg-white/10 disabled:opacity-40"
              onClick={() => move(item, index, count - 1)}
            >
              Move to last
            </button>
          </div>
        )}
      </div>
      <p className="truncate px-1 py-1 text-xs text-neutral-300" title={item.title}>
        {item.title}
      </p>
    </div>
  );
});
