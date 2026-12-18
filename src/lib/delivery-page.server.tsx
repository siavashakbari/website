import { Fragment } from "react";
import { House } from "lucide-react";
import { Logo } from "../components/Logo";
import { renderToStaticMarkup } from "react-dom/server";
import { current, file, login, logout } from "./delivery-store.server";
import { createHash } from "node:crypto";
import { clientCards, colorCodes, downloadNotice, portal, type Brand } from "./delivery";
const cardScript = `document.addEventListener("click",async event=>{
 const invoice=event.target.closest("a[data-invoice]");
 if(invoice && !event.metaKey && !event.ctrlKey && !event.shiftKey){
   event.preventDefault();
   if(invoice.ariaBusy==="true")return;
   invoice.ariaBusy="true";
   const label=invoice.textContent;
   invoice.textContent="Downloading...";
   try{
     const response=await fetch(invoice.href,{headers:{"Accept":"application/pdf"}});
     if(response.status!==200 || !response.headers.get("Content-Type")?.startsWith("application/pdf"))throw new Error();
     const file=await response.blob();
     if(!file.size)throw new Error();
     const link=document.createElement("a");
     link.download=invoice.download;
     link.href=URL.createObjectURL(file);
     link.click();
     setTimeout(()=>URL.revokeObjectURL(link.href),60000);
   }catch{location.assign(invoice.href)}
   finally{invoice.ariaBusy="false";invoice.textContent=label}
   return;
 }
 const button=event.target.closest("button[data-code]");
 if(!button)return;
 const value=button.dataset.code;
 try{
 await navigator.clipboard.writeText(value);
 button.textContent="Copied";
 clearTimeout(button.timer);
 button.timer=setTimeout(()=>button.textContent=button.dataset.label,1200);
 }catch{window.prompt("Copy this color code",value)}
});`;
const scriptHash = createHash("sha256").update(cardScript).digest("base64");
const css = `
.wordmark{width:min(38vw,211px);height:auto;min-width:0}
header form{display:flex;align-items:center;gap:10px;flex-shrink:0}
header button{min-height:44px}
.home{display:grid;place-items:center;width:44px;height:44px;padding:0}
.divider{grid-column:1/-1;display:flex;align-items:center;gap:16px;margin:0;color:#ddd;font:600 13px/1.5 monospace;letter-spacing:.12em;text-transform:uppercase}
.divider::after{content:"";flex:1;height:1px;background:#ffffff30}
.divider:not(:first-child){margin-top:24px}
*{box-sizing:border-box}body{margin:0;background:#0b0c0d;color:#fafafa;font:15px/1.5 Arial,sans-serif;min-height:100svh}body,main{display:flex;flex-direction:column}main{flex:1;width:min(1140px,92%);margin:auto}header,footer,.row{display:flex;align-items:center;justify-content:space-between;gap:14px}header,footer{padding:21px 4%;border-bottom:1px solid #ffffff20}footer{border:0;border-top:1px solid #ffffff20;color:#aaa;font-size:12px;margin-top:48px}small{font:600 11px/1.5 monospace;letter-spacing:.14em;text-transform:uppercase}small{color:#36e6c3}h1{font-size:clamp(28px,4vw,40px);letter-spacing:-.045em;line-height:1.12;margin:14px 0}p{color:#aaa;margin:0 0 24px}button,a,input{font:inherit;color:inherit;border:1px solid #ffffff30;background:transparent;padding:10px 18px;border-radius:32px;text-decoration:none}a,button{cursor:pointer;font-size:13px;font-weight:bold}a:hover,button:hover,:focus-visible{border-color:#36e6c3;color:#36e6c3}input{display:block;width:100%;margin:7px 0 18px;border-radius:10px;background:#0c0d0e;padding:14px}label{font-size:13px}.login,article{background:#151618;border:1px solid #ffffff18;border-radius:20px;overflow:hidden}.login{margin:auto;width:min(100%,416px);padding:clamp(22px,4vw,36px)}.login button{background:#36e6c3;color:#071812;width:100%;padding:14px;margin-top:6px;font-size:15px}main:has(.login){padding-top:48px}.hero{text-align:center;padding:52px 0 38px}.hero img{width:min(360px,80%);height:150px;object-fit:contain;display:block;margin:auto auto 28px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:18px}article{display:flex;flex-direction:column}article img{width:100%;height:230px;object-fit:contain;padding:32px;background:#eee}h3{font-size:18px;margin:20px;overflow-wrap:anywhere}h1,a{overflow-wrap:anywhere}.row{margin:auto 20px 20px;justify-content:start;flex-wrap:wrap;gap:8px}.error{color:#ffb6aa}.row a:after{content:" ↓";color:#36e6c3}header span{font-size:13px;color:#bbb}
`;
function page(brand?: Brand, error = false) {
  const image = (id: string) => portal + "?file=" + id;
  return (
    "<!doctype html>" +
    renderToStaticMarkup(
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Assets Delivery · Siavash Akbari</title>
          <style>{css}</style>
        </head>
        <body>
          <header>
            <Logo className="wordmark" />
            {brand ? (
              <form action={portal} method="post">
                <a className="home" href="/" aria-label="Home" title="Home">
                  <House size={24} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <button name="logout" value="yes">
                  Sign out
                </button>
              </form>
            ) : (
              <span>Client access</span>
            )}
          </header>
          <main>
            {brand ? (
              <>
                <div className="hero">
                  <img src={image(brand.logo)} alt={brand.name + " logo"} />
                  <small>Visual identity</small>
                  <h1>{brand.name}</h1>
                </div>
                <div className="grid">
                  {clientCards(brand.cards).map((c, index, cards) => (
                    <Fragment key={c.id}>
                      {(index === 0 ||
                        (cards[index - 1].mode ?? "files") !== (c.mode ?? "files")) && (
                        <h2 className="divider">
                          {
                            { files: "Files", color: "Colors", invoice: "Invoices" }[
                              c.mode ?? "files"
                            ]
                          }
                        </h2>
                      )}
                      <article>
                        {c.hex && <div style={{ backgroundColor: c.hex, height: 230 }} />}
                        {c.preview && <img loading="lazy" src={image(c.preview)} alt="" />}
                        <h3>{c.title}</h3>
                        <div className="row">
                          {c.hex &&
                            Object.entries(colorCodes(c.hex)).map(([label, value]) => (
                              <button
                                key={label}
                                data-code={value}
                                data-label={label}
                                title={value}
                                aria-live="polite"
                              >
                                {label}
                              </button>
                            ))}
                          {c.formats.map((f) => (
                            <a
                              key={f.id}
                              href={image(f.id)}
                              download={f.name}
                              data-invoice={c.mode === "invoice" ? "" : undefined}
                              title={f.name}
                            >
                              {f.label}
                            </a>
                          ))}
                        </div>
                      </article>
                    </Fragment>
                  ))}
                </div>
                {!brand.cards.length && <p>Your files will appear here when available.</p>}
              </>
            ) : (
              <form className="login" method="post" action={portal}>
                <small>Client portal</small>
                <h1>Assets Delivery</h1>
                <p>Sign in to download your brand files.</p>
                {error && (
                  <p role="alert" className="error">
                    Unable to sign in. Check your details or try again in a minute.
                  </p>
                )}
                <label>
                  Username
                  <input name="username" required autoComplete="username" maxLength={80} />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    name="password"
                    required
                    autoComplete="current-password"
                    maxLength={256}
                  />
                </label>
                <button>Sign in</button>
              </form>
            )}
          </main>
          <footer>Siavash Akbari Creative Studio</footer>
          {brand?.cards.some((c) => c.hex || c.mode === "invoice") && (
            <script dangerouslySetInnerHTML={{ __html: cardScript }} />
          )}
        </body>
      </html>,
    )
  );
}
export async function serveDelivery(request: Request) {
  try {
    return await handleDelivery(request);
  } catch (error) {
    console.error(
      "Assets Delivery request failed",
      error instanceof Error ? error.message : "unknown",
    );
    return new Response("Assets Delivery is temporarily unavailable. Please try again later.", {
      status: 503,
      headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
    });
  }
}

