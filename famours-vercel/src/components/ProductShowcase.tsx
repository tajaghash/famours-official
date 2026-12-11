import { useMemo, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bluetooth,
  Check,
  Minus,
  Plus,
  Rotate3d,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  formatIDR,
  LIGHT_MODES,
  type LightModeId,
  PRODUCT_EDITIONS,
  PRODUCT_SPECS,
  type ProductEdition,
} from '../data/famoursData';

interface ProductShowcaseProps {
  selectedEditionId: string;
  onSelectEdition: (id: string) => void;
  onAddToCart: (edition: ProductEdition, quantity: number, openDrawer: boolean) => void;
}

export default function ProductShowcase({
  selectedEditionId,
  onSelectEdition,
  onAddToCart,
}: ProductShowcaseProps) {
  const [rotationDeg, setRotationDeg] = useState(0);
  const [lightMode, setLightMode] = useState<LightModeId>('static-red');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const dragStartRot = useRef<number>(0);

  const selectedEdition = useMemo(
    () =>
      PRODUCT_EDITIONS.find((item) => item.id === selectedEditionId) ??
      PRODUCT_EDITIONS[0],
    [selectedEditionId],
  );

  // Sync 360 dial to edition angles smoothly when dragging
  const handleDegreeChange = (nextDeg: number) => {
    const normalized = ((nextDeg % 360) + 360) % 360;
    setRotationDeg(normalized);

    const bucket = Math.min(
      PRODUCT_EDITIONS.length - 1,
      Math.floor((normalized / 360) * PRODUCT_EDITIONS.length),
    );
    const targetEdition = PRODUCT_EDITIONS[bucket];
    if (targetEdition && targetEdition.id !== selectedEditionId) {
      onSelectEdition(targetEdition.id);
    }
  };

  const handleSelectPreset = (edition: ProductEdition, index: number) => {
    onSelectEdition(edition.id);
    setRotationDeg(index * 72);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragStartRot.current = rotationDeg;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    handleDegreeChange(dragStartRot.current + Math.round(delta * 0.8));
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const handleAdd = (openDrawer: boolean) => {
    onAddToCart(selectedEdition, quantity, openDrawer);
    if (!openDrawer) {
      setAddedFeedback(true);
      window.setTimeout(() => setAddedFeedback(false), 1800);
    }
  };

  // Subtle 3D tilt based on 360° scrubber angle
  const tiltY = Math.sin((rotationDeg * Math.PI) / 180) * 14;

  const activeModeMeta =
    LIGHT_MODES.find((m) => m.id === lightMode) ?? LIGHT_MODES[0];

  return (
    <section
      id="product"
      className="border-b border-neutral-200 bg-neutral-50 py-16 transition-colors duration-200 sm:py-24 dark:border-neutral-900 dark:bg-[#070708]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#FF0022] uppercase">
              Product Showcase
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-black sm:text-5xl dark:text-white">
              FAMOURS Official Lightstick
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Geser untuk memutar tampilan 360°, uji 3 mode cahaya panggung, dan
            pilih edisi lightstick favoritmu.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Interactive 360° Stage + Mode Lampu Preview */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 dark:border-neutral-800 dark:bg-[#0D0D0F]">
              {/* Stage Top Controls */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                  <Rotate3d className="h-4 w-4 text-[#FF0022]" aria-hidden="true" />
                  <span>Interactive 360° View</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-black dark:text-white">
                    {rotationDeg}°
                  </span>
                </div>
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Drag gambar atau geser dial
                </span>
              </div>

              {/* Drag-to-Rotate Stage Viewport */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                role="region"
                aria-label="Interactive 360 degree lightstick product viewer"
                className="relative flex h-[360px] cursor-grab items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 select-none active:cursor-grabbing sm:h-[430px] dark:border-neutral-800"
              >
                {/* Live Light Mode Ambient Stage Overlay */}
                {lightMode === 'static-red' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,34,0.42)_0%,rgba(255,0,34,0.1)_45%,rgba(0,0,0,0)_75%)] transition-opacity duration-300"
                  />
                )}
                {lightMode === 'white-pulse' && (
                  <div
                    aria-hidden="true"
                    className="animate-pulse-white pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.12)_48%,rgba(0,0,0,0)_76%)]"
                  />
                )}
                {lightMode === 'strobo-party' && (
                  <div
                    aria-hidden="true"
                    className="animate-strobo-party pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,34,0.55)_0%,rgba(255,255,255,0.22)_42%,rgba(0,0,0,0)_74%)]"
                  />
                )}

                {/* Product Image with 3D perspective */}
                <img
                  src={selectedEdition.image}
                  alt={selectedEdition.name}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{
                    transform: `perspective(1000px) rotateY(${tiltY}deg)`,
                  }}
                  className="relative z-10 h-[86%] w-[86%] rounded-lg object-contain transition-transform duration-150"
                />

                {/* Bottom Stage Status Strip */}
                <div className="absolute right-4 bottom-4 left-4 z-20 flex items-center justify-between rounded-lg bg-black/75 px-3.5 py-2 text-xs text-white backdrop-blur-sm">
                  <span className="font-medium truncate">
                    {selectedEdition.angleLabel}
                  </span>
                  <span className="font-mono shrink-0 text-[#FF0022]">
                    {activeModeMeta.name}
                  </span>
                </div>
              </div>

              {/* 360° Scrubber Slider */}
              <div className="mt-4 flex items-center gap-4">
                <label
                  htmlFor="rotation-scrubber"
                  className="text-xs font-semibold text-neutral-600 whitespace-nowrap dark:text-neutral-400"
                >
                  360° Angle
                </label>
                <input
                  id="rotation-scrubber"
                  type="range"
                  min={0}
                  max={359}
                  value={rotationDeg}
                  onChange={(e) => handleDegreeChange(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-[#FF0022] dark:bg-neutral-800"
                />
              </div>

              {/* 5 Product Photo Angle Thumbnails */}
              <div className="mt-4 grid grid-cols-5 gap-2.5">
                {PRODUCT_EDITIONS.map((edition, idx) => {
                  const active = edition.id === selectedEdition.id;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      onClick={() => handleSelectPreset(edition, idx)}
                      aria-label={`View ${edition.name}`}
                      className={`group overflow-hidden rounded-lg border p-1 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022] ${
                        active
                          ? 'border-[#FF0022] ring-1 ring-[#FF0022]'
                          : 'border-neutral-200 hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600'
                      }`}
                    >
                      <img
                        src={edition.image}
                        alt={edition.subtitle}
                        referrerPolicy="no-referrer"
                        className="aspect-square w-full rounded object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Mode Lampu (Light Modes) Controller */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 dark:border-neutral-800 dark:bg-[#0D0D0F]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#FF0022]" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-black dark:text-white">
                    Mode Lampu (Light Modes Preview)
                  </h3>
                </div>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  Live Interactive Simulation
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {LIGHT_MODES.map((mode) => {
                  const isActive = lightMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setLightMode(mode.id)}
                      className={`flex min-h-11 items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022] ${
                        isActive
                          ? 'border-[#FF0022] bg-[#FF0022]/10 text-black dark:bg-[#FF0022]/20 dark:text-white'
                          : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400 dark:border-neutral-800 dark:bg-black dark:text-neutral-300 dark:hover:border-neutral-600'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-full border border-neutral-400 dark:border-neutral-600"
                        style={{ backgroundColor: mode.swatchColor }}
                      />
                      <span className="truncate">{mode.name}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
                {activeModeMeta.shortDesc}
              </p>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase & Specification Module */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#0D0D0F]">
              <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="font-semibold text-[#FF0022]">
                  {selectedEdition.tag}
                </span>
                <span>Ready Stock · Garansi 14 Hari</span>
              </div>

              <h3 className="font-display mt-2 text-3xl font-extrabold uppercase leading-tight text-black dark:text-white">
                {selectedEdition.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-3xl font-bold text-black dark:text-white">
                  {formatIDR(selectedEdition.price)}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  Range resmi Rp 800.000 – Rp 950.000
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {selectedEdition.description}
              </p>

              {/* Edition Selector */}
              <div className="mt-6">
                <p className="mb-2.5 text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                  Pilih Varian / Edisi
                </p>
                <div className="flex flex-col gap-2">
                  {PRODUCT_EDITIONS.map((edition, idx) => {
                    const active = edition.id === selectedEdition.id;
                    return (
                      <button
                        key={edition.id}
                        type="button"
                        onClick={() => handleSelectPreset(edition, idx)}
                        className={`flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022] ${
                          active
                            ? 'border-[#FF0022] bg-[#FF0022]/8 dark:bg-[#FF0022]/15'
                            : 'border-neutral-200 hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-black dark:text-white">
                            {edition.subtitle}
                          </p>
                          <p className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                            {edition.tag}
                          </p>
                        </div>
                        <span className="font-mono shrink-0 text-xs font-semibold text-black dark:text-white">
                          {formatIDR(edition.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Prominent Buy CTAs */}
              <div className="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                    Jumlah
                  </span>
                  <div className="inline-flex items-center rounded-lg border border-neutral-200 dark:border-neutral-800">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                      className="flex h-10 w-10 items-center justify-center text-black transition-colors hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono w-10 text-center text-sm font-semibold text-black dark:text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Tambah jumlah"
                      className="flex h-10 w-10 items-center justify-center text-black transition-colors hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleAdd(false)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-black bg-transparent px-4 py-3 text-xs font-bold tracking-wider text-black uppercase transition-colors duration-150 hover:bg-black hover:text-white whitespace-nowrap shrink-0 dark:border-white/30 dark:text-white dark:hover:bg-white dark:hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022]"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4 text-[#FF0022]" aria-hidden="true" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAdd(true)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#FF0022] px-4 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,0,34,0.35)] transition-all duration-150 hover:bg-[#d9001d] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0022]"
                  >
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>

              {/* Spesifikasi Singkat */}
              <div className="mt-7 border-t border-neutral-200 pt-6 dark:border-neutral-800">
                <p className="mb-3 text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                  Spesifikasi Singkat
                </p>
                <div className="space-y-3">
                  {PRODUCT_SPECS.map((spec, i) => {
                    const Icon =
                      i === 0
                        ? Bluetooth
                        : i === 1
                          ? BatteryCharging
                          : ShieldCheck;
                    return (
                      <div key={spec.label} className="flex items-start gap-3">
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF0022]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-xs font-bold text-black dark:text-white">
                            {spec.label}: {spec.value}
                          </p>
                          <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            {spec.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
