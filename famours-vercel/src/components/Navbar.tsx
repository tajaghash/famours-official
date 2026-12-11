import { useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { LOGO_IMAGE } from '../data/famoursData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Story & Philosophy', href: '#story' },
  { label: 'Product', href: '#product' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({
  isDark,
  onToggleTheme,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-neutral-800 dark:bg-black/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Zone: Official FAMOURS Logo + Single-line Wordmark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0022]"
        >
          <img
            src={LOGO_IMAGE}
            alt="FAMOURS Official Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-md object-cover ring-1 ring-black/10 dark:ring-white/15"
          />
          <span className="font-display text-2xl font-extrabold tracking-tight text-black dark:text-white">
            FAMOURS
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-neutral-600 underline-offset-4 transition-colors duration-150 hover:text-[#FF0022] hover:underline dark:text-neutral-300 dark:hover:text-[#FF0022]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Utility Features: Dark/Light Toggle + Cart CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-100 px-3 text-xs font-semibold text-neutral-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:hover:border-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#FF0022]" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#FF0022]" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FF0022] px-3.5 text-xs font-bold tracking-wide text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#d9001d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Cart</span>
            <span className="font-mono inline-flex min-w-5 items-center justify-center rounded bg-black/25 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-black transition-colors hover:bg-neutral-100 lg:hidden dark:border-neutral-800 dark:text-white dark:hover:bg-neutral-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-neutral-200 bg-white px-4 py-4 lg:hidden dark:border-neutral-800 dark:bg-black"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 hover:text-[#FF0022] dark:text-neutral-100 dark:hover:bg-neutral-900 dark:hover:text-[#FF0022]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-neutral-400">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
