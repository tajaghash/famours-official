import { useState } from 'react';
import { CheckCircle2, MessageSquare, Send, X } from 'lucide-react';
import { LOGO_IMAGE, POLICY_DOCS, type PolicyDoc } from '../data/famoursData';

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyDoc['id'] | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || !message.trim()) {
      setFormError('Lengkapi nama, nomor WhatsApp, dan pesan kamu terlebih dahulu.');
      return;
    }
    if (whatsapp.replace(/\D/g, '').length < 9) {
      setFormError('Masukkan nomor WhatsApp aktif yang valid.');
      return;
    }
    setFormError('');
    const ticket = `CS-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicket(ticket);
    setName('');
    setWhatsapp('');
    setMessage('');
  };

  const selectedPolicy = activePolicy ? POLICY_DOCS[activePolicy] : null;

  return (
    <>
      <section
        id="contact"
        className="border-b border-neutral-200 bg-neutral-50 py-16 transition-colors duration-200 sm:py-24 dark:border-neutral-900 dark:bg-[#070708]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Contact Info & Socials */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-[#FF0022] uppercase">
              Contact & Customer Service
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-black sm:text-5xl dark:text-white">
              Butuh Bantuan Order? Chat Tim FAMOURS
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Punya pertanyaan seputar pre-order, sinkronisasi Bluetooth konser,
              atau klaim garansi? Kirim pesan cepat di form ini atau hubungi
              Customer Service WhatsApp kami.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="https://wa.me/6281200002026?text=Halo%20FAMOURS%2C%20saya%20ingin%20tanya%20tentang%20Official%20Lightstick"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-fit items-center gap-2.5 rounded-lg bg-[#FF0022] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#d9001d] whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Customer Service WhatsApp</span>
              </a>

              <div className="mt-4">
                <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                  Social Media Resmi
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm font-semibold">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black underline-offset-4 hover:text-[#FF0022] hover:underline dark:text-white dark:hover:text-[#FF0022]"
                  >
                    Instagram
                  </a>
                  <span aria-hidden="true" className="text-neutral-400">
                    ·
                  </span>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black underline-offset-4 hover:text-[#FF0022] hover:underline dark:text-white dark:hover:text-[#FF0022]"
                  >
                    TikTok
                  </a>
                  <span aria-hidden="true" className="text-neutral-400">
                    ·
                  </span>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black underline-offset-4 hover:text-[#FF0022] hover:underline dark:text-white dark:hover:text-[#FF0022]"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#0D0D0F]">
              <h3 className="font-display text-2xl font-bold uppercase text-black dark:text-white">
                Form Pesan Cepat
              </h3>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Tim CS FAMOURS merespons cepat di jam operasional 09.00 – 21.00 WIB.
              </p>

              {submittedTicket ? (
                <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-black">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#FF0022]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-black dark:text-white">
                        Pesan Terkirim — Tiket #{submittedTicket}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                        Terima kasih sudah menghubungi FAMOURS. Tim kami akan segera
                        membalas melalui WhatsApp kamu.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedTicket(null)}
                        className="mt-4 text-xs font-bold text-[#FF0022] hover:underline"
                      >
                        Kirim pesan lain →
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Alya Putri"
                        className="h-11 w-full rounded-lg border border-neutral-300 bg-white px-3.5 text-sm text-black placeholder:text-neutral-400 focus:border-[#FF0022] focus:outline-none dark:border-neutral-700 dark:bg-black dark:text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-wa"
                        className="mb-1.5 block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="contact-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="font-mono h-11 w-full rounded-lg border border-neutral-300 bg-white px-3.5 text-sm text-black placeholder:text-neutral-400 focus:border-[#FF0022] focus:outline-none dark:border-neutral-700 dark:bg-black dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="mb-1.5 block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
                    >
                      Pesan / Pertanyaan
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tulis pertanyaan seputar edisi lightstick, stok, atau pengiriman..."
                      className="w-full rounded-lg border border-neutral-300 bg-white p-3.5 text-sm text-black placeholder:text-neutral-400 focus:border-[#FF0022] focus:outline-none dark:border-neutral-700 dark:bg-black dark:text-white"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-semibold text-[#FF0022]">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-black px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#FF0022] dark:bg-white dark:text-black dark:hover:bg-[#FF0022] dark:hover:text-white"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Kirim Pesan</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-white py-10 transition-colors duration-200 dark:bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 md:flex-row md:items-center dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_IMAGE}
                alt="FAMOURS Logo"
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded object-cover"
              />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-black dark:text-white">
                  FAMOURS
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Gen-Z Coded K-Pop Merchandise
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-[#FF0022] hover:underline"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-[#FF0022] hover:underline"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('shipping')}
                className="hover:text-[#FF0022] hover:underline"
              >
                Shipping Info
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-neutral-500 sm:flex-row sm:items-center dark:text-neutral-400">
            <p>© 2026 FAMOURS. All Rights Reserved. Built for the Bold.</p>
            <p className="font-mono">Hitam #000000 · Merah #FF0022 · Putih #FFFFFF</p>
          </div>
        </div>
      </footer>

      {/* Quick Links Policy Modal */}
      {selectedPolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#0D0D0F]">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
              <div>
                <h3
                  id="policy-title"
                  className="font-display text-2xl font-bold uppercase text-black dark:text-white"
                >
                  {selectedPolicy.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {selectedPolicy.updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-black hover:bg-neutral-100 dark:border-neutral-800 dark:text-white dark:hover:bg-neutral-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {selectedPolicy.sections.map((sec) => (
                <div key={sec.heading}>
                  <p className="text-xs font-bold text-[#FF0022] uppercase">
                    {sec.heading}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-lg bg-black px-5 py-2.5 text-xs font-bold text-white uppercase hover:bg-[#FF0022] dark:bg-white dark:text-black dark:hover:bg-[#FF0022] dark:hover:text-white"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