async function handleDelivery(request: Request) {
  const url = new URL(request.url);
  const token =
    request.headers.get("cookie")?.match(/(?:^|; *)delivery_session=([a-f0-9]{64})/)?.[1] || "";
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex, nofollow",
    "Referrer-Policy": "same-origin",
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy":
      "default-src 'none'; script-src 'sha256-" +
      scriptHash +
      "'; connect-src 'self'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'",
  });
  if (request.method === "POST") {
    // The reverse proxy may pass an internal HTTP URL to the app.
    const origin = request.headers.get("origin");
    const publicOrigin =
      origin === "https://www.siavashakbari.ir" || origin === "https://siavashakbari.ir";
    if (
      (!publicOrigin && origin !== url.origin) ||
      !request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") ||
      Number(request.headers.get("content-length")) > 5000
    )
      return new Response(null, { status: 403 });
    const data = await request.formData();
    const leaving = data.has("logout");
    const next = leaving
      ? ""
      : await login(String(data.get("username") || ""), String(data.get("password") || ""));
    if (!leaving && !next) return new Response(page(undefined, true), { headers, status: 401 });
    if (token) logout(token);
    headers.set("location", portal);
    headers.set(
      "set-cookie",
      "delivery_session=" +
        next +
        "; HttpOnly; SameSite=Lax; Path=" +
        portal +
        "; Max-Age=" +
        (leaving ? 0 : 86400) +
        (publicOrigin || url.protocol === "https:" ? "; Secure" : ""),
    );
    return new Response(null, { status: 303, headers });
  }
  const brand = token ? current(token) : undefined;
  const id = url.searchParams.get("file");
  if (id) {
    const response = brand && (await file(brand.id, id));
    if (!response) return new Response("File unavailable", { status: 404, headers });
    const notice = request.method === "GET" && brand && downloadNotice(brand, id);
    if (notice) {
      void import("./project-management-telegram.server")
        .then(({ notifyDeliveryDownload }) => notifyDeliveryDownload(notice))
        .catch(() => console.warn("Assets Delivery Telegram notification failed"));
    }
    if (
      request.headers.get("accept") === "application/pdf" &&
      response.headers.get("content-type") === "application/pdf"
    ) {
      response.headers.delete("Content-Disposition");
    }
    return response;
  }
  return new Response(page(brand), { headers });
}
