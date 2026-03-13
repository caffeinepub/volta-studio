import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiInstagram, SiPinterest, SiX } from "react-icons/si";
import { useInitialize } from "../hooks/useQueries";

const NAV_LINKS = [
  { to: "/" as const, label: "Home", ocid: "nav.home.link" },
  { to: "/shop" as const, label: "Shop", ocid: "nav.shop.link" },
  { to: "/about" as const, label: "About", ocid: "nav.about.link" },
  { to: "/contact" as const, label: "Contact", ocid: "nav.contact.link" },
];

const FOOTER_NAV = [
  { to: "/" as const, label: "Home", ocid: "footer.home.link" },
  { to: "/shop" as const, label: "Shop", ocid: "footer.shop.link" },
  { to: "/about" as const, label: "About", ocid: "footer.about.link" },
  { to: "/contact" as const, label: "Contact", ocid: "footer.contact.link" },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  // Initialize backend once on layout mount
  useInitialize();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6 md:px-10">
          <Link
            to="/"
            data-ocid="nav.home.link"
            className="font-display text-xl font-bold tracking-ultra uppercase"
          >
            VOLTA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                className={`text-[11px] tracking-widest uppercase font-medium transition-colors hover:text-foreground ${
                  pathname === link.to
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.mobile.toggle"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden border-t border-border overflow-hidden bg-background"
            >
              <nav className="flex flex-col px-6 py-5 gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                    onClick={() => setMobileOpen(false)}
                    className="text-[11px] tracking-widest uppercase font-medium py-3 border-b border-border last:border-0 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Main ── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <p className="font-display text-2xl font-bold tracking-ultra uppercase mb-3">
                VOLTA
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Clothing designed with intention. Worn with purpose. Each piece
                a quiet act of self-expression.
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase font-semibold mb-4 text-muted-foreground">
                Navigate
              </p>
              <nav className="flex flex-col gap-2">
                {FOOTER_NAV.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-ocid={link.ocid}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase font-semibold mb-4 text-muted-foreground">
                Follow
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  data-ocid="footer.instagram.link"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <SiInstagram size={14} /> Instagram
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  data-ocid="footer.twitter.link"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <SiX size={14} /> Twitter
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noreferrer"
                  data-ocid="footer.pinterest.link"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <SiPinterest size={14} /> Pinterest
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-10 pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
