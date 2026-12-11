import { useEffect, useState } from 'react';
import CartDrawer, { type CartItem } from './components/CartDrawer';
import ContactFooter from './components/ContactFooter';
import FaqSection from './components/FaqSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProductShowcase from './components/ProductShowcase';
import SocialProof from './components/SocialProof';
import StoryPhilosophy from './components/StoryPhilosophy';
import { PRODUCT_EDITIONS, type ProductEdition } from './data/famoursData';

export default function App() {
  // Default to Dark Mode per PRD specification (#000000 Jet Black, #FF0022 Red, #FFFFFF White)
  const [isDark, setIsDark] = useState(true);
  const [selectedEditionId, setSelectedEditionId] = useState(PRODUCT_EDITIONS[0].id);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleAddToCart = (
    edition: ProductEdition,
    quantity: number,
    openDrawer: boolean,
  ) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.edition.id === edition.id);
      if (existing) {
        return prev.map((item) =>
          item.edition.id === edition.id
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { edition, quantity }];
    });
    if (openDrawer) {
      setCartOpen(true);
    }
  };

  const handleHeroGetYours = () => {
    const targetEdition =
      PRODUCT_EDITIONS.find((item) => item.id === selectedEditionId) ??
      PRODUCT_EDITIONS[0];
    handleAddToCart(targetEdition, 1, true);
  };

  const handleUpdateQty = (editionId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.edition.id === editionId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (editionId: string) => {
    setCartItems((prev) => prev.filter((item) => item.edition.id !== editionId));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-black transition-colors duration-200 dark:bg-black dark:text-white">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection onPreOrder={handleHeroGetYours} />

        <ProductShowcase
          selectedEditionId={selectedEditionId}
          onSelectEdition={setSelectedEditionId}
          onAddToCart={handleAddToCart}
        />

        <StoryPhilosophy />

        <SocialProof />

        <FaqSection />
      </main>

      <ContactFooter />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
