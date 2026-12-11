import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatIDR, type ProductEdition } from '../data/famoursData';

export interface CartItem {
  edition: ProductEdition;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (editionId: string, delta: number) => void;
  onRemoveItem: (editionId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'Transfer' | 'COD'>('QRIS');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.edition.price * item.quantity,
    0,
  );
  const freeShipping = subtotal >= 950000;
  const shippingFee = items.length === 0 || freeShipping ? 0 : 25000;
  const total = subtotal + shippingFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setCheckoutError('Lengkapi nama penerima, nomor WhatsApp, dan alamat lengkap.');
      return;
    }
    setCheckoutError('');
    const nextOrder = `FMR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(nextOrder);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0D0D0F]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FF0022]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase text-black dark:text-white">
              Keranjang Belanja
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderId(null);
              onClose();
            }}
            aria-label="Tutup keranjang"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-black hover:bg-neutral-100 dark:border-neutral-800 dark:text-white dark:hover:bg-neutral-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {orderId ? (
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-black">
              <CheckCircle2
                className="h-8 w-8 text-[#FF0022]"
                aria-hidden="true"
              />
              <h3 className="font-display mt-3 text-2xl font-bold uppercase text-black dark:text-white">
                Order #{orderId} Confirmed
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                Pesanan FAMOURS Official Lightstick kamu sedang diproses untuk
                pengemasan. Detail pembayaran ({paymentMethod}) dan nomor resi
                akan dikirimkan ke WhatsApp kamu.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderId(null);
                  onClose();
                }}
                className="mt-5 w-full rounded-lg bg-[#FF0022] px-4 py-3 text-xs font-bold text-white uppercase hover:bg-[#d9001d]"
              >
                Kembali ke Beranda
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="h-10 w-10 text-neutral-400"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-bold text-black dark:text-white">
                Keranjang kamu masih kosong
              </p>
              <p className="mt-1 max-w-xs text-xs text-neutral-500 dark:text-neutral-400">
                Pilih edisi FAMOURS Official Lightstick di bagian Product
                Showcase untuk mulai memesan.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <div className="space-y-3">
                {items.map(({ edition, quantity }) => (
                  <div
                    key={edition.id}
                    className="flex gap-3.5 rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-black"
                  >
                    <img
                      src={edition.image}
                      alt={edition.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-black dark:text-white">
                            {edition.subtitle}
                          </p>
                          <p className="font-mono mt-0.5 text-xs font-semibold text-[#FF0022]">
                            {formatIDR(edition.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(edition.id)}
                          aria-label={`Hapus ${edition.name}`}
                          className="text-neutral-400 hover:text-[#FF0022]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded border border-neutral-200 dark:border-neutral-800">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(edition.id, -1)}
                            aria-label="Kurangi"
                            className="flex h-7 w-7 items-center justify-center text-black hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono w-7 text-center text-xs font-semibold text-black dark:text-white">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(edition.id, 1)}
                            aria-label="Tambah"
                            className="flex h-7 w-7 items-center justify-center text-black hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-mono text-xs font-bold text-black dark:text-white">
                          {formatIDR(edition.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Express Checkout Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="space-y-3 border-t border-neutral-200 pt-5 dark:border-neutral-800"
                noValidate
              >
                <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                  Detail Pengiriman & Pembayaran
                </p>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama Lengkap Penerima"
                  className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-xs text-black placeholder:text-neutral-400 focus:border-[#FF0022] focus:outline-none dark:border-neutral-700 dark:bg-black dark:text-white"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Nomor WhatsApp Aktif (08xx)"
                  className="font-mono h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-xs text-black placeholder:text-neutral-400 focus:border-[#FF0022] focus:outline-none dark:border-neutral-700 dark:bg-black dark:text-white"
                />
                <textarea
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Alamat Lengkap Pengiriman & Kode Pos"
                  className="w-full rounded-lg border border-neutral-300 bg-white p-3 text-xs text-black placeholder:text-neutral-400 focus:border-[#FF0022] focus:outline-none dark:border-neutral-700 dark:bg-black dark:text-white"
                />

                <div className="grid grid-cols-3 gap-2">
                  {(['QRIS', 'Transfer', 'COD'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`h-9 rounded-lg border text-xs font-semibold transition-colors ${
                        paymentMethod === method
                          ? 'border-[#FF0022] bg-[#FF0022]/10 text-[#FF0022]'
                          : 'border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>

                {checkoutError && (
                  <p role="alert" className="text-xs font-semibold text-[#FF0022]">
                    {checkoutError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !orderId && (
          <div className="border-t border-neutral-200 bg-neutral-50 px-5 py-4 dark:border-neutral-800 dark:bg-black">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                <span>Subtotal</span>
                <span className="font-mono">{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                <span>Ongkos Kirim</span>
                <span className="font-mono">
                  {freeShipping ? 'Gratis' : formatIDR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 text-sm font-bold text-black dark:text-white">
                <span>Total</span>
                <span className="font-mono text-[#FF0022]">{formatIDR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-4 w-full rounded-lg bg-[#FF0022] py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#d9001d]"
            >
              Konfirmasi Pesanan · {formatIDR(total)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
