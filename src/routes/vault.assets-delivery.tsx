import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Plus, Download, ExternalLink, X, PenLine } from "lucide-react";
import { requireVaultToken } from "@/lib/supabase-client";
import {
  colorCodes,
  portal,
  adminEndpoint,
  type Brand,
  type Card,
  type Format,
} from "@/lib/delivery";
export const Route = createFileRoute("/vault/assets-delivery")({ component: Delivery });
async function request(path = "", body?: FormData) {
  const response = await fetch(adminEndpoint + path, {
    method: body ? "POST" : "GET",
    body,
    headers: { Authorization: "Bearer " + (await requireVaultToken()) },
  });
  if (!response.ok)
    throw new Error((await response.json().catch(() => null))?.error || "Delivery request failed.");
  return response;
}
function Preview({ brand, id }: { brand: string; id: string }) {
  const [src, set] = useState("");
  useEffect(() => {
    let active = true,
      url = "";
    request("?brand=" + brand + "&file=" + id)
      .then((r) => r.blob())
      .then((b) => {
        if (active) {
          url = URL.createObjectURL(b);
          set(url);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [brand, id]);
  return src ? <img src={src} className="size-full object-contain" alt="" /> : null;
}
const input =
  "block w-full mt-2 rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white text-sm";
const upload =
  "block mt-2 w-full min-w-0 text-xs text-neutral-300 file:mr-3 file:rounded-lg file:bg-white/10 file:px-3 file:py-2 file:text-white";
const panel = "min-w-0 rounded-2xl border border-white/10 bg-[#151515] p-5 space-y-5";
const secondary = "vault-secondary-button";
const primary = "vault-primary-button";
type Editor = { type: "brand" | "card"; card?: Card; create?: boolean };
function Delivery() {
  const [brands, setBrands] = useState<Brand[]>();
  const [selected, select] = useState("");
  const [editor, edit] = useState<Editor>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const brand = brands?.find((b) => b.id === selected);
  useEffect(() => {
    let active = true;
    request()
      .then((r) => r.json())
      .then(({ brands }) => {
        if (active) {
          setBrands(brands);
          select(brands[0]?.id || "");
        }
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, []);
  function open(next?: Editor) {
    edit(next);
    setError("");
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const action = data.get("action");
    if (
      String(action).startsWith("delete") &&
      !confirm(
        action === "delete-brand"
          ? "Delete this brand and all its files permanently?"
          : "Delete this card and its files permanently?",
      )
    )
      return;
    if (brand && !editor?.create) {
      data.set("brand", brand.id);
      data.set("version", String(brand.version));
    }
    setBusy(true);
    setError("");
    try {
      const invoice = data.get("invoice");
      if (invoice instanceof File && invoice.size) {
        if (invoice.size > 100 * 1024 * 1024) throw new Error("Choose a PDF smaller than 100 MB.");
        const { invoicePreview } = await import("@/lib/invoice-preview");
        data.set("preview", await invoicePreview(invoice), "invoice.png");
      }
      const result = await (await request("", data)).json();
      setBrands(result.brands);
      select(action === "delete-brand" ? result.brands[0]?.id || "" : result.id);
      open();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }
  async function download(f: Format) {
    try {
      const blob = await (await request("?brand=" + selected + "&file=" + f.id)).blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = f.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } catch {
      setError("Could not download file.");
    }
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-4 items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Assets Delivery</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Private brand pages and original client files
          </p>
        </div>
        <a href={portal} target="_blank" rel="noreferrer" className={secondary}>
          Client login <ExternalLink size={16} />
        </a>
      </div>
      {error && (
        <p role="alert" className="text-red-300">
          {error}
        </p>
      )}
      {!brands ? (
        !error && <p>Loading brands…</p>
      ) : (
        <fieldset disabled={busy} className="grid min-w-0 gap-5 md:grid-cols-[245px_minmax(0,1fr)]">
          <aside className={panel + " self-start"}>
            <button
              disabled={!!editor}
              className={primary + " w-full"}
              onClick={() => open({ type: "brand", create: true })}
            >
              <Plus size={16} />
              New brand
            </button>
            <div className="space-y-1">
              {brands.map((b) => (
                <button
                  key={b.id}
                  disabled={!!editor}
                  onClick={() => {
                    select(b.id);
                    open();
                  }}
                  aria-pressed={selected === b.id}
                  className="flex w-full items-center justify-between gap-2 px-4 py-2 text-sm aria-pressed:bg-[#2ce3c0]/10 aria-pressed:text-[#2ce3c0]"
                >
                  <span className="truncate">{b.name}</span>
                  <span>{b.cards.length}</span>
                </button>
              ))}
            </div>
          </aside>
          <section className="min-w-0 space-y-5" key={selected}>
            {editor ? (
              <>
                <form onSubmit={submit} className={panel}>
                  <input type="hidden" name="action" value={editor.type} />
                  <h2 className="text-xl font-semibold">
                    {editor.type === "brand"
                      ? editor.create
                        ? "Create brand page"
                        : "Edit brand page"
                      : editor.card
                        ? "Edit card"
                        : "New asset card"}
                  </h2>
                  {editor.type === "brand" ? (
                    <BrandFields brand={editor.create ? undefined : brand} />
                  ) : (
                    <CardFields card={editor.card} />
                  )}
                  <p className="text-xs text-neutral-400">
                    Up to 100 MB per save. Changes are visible to the client immediately.
                  </p>
                  <div className="flex justify-end gap-2">
                    <button type="button" className={secondary} onClick={() => open()}>
                      Cancel
                    </button>
                    <button className={primary}>
                      {busy ? "Saving…" : editor.type === "brand" ? "Save brand" : "Save card"}
                    </button>
                  </div>
                </form>
                {((editor.type === "brand" && !editor.create) || editor.card) && (
                  <form onSubmit={submit}>
                    <input type="hidden" name="action" value={"delete-" + editor.type} />
                    <input type="hidden" name="card" value={editor.card?.id || ""} />
                    <button className="text-sm text-red-300">Delete {editor.type}</button>
                  </form>
                )}
              </>
            ) : brand ? (
              <>
                <div className={panel + " flex flex-wrap items-center gap-4 space-y-0!"}>
                  <div className="h-16 w-24">
                    <Preview brand={selected} id={brand.logo} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-xl">{brand.name}</h2>
                    <p className="truncate text-neutral-400">{brand.username}</p>
                  </div>
                  <button className={secondary} onClick={() => open({ type: "brand" })}>
                    Edit brand
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <h3>Asset cards ({brand.cards.length})</h3>
                  <button className={primary} onClick={() => open({ type: "card" })}>
                    <Plus size={16} />
                    Add card
                  </button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {brand.cards.map((c) => (
                    <article key={c.id} className={panel}>
                      {c.hex && (
                        <div className="h-40 rounded-xl" style={{ backgroundColor: c.hex }} />
                      )}
                      {c.preview && (
                        <div className="h-40 bg-neutral-100 p-4 rounded-xl">
                          <Preview brand={brand.id} id={c.preview} />
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="break-all">{c.title}</h4>
                        <button
                          aria-label={"Edit " + c.title}
                          onClick={() => open({ type: "card", card: c })}
                          className="vault-icon-button shrink-0"
                        >
                          <PenLine size={16} />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {c.hex && c.title !== c.hex && (
                          <span className="text-sm text-neutral-300">{c.hex}</span>
                        )}
                        {c.formats.map((f) => (
                          <button
                            key={f.id}
                            title={f.name}
                            className={secondary + " break-all"}
                            onClick={() => download(f)}
                          >
                            <Download size={14} />
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className={panel}>
                <h2>Create your first brand page</h2>
                <p className="text-sm text-neutral-400">
                  Choose New brand to set up a client login and upload a logo.
                </p>
              </div>
            )}
          </section>
        </fieldset>
      )}
    </div>
  );
}
function BrandFields({ brand }: { brand?: Brand }) {
  return (
    <>
      <label className="block">
        Brand name
        <input className={input} name="name" required maxLength={100} defaultValue={brand?.name} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          Username
          <input
            className={input}
            name="username"
            required
            maxLength={80}
            autoComplete="off"
            defaultValue={brand?.username}
          />
        </label>
        <label>
          {brand ? "New password" : "Password"}
          <input
            name="password"
            className={input}
            type="password"
            autoComplete="new-password"
            placeholder={brand ? "Leave blank to keep current" : "At least 10 characters"}
            minLength={10}
            maxLength={256}
            required={!brand}
          />
        </label>
      </div>
      <label className="block">
        {brand ? "Replace logo" : "Brand logo"}
        <input
          name="logo"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className={upload}
          required={!brand}
        />
      </label>
      <p className="text-xs text-neutral-400">
        Use a JPG, PNG or WebP that works on a dark background. Changing credentials signs out the
        client.
      </p>
    </>
  );
}
function CardFields({ card }: { card?: Card }) {
  const [mode, choose] = useState<NonNullable<Card["mode"]>>(card?.mode || "files");
  const [hex, setHex] = useState(card?.hex || "");
  const raw = hex.trim().replace(/^#/, "").toUpperCase();
  const normalized =
    "#" +
    (raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw);
  const valid = /^#[A-F0-9]{6}$/.test(normalized);
  const [rows, set] = useState(
    () => card?.formats || ["JPG", "PNG", "PDF"].map((label) => ({ id: label, name: "", label })),
  );
  return (
    <>
      <input type="hidden" name="card" value={card?.id || ""} />
      <input type="hidden" name="mode" value={mode} />
      {!card && (
        <div
          role="group"
          aria-label="Card type"
          className="grid grid-cols-3 rounded-full bg-black/50 p-1"
        >
          {(["files", "color", "invoice"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => choose(value)}
              className="capitalize text-sm font-semibold text-neutral-400 aria-pressed:bg-[#2ce3c0] aria-pressed:text-black"
            >
              {value}
            </button>
          ))}
        </div>
      )}
      <label className="block">
        Card title {mode === "color" && "(optional)"}
        <input
          className={input}
          required={mode !== "color"}
          maxLength={100}
          name="title"
          defaultValue={card?.title}
          placeholder={
            mode === "color"
              ? "Primary color"
              : mode === "invoice"
                ? "Invoice 001"
                : "Logomark - Secondary color"
          }
        />
      </label>
      {mode === "color" ? (
        <>
          <label className="block">
            HEX code
            <input
              required
              name="hex"
              className={input}
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              placeholder="#2CE3C0"
              maxLength={7}
              pattern="#?([a-fA-F0-9]{3}|[a-fA-F0-9]{6})"
            />
          </label>
          {valid && (
            <>
              <div className="h-40 rounded-xl" style={{ backgroundColor: normalized }} />
              <div className="flex flex-wrap gap-4 text-sm">
                {Object.entries(colorCodes(normalized)).map(([label, value]) => (
                  <span key={label}>
                    {label} {value}
                  </span>
                ))}
              </div>
            </>
          )}
        </>
      ) : mode === "invoice" ? (
        <label className="block">
          {card ? "Replace PDF (optional)" : "Invoice PDF"}
          <input
            className={upload}
            type="file"
            name="invoice"
            accept="application/pdf,.pdf"
            required={!card}
          />
          <span className="block text-sm text-neutral-400 mt-2">
            {card?.formats[0]?.name} The first page becomes the preview.
          </span>
        </label>
      ) : (
        <>
          <label className="block">
            {card?.preview ? "Replace preview" : "Preview image (optional)"}
            <input
              className={upload}
              type="file"
              name="preview"
              accept="image/png,image/jpeg,image/webp"
            />
          </label>
          <div className="space-y-3">
            <h3>Download buttons</h3>
            <p className="text-sm text-neutral-400">
              Name each button and choose its file. Empty uploads are skipped. Existing files are
              kept unless replaced or removed.
            </p>
            <input type="hidden" name="count" value={rows.length} />
            {rows.map((r, i) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-2"
              >
                <input type="hidden" name={"id" + i} value={r.name ? r.id : ""} />
                <input
                  aria-label={"Button name " + (i + 1)}
                  className={input + " max-w-32"}
                  name={"label" + i}
                  defaultValue={r.label}
                  maxLength={32}
                  placeholder="Format"
                />
                <div className="min-w-0 flex-1 basis-44">
                  {r.name && <p className="text-xs truncate">{r.name}</p>}
                  <input
                    type="file"
                    aria-label={"Download file " + (i + 1)}
                    className={upload}
                    name={"file" + i}
                  />
                </div>
                <button
                  type="button"
                  className="vault-icon-button"
                  aria-label={"Remove format " + (i + 1)}
                  onClick={() => set(rows.filter((row) => row !== r))}
                >
                  <X size={15} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className={secondary}
              disabled={rows.length >= 100}
              onClick={() => set([...rows, { id: crypto.randomUUID(), label: "", name: "" }])}
            >
              + Add format
            </button>
          </div>
        </>
      )}
    </>
  );
}
