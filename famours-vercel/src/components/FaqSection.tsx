import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/famoursData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-neutral-200 bg-white py-16 transition-colors duration-200 sm:py-24 dark:border-neutral-900 dark:bg-black"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-widest text-[#FF0022] uppercase">
            Frequently Asked Questions
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-black sm:text-5xl dark:text-white">
            Info Teknis & Garansi
          </h2>
        </div>

        <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-neutral-50 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[#0D0D0F]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-5 sm:px-7">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-black transition-colors hover:text-[#FF0022] sm:text-base dark:text-white dark:hover:text-[#FF0022]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF0022] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
