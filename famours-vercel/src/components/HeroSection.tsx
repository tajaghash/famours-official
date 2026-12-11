import { ArrowRight, Sparkles } from 'lucide-react';
import { formatIDR } from '../data/famoursData';

interface HeroSectionProps {
  onPreOrder: () => void;
}

export default function HeroSection({ onPreOrder }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200 bg-white transition-colors duration-200 dark:border-neutral-900 dark:bg-black"
    >
      {/* Subtle atmospheric red glow strictly behind hero composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#FF0022]/15 blur-[120px] dark:bg-[#FF0022]/25"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy Column */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-neutral-600 dark:text-neutral-400">
            <span className="text-[#FF0022]">FAMOURS Official Drop</span>
            <span aria-hidden="true">·</span>
            <span>Gen-Z Coded K-Pop Merchandise</span>
            <span aria-hidden="true">·</span>
            <span>Streetwear Mix Hiphop</span>
          </div>

          <h1
            className="font-display text-balance text-5xl font-extrabold uppercase leading-[0.96] tracking-tight text-black sm:text-6xl lg:text-7xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Light up wassup, light down wassup,{' '}
            <span className="text-[#FF0022]">LET’S GO!</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-700 sm:text-lg dark:text-neutral-300">
            Elevate Your Concert Vibe with the Ultimate Gen-Z K-Pop Lightstick.
            Dirancang untuk panggung konser, festival musik, dan fashion
            statement streetwear kamu.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onPreOrder}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#FF0022] px-7 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_0_28px_rgba(255,0,34,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#e0001e] hover:shadow-[0_0_36px_rgba(255,0,34,0.65)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022]"
            >
              <span>GET YOURS NOW</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#product"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-black bg-transparent px-6 py-3.5 text-sm font-bold tracking-wider text-black uppercase transition-colors duration-150 hover:bg-black hover:text-white whitespace-nowrap shrink-0 dark:border-white/25 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022]"
            >
              <Sparkles className="h-4 w-4 text-[#FF0022]" aria-hidden="true" />
              <span>PRE-ORDER NOW</span>
            </a>
          </div>

          {/* Unboxed clean metadata strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-neutral-200 pt-6 sm:grid-cols-3 dark:border-neutral-800">
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Range Harga Resmi
              </p>
              <p className="font-mono mt-1 text-sm font-semibold text-black dark:text-white">
                {formatIDR(800000)} – {formatIDR(950000)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Mode Cahaya
              </p>
              <p className="mt-1 text-sm font-semibold text-black dark:text-white">
                Static Red · Pulse · Strobo
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Konektivitas Konser
              </p>
              <p className="mt-1 text-sm font-semibold text-black dark:text-white">
                Bluetooth 5.2 Stage Sync
              </p>
            </div>
          </div>
        </div>

        {/* Right Hero Product Spotlight */}
        <div className="flex items-stretch lg:col-span-5">
          <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 p-5 shadow-sm dark:border-neutral-800">
            <div className="flex items-center justify-between gap-2 text-xs text-neutral-400">
              <span className="font-semibold text-white">
                FAMOURS Official Lightstick
              </span>
              <span className="font-mono text-[#FF0022]">2026 Drop</span>
            </div>

            <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-black">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,34,0.28)_0%,rgba(0,0,0,0)_68%)]"
              />
              <img
                src="/assets/aistudio/Gemini_Generated_Image_9o82cr9o82cr9o82_0deb5248.jpeg"
                alt="FAMOURS Official K-Pop Lightstick with F4S emblem, crimson horns, glowing orbit ring, and red streetwear strap"
                referrerPolicy="no-referrer"
                className="relative z-10 h-full max-h-[380px] w-full object-contain p-2 transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>

            <div className="flex items-center justify-between border-t border-neutral-800 pt-4 text-xs">
              <span className="text-neutral-400">
                Swag · Creative · Hiphop Coded
              </span>
              <a
                href="#product"
                className="font-semibold text-[#FF0022] hover:underline whitespace-nowrap shrink-0"
              >
                Explore 360° View →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
