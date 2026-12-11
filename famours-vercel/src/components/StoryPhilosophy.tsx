import { COLOR_MEANINGS, LOGO_IMAGE, LOGO_PHILOSOPHY } from '../data/famoursData';

export default function StoryPhilosophy() {
  return (
    <section
      id="story"
      className="border-b border-neutral-200 bg-white py-16 transition-colors duration-200 sm:py-24 dark:border-neutral-900 dark:bg-black"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Origin Story */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-[#FF0022] uppercase">
              Story & Philosophy
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-black sm:text-5xl dark:text-white">
              Lahir dari Semangat Komunitas & Support System Keluarga
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
              FAMOURS lahir dari semangat komunitas K-Pop dan kehangatan support
              system keluarga. Setiap elemen visual pada logo dan bodi lightstick
              kami bukan sekadar estetika, melainkan simbol pencapaian bersama
              yang memadukan budaya K-Pop dengan fashion statement streetwear
              mix hiphop.
            </p>

            {/* Visi & Misi */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-[#0D0D0F]">
                <p className="text-xs font-bold tracking-wider text-[#FF0022] uppercase">
                  Visi Brand
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                  Menjadi brand merchandise pilihan utama anak muda yang memadukan
                  budaya K-pop dan fashion statement.
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-[#0D0D0F]">
                <p className="text-xs font-bold tracking-wider text-[#FF0022] uppercase">
                  Misi Brand
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                  Menghadirkan merchandise K-pop berkonsep streetwear mix hiphop
                  yang ekspresif dan relevan dengan tren Gen Z.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Official Emblem + 5 Logo Element Meanings */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#0D0D0F]">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <img
                  src={LOGO_IMAGE}
                  alt="FAMOURS Official Emblem — F, 4, S, Bintang, Garis Orbit"
                  referrerPolicy="no-referrer"
                  className="h-28 w-28 shrink-0 rounded-xl object-cover ring-1 ring-black/10 dark:ring-white/15"
                />
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#FF0022] uppercase">
                    Filosofi Logo FAMOURS
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold uppercase text-black dark:text-white">
                    Lima Elemen Pencapaian Bersama
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    F + 4 + S + Bintang + Garis Orbit menyatu dalam satu lambang
                    identitas.
                  </p>
                </div>
              </div>

              <div className="mt-6 divide-y divide-neutral-200 border-t border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                {LOGO_PHILOSOPHY.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 py-3.5 first:pt-4 last:pb-0"
                  >
                    <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-black text-lg font-extrabold text-white dark:bg-[#FF0022]">
                      {item.symbol}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-black dark:text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {item.meaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Color Scheme Meaning Trio */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {COLOR_MEANINGS.map((color) => (
            <div
              key={color.name}
              className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-[#0D0D0F]"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 h-8 w-8 shrink-0 rounded-lg ${color.swatchClass}`}
              />
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-black dark:text-white">
                    {color.name}
                  </span>
                  <span aria-hidden="true" className="text-neutral-400">
                    ·
                  </span>
                  <span className="font-mono text-neutral-500 dark:text-neutral-400">
                    {color.hex}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {color.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
