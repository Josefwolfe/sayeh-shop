import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroTryOn } from './components/HeroTryOn';
import { MarqueeBar } from './components/MarqueeBar';
import { GenderSection } from './components/GenderSection';
import { OccasionsBento } from './components/OccasionsBento';
import { CommunitySection } from './components/CommunitySection';
import { ProductsGrid } from './components/ProductsGrid';
import { EditorialStoryBanner } from './components/EditorialStoryBanner';
import { Footer } from './components/Footer';
import { QuickViewModal, type QuickViewProduct } from './components/QuickViewModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { SearchModal, AccountModal } from './components/UtilityModals';
import { Toast, type ToastMessage } from './components/Toast';
import type { OutfitItem } from './data/outfits';
import type { ProductFilter, ProductItem } from './data/products';

function outfitToQuickView(outfit: OutfitItem): QuickViewProduct {
  return {
    id: outfit.id,
    name: outfit.name,
    price: outfit.price,
    oldPrice: outfit.oldPrice,
    image: outfit.modelImage,
    colorName: outfit.colorName,
    colorHex: outfit.colorHex,
    fabric: outfit.fabric,
    description: outfit.description,
    sizes: outfit.sizes,
  };
}

function productToQuickView(product: ProductItem): QuickViewProduct {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    oldPrice: product.oldPrice,
    image: product.image,
    colorName: product.colorName,
    colorHex: product.colorHex,
    fabric: product.fabric,
    description: product.description,
    sizes: product.sizes,
  };
}

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(
    null,
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((title: string, subtitle?: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), title, subtitle });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectFilterAndScroll = (filter: ProductFilter) => {
    setActiveFilter(filter);
    if (filter === 'boys' || filter === 'girls') {
      setActiveNav(filter);
    } else {
      setActiveNav('all');
    }
    scrollToProducts();
  };

  const handleSelectNav = (id: string, filter?: ProductFilter) => {
    setActiveNav(id);
    if (filter) {
      setActiveFilter(filter);
    }
  };

  const addItemToCart = (
    product: Pick<
      QuickViewProduct,
      'id' | 'name' | 'price' | 'image' | 'colorName' | 'colorHex'
    >,
    size: string,
    openDrawerAfter = false,
  ) => {
    const key = `${product.id}__${size}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          colorName: product.colorName,
          colorHex: product.colorHex,
          size,
          quantity: 1,
        },
      ];
    });

    showToast('به سبد خرید اضافه شد', `${product.name} · سایز ${size}`);
    if (openDrawerAfter) {
      setCartOpen(true);
    }
  };

  const handleQuickAddFromGrid = (product: ProductItem) => {
    const defaultSize = product.sizes[1] ?? product.sizes[0] ?? '۵–۶ سال';
    addItemToCart(product, defaultSize, false);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#ECEEED] text-[#1E1E1E] selection:bg-[#E85D4A] selection:text-white">
      {/* 1. Sticky Glassmorphism Navbar */}
      <Navbar
        cartCount={totalCartCount}
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main>
        {/* 2. Gamified Hero Virtual Try-On */}
        <HeroTryOn
          onOpenQuickView={(outfit) => setQuickViewProduct(outfitToQuickView(outfit))}
          onExploreAll={() => handleSelectFilterAndScroll('all')}
        />

        {/* 3. Infinite Mustard-Yellow Marquee */}
        <MarqueeBar />

        {/* 4. Editorial Split Gender Section */}
        <GenderSection onSelectGender={handleSelectFilterAndScroll} />

        {/* 5. Occasions Bento Grid */}
        <OccasionsBento onSelectFilter={handleSelectFilterAndScroll} />

        {/* 6. Brand Community & Instagram */}
        <CommunitySection onPostClick={() => handleSelectFilterAndScroll('new')} />

        {/* 7. Minimal 4-Column Product Showcase */}
        <ProductsGrid
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          onOpenProduct={(product) =>
            setQuickViewProduct(productToQuickView(product))
          }
          onQuickAdd={handleQuickAddFromGrid}
        />

        {/* 8. Brand Story Banner + Short Closing CTA */}
        <EditorialStoryBanner
          onExploreClick={() => handleSelectFilterAndScroll('featured')}
        />
      </main>

      {/* 9. Deep Forest Green Editorial Footer */}
      <Footer
        onSelectFilter={handleSelectFilterAndScroll}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Interactive Modals, Cart Drawer & Toast */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, size) => addItemToCart(product, size, false)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCartItem}
        onClear={handleClearCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) =>
          setQuickViewProduct(productToQuickView(product))
        }
      />

      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />

      <Toast
        toast={toast}
        onDismiss={() => setToast(null)}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  );
}
