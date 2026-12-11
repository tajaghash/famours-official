import { useState } from 'react';
import { Heart, MessageCircle, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/famoursData';

export default function SocialProof() {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="reviews"
      className="border-b border-neutral-200 bg-neutral-50 py-16 transition-colors duration-200 sm:py-24 dark:border-neutral-900 dark:bg-[#070708]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#FF0022] uppercase">
              Social Proof · UGC Feed
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-black sm:text-5xl dark:text-white">
              Di Panggung & Streetwear Feed
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <div className="flex items-center gap-0.5 text-[#FF0022]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FF0022]" aria-hidden="true" />
              ))}
            </div>
            <span className="font-mono">5.0</span>
            <span aria-hidden="true">·</span>
            <span>Gen-Z Concert Community</span>
          </div>
        </div>

        {/* Social Feed Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => {
            const isLiked = Boolean(likedIds[item.id]);
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-transform duration-150 hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-[#0D0D0F]"
              >
                {/* Social Feed Top Header */}
                <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-black dark:text-white">
                      {item.handle}
                    </p>
                    <p className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                      {item.location}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    {item.platform}
                  </span>
                </div>

                {/* UGC Product Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={`Ulasan foto dari ${item.handle}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>

                {/* Quote & Interactive Social Actions */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="mb-2 flex items-center gap-0.5 text-[#FF0022]">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[#FF0022]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleLike(item.id)}
                        aria-label={`Like review by ${item.handle}`}
                        className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                          isLiked
                            ? 'text-[#FF0022]'
                            : 'text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isLiked ? 'fill-[#FF0022]' : ''}`}
                          aria-hidden="true"
                        />
                        <span className="font-mono">
                          {isLiked ? `${item.likes} +1` : item.likes}
                        </span>
                      </button>
                      <span className="inline-flex items-center gap-1.5">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Verified</span>
                      </span>
                    </div>
                    <span>{item.dateLabel}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
