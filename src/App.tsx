import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroTryOn } from './components/HeroTryOn';
import { MarqueeBar } from './components/MarqueeBar';
import { GenderSection } from './components/GenderSection';
import { OccasionsBento } from './components/OccasionsBento';
import { CommunitySection } from './components/CommunitySection';
import { ProductsGrid } from './components/ProductsGrid';
import { BlogSection } from './components/BlogSection';
import { EditorialStoryBanner } from './components/EditorialStoryBanner';
import { Footer } from './components/Footer';
import { QuickViewModal, type QuickViewProduct } from './components/QuickViewModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { SearchModal, AccountModal } from './components/UtilityModals';
import { Toast, type ToastMessage } from './components/Toast';
import { AdminPanel, type OrderItem } from './components/AdminPanel';
import { Watermark } from './components/Watermark';
import type { OutfitItem } from './data/outfits';
import { PRODUCTS as INITIAL_PRODUCTS, type ProductFilter, type ProductItem } from './data/products';
import { resolveImageSrc } from './data/images';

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

const INITIAL_ORDERS: OrderItem[] = [
  {
    id: 'ord-1',
    trackingCode: 'KD-2048',
    customerPhone: '09123456789',
    itemsSummary: 'پیراهن چهارخونه قرمز (۱ عدد)',
    totalPrice: 1280000,
    status: 'delivered',
    date: '۱۴۰۵/۰۹/۲۰',
  },
  {
    id: 'ord-2',
    trackingCode: 'KD-2049',
    customerPhone: '09198765432',
    itemsSummary: 'هودی کرم مینیمال (۲ عدد)',
    totalPrice: 2900000,
    status: 'processing',
    date: '۱۴۰۵/۰۹/۲۲',
  },
];

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(
    null,
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [products, setProducts] = useState<ProductItem[]>(() => {
    const saved = localStorage.getItem('kids_store_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p: ProductItem) => ({
            ...p,
            image: resolveImageSrc(p.image),
          }));
        }
      } catch {
        // ignore
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<OrderItem[]>(() => {
    const saved = localStorage.getItem('kids_store_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return INITIAL_ORDERS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem('kids_store_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kids_store_orders', JSON.stringify(orders));
  }, [orders]);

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
    if (cartItems.length > 0) {
      const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const summary = cartItems.map((i) => `${i.name} (${i.quantity} عدد)`).join('، ');
      const newOrder: OrderItem = {
        id: `ord-${Date.now()}`,
        trackingCode: `KD-${Math.floor(1000 + Math.random() * 9000)}`,
        customerPhone: '0912 ۰۰۰ ۰۰۰۰',
        itemsSummary: summary,
        totalPrice: subtotal,
        status: 'pending',
        date: new Date().toLocaleDateString('fa-IR'),
      };
      setOrders([newOrder, ...orders]);
    }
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
          productsList={products}
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          onOpenProduct={(product) =>
            setQuickViewProduct(productToQuickView(product))
          }
          onQuickAdd={handleQuickAddFromGrid}
        />

        {/* 8. Blog & SEO Journal Section */}
        <BlogSection />

        {/* 9. Brand Story Banner + Short Closing CTA */}
        <EditorialStoryBanner
          onExploreClick={() => handleSelectFilterAndScroll('featured')}
        />
      </main>

      {/* 10. Deep Forest Green Editorial Footer */}
      <Footer
        onSelectFilter={handleSelectFilterAndScroll}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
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
        productsList={products}
        onSelectProduct={(product) =>
          setQuickViewProduct(productToQuickView(product))
        }
      />

      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />

      <AdminPanel
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        products={products}
        onUpdateProducts={setProducts}
        orders={orders}
        onUpdateOrders={setOrders}
      />

      <Toast
        toast={toast}
        onDismiss={() => setToast(null)}
        onOpenCart={() => setCartOpen(true)}
      />

      <Watermark />
    </div>
  );
}
