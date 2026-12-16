import "@/styles/vault-workspace.css";
import { useQueryClient } from "@tanstack/react-query";
import { resourcesQuery } from "@/lib/resources-client";
import { supabase } from "@/lib/supabase-client";
import { PublishStatus } from "@/components/vault/PublishStatus";
import { createFileRoute, Outlet, Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  FolderTree,
  Image as ImageIcon,
  FileText,
  PanelsTopLeft,
  LogOut,
  ExternalLink,
  Lock,
  Key,
} from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/vault")({
  component: VaultLayout,
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
});

interface VaultSession {
  authenticated: boolean;
  username: string;
  loginTime: string;
}

function VaultLayout() {
  const router = useRouter();
  const cache = useQueryClient();
  // The URL changes before the outlet. Switching its PublishStatus wrapper early
  // remounts the outgoing editor and restarts its effects and network requests.
  const pathname = useRouterState({
    select: (state) => state.matches.at(-1)?.pathname ?? state.location.pathname,
  });
  const [session, setSession] = useState<VaultSession | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login form state
  const [passphrase, setPassphrase] = useState("");
  const [username, setUsername] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setCheckingAuth(false);
      return;
    }
    const apply = (user: import("@supabase/supabase-js").User | undefined) => {
      setSession(
        user?.app_metadata.vault_admin === true
          ? {
              authenticated: true,
              username: user.email || "Admin",
              loginTime: new Date().toISOString(),
            }
          : null,
      );
      setCheckingAuth(false);
    };
    void supabase.auth.getSession().then(({ data }) => apply(data.session?.user));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => apply(session?.user));
    return () => data.subscription.unsubscribe();
  }, []);

  const authenticated = !!session;
  useEffect(() => {
    if (!authenticated) return;
    // Warm UI modules only. Data and permission checks still run on the destination.
    const routes = [
      "/vault/resources",
      "/vault/pages",
      "/vault/media",
      "/vault/project-management",
      "/vault/project-management/$section",
      "/vault/blog",
      "/vault/site-content",
    ] as const;
    const timer = window.setTimeout(() => {
      for (const id of routes) {
        void router.loadRouteChunk(router.routesById[id])?.catch(() => {
          // A normal navigation can retry a failed speculative import.
        });
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [authenticated, router]);

  const isProjectManagement = pathname.startsWith("/vault/project-management");
  useEffect(() => {
    if (!authenticated || !isProjectManagement) return;
    for (const id of [
      "/vault/project-management/finance/invoices",
      "/vault/project-management/projects/$projectId",
    ] as const) {
      void router.loadRouteChunk(router.routesById[id])?.catch(() => {});
    }
  }, [authenticated, isProjectManagement, router]);

  useEffect(() => {
    if (!authenticated) cache.removeQueries({ queryKey: ["vault-resources"] });
  }, [authenticated, cache]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      if (!supabase) throw new Error("Supabase is not configured.");
      const { data, error } = await supabase.auth.signInWithPassword({
        email: username.trim(),
        password: passphrase,
      });
      if (error) throw error;
      if (data.user?.app_metadata.vault_admin !== true) {
        await supabase.auth.signOut();
        throw new Error("This account does not have Vault administrator access.");
      }
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    setSession(null);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070707] text-white font-mono text-xs">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#2CE3C0] border-t-transparent mr-2" />
        <span>Initializing Vault...</span>
      </div>
    );
  }

  // Not authenticated: Render sleek zero-trust Vault Gate
  if (!session) {
    return (
      <div className="vault-shell min-h-screen bg-[#070707] text-white flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden selection:bg-[#2CE3C0] selection:text-black">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2CE3C0]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3febcc]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between z-10 max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <Logo className="h-5 w-auto text-white" />
            <span className="text-xs uppercase tracking-widest text-[#2CE3C0] font-mono border border-[#2CE3C0]/30 px-2 py-0.5 rounded-full">
              VAULT
            </span>
          </div>
          <Link
            to="/"
            className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <span>Back to site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Login Box */}
        <div className="max-w-md w-full mx-auto my-8 z-10">
          <div className="bg-[#121212]/95 border border-white/10 rounded-2xl p-7 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#2CE3C0]/10 border border-[#2CE3C0]/30 flex items-center justify-center mb-4 text-[#2CE3C0]">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Vault</h1>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Sign in to access Website, Project Management, and Resources.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="vault-email"
                  className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="vault-email"
                  name="email"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#2CE3C0] transition-colors font-mono"
                />
              </div>

              <div>
                <label
                  htmlFor="vault-password"
                  className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center justify-between"
                >
                  <span>Password</span>
                  <Key className="w-3.5 h-3.5 text-[#2CE3C0]" />
                </label>
                <input
                  type="password"
                  id="vault-password"
                  name="password"
                  autoComplete="current-password"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="Enter your Vault account password"
                  required
                  autoFocus
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#2CE3C0] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 bg-[#2CE3C0] text-black hover:bg-[#2CE3C0]/90 font-semibold py-3.5 px-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(44,227,192,0.2)] cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Enter Vault</span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-neutral-500 z-10 font-mono">
          Siavash Akbari Creative Studio
        </div>
      </div>
    );
  }

  const isResources = pathname === "/vault/resources" || pathname === "/vault/resources/";
  const prepareResources = () => {
    if (!isResources) void cache.prefetchQuery(resourcesQuery());
  };
  const delivery = pathname.startsWith("/vault/assets-delivery");
  const isWebsite = !isProjectManagement && !isResources && !delivery;
  const websiteTabs = [
    { label: "Blog", path: "/vault/blog", icon: FileText },
    { label: "Pages", path: "/vault/pages", icon: FolderTree },
    { label: "Site Content", path: "/vault/site-content", icon: PanelsTopLeft },
    { label: "Media", path: "/vault/media", icon: ImageIcon },
  ] as const;
  const navLink =
    "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-sm text-neutral-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CE3C0] aria-[current=page]:bg-[#2CE3C0] aria-[current=page]:text-black";

  return (
    <div className="vault-shell min-h-screen bg-[#0A0A0A] text-white flex flex-col selection:bg-[#2CE3C0] selection:text-black">
      <header className="border-b border-white/10 bg-[#0F0F0F]/95">
        <a href="#vault-workspace" className="sr-only focus:not-sr-only focus:p-3">
          Skip to workspace
        </a>
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-1 px-3 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-5">
            <Link to="/vault/pages" aria-label="Vault home" className="hidden sm:block">
              <Logo className="h-5 w-auto text-white" />
            </Link>
            <nav aria-label="Workspaces" className="vault-workspace-nav flex flex-wrap gap-1 py-1">
              <Link
                to="/vault/pages"
                aria-current={isWebsite ? "page" : undefined}
                className={navLink}
              >
                Website
              </Link>
              <Link
                to="/vault/project-management/$section"
                params={{ section: "clients" }}
                aria-current={isProjectManagement || delivery ? "page" : undefined}
                className={navLink}
              >
                Project Management
              </Link>
              <Link
                to="/vault/resources"
                onMouseEnter={prepareResources}
                onFocus={prepareResources}
                onTouchStart={prepareResources}
                aria-current={isResources ? "page" : undefined}
                className={navLink}
              >
                Resources
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Link to="/" className={navLink}>
                Live Site <ExternalLink aria-hidden="true" className="size-3" />
              </Link>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className={navLink}
              aria-label="Lock Vault"
              title="Lock Vault"
            >
              <LogOut aria-hidden="true" className="size-4" />{" "}
              <span className="hidden sm:inline">Lock Vault</span>
            </button>
          </div>
        </div>
        {!isResources && (
          <nav
            aria-label={
              isProjectManagement || delivery
                ? "Project Management navigation"
                : "Website navigation"
            }
            data-workspace={isProjectManagement || delivery ? "projects" : "website"}
            className="vault-section-nav mx-auto flex max-w-7xl flex-wrap gap-x-1 border-t border-white/5 px-4 sm:px-6 lg:px-8"
          >
            {isProjectManagement || delivery ? (
              <>
                {[
                  ["clients", "Clients"],
                  ["projects", "Projects"],
                  ["inbox", "Inbox"],
                  ["settings", "Settings"],
                ].map(([section, label]) => (
                  <Link
                    key={section}
                    to="/vault/project-management/$section"
                    params={{ section }}
                    className={navLink}
                    aria-current={
                      pathname.startsWith("/vault/project-management/" + section)
                        ? "page"
                        : undefined
                    }
                  >
                    {label}
                  </Link>
                ))}
                <Link
                  to="/vault/assets-delivery"
                  className={navLink}
                  aria-current={delivery ? "page" : undefined}
                >
                  Assets Delivery
                </Link>
                <Link
                  to="/vault/project-management/finance/invoices"
                  className={navLink}
                  aria-current={
                    pathname === "/vault/project-management/finance/invoices" ? "page" : undefined
                  }
                >
                  Invoice generator
                </Link>
              </>
            ) : (
              websiteTabs.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={navLink}
                  aria-current={pathname === path ? "page" : undefined}
                >
                  <Icon aria-hidden="true" className="size-4" /> {label}
                </Link>
              ))
            )}
          </nav>
        )}
      </header>
      <main
        id="vault-workspace"
        tabIndex={-1}
        className="min-w-0 flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        {isWebsite ? (
          <PublishStatus>
            <Outlet />
          </PublishStatus>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}
