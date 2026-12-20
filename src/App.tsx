import React, { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AddToCartPromptModal } from './components/AddToCartPromptModal';
import { CareerSection } from './components/CareerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { MenuSection } from './components/MenuSection';
import { NaskenRushSection } from './components/NaskenRushSection';
import { Navbar, NavSection } from './components/Navbar';
import { NcmBakerySection } from './components/NcmBakerySection';
import { NewsSection } from './components/NewsSection';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { OutletSection } from './components/OutletSection';
import { PromoModal } from './components/PromoModal';
import { SupportChatDrawer } from './components/SupportChatDrawer';
import { XOGameSection } from './components/XOGameSection';
import { MenuItem, OUTLETS, Outlet } from './data/naskenData';
import {
  addToCart,
  calculateOrderSummary,
  CartEntry,
  requiresDisclaimerBeforeAdd,
  updateCartQuantity,
} from './utils/menuLogic';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [showGame, setShowGame] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(true);
  const [selectedOutletId, setSelectedOutletId] = useState<string>(OUTLETS[0].id);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [pendingDisclaimerItem, setPendingDisclaimerItem] = useState<MenuItem | null>(null);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [menuAppNoticeShown, setMenuAppNoticeShown] = useState(false);

  const summary = calculateOrderSummary(cart);

  const handleNavigate = (section: NavSection) => {
    setShowGame(false);
    setActiveSection(section);
    if (section !== 'news') {
      setSelectedArticleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem) => {
    if (requiresDisclaimerBeforeAdd(item)) {
      setPendingDisclaimerItem(item);
      return;
    }
    setCart((prev) => addToCart(prev, item));
    setAddedNotice(`${item.name} added to Order Bag`);
    window.setTimeout(() => {
      setAddedNotice((current) =>
        current === `${item.name} added to Order Bag` ? null : current
      );
    }, 2400);
  };

  const handleProceedFromPrompt = () => {
    if (pendingDisclaimerItem) {
      setCart((prev) => addToCart(prev, pendingDisclaimerItem));
    }
    setPendingDisclaimerItem(null);
    setBagOpen(true);
  };

  const handleChooseOtherMenu = () => {
    setPendingDisclaimerItem(null);
    if (activeSection !== 'menu' && activeSection !== 'bakery' && activeSection !== 'rush') {
      handleNavigate('menu');
    }
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, itemId, delta));
  };

  const handleSelectOutletForOrder = (outlet: Outlet) => {
    setSelectedOutletId(outlet.id);
    setActiveSection('menu');
    setShowGame(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGame = () => {
    setShowGame(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticleFromHome = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveSection('news');
    setShowGame(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#17231C]">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={summary.itemCount}
        onOpenCart={() => setBagOpen(true)}
      />

      {addedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-5 z-40 bg-[#163828] text-white px-4 py-2.5 rounded-xl shadow-lg border border-white/15 flex items-center gap-3 text-xs font-semibold"
        >
          <span>{addedNotice}</span>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="text-[#F5B82E] underline underline-offset-2"
          >
            View Bag
          </button>
        </div>
      )}

      <main className="flex-1">
        {showGame ? (
          <XOGameSection onBackToSite={() => setShowGame(false)} />
        ) : activeSection === 'home' ? (
          <HomeSection
            onNavigate={handleNavigate}
            onOpenGame={handleOpenGame}
            onSelectArticle={handleSelectArticleFromHome}
          />
        ) : activeSection === 'about' ? (
          <AboutSection onNavigate={handleNavigate} onOpenGame={handleOpenGame} />
        ) : activeSection === 'menu' ? (
          <MenuSection
            onAddToCart={handleAddToCart}
            onNavigateHome={() => handleNavigate('home')}
            hasSeenAppNotice={menuAppNoticeShown}
            onAppNoticeSeen={() => setMenuAppNoticeShown(true)}
          />
        ) : activeSection === 'bakery' ? (
          <NcmBakerySection
            onAddToCart={handleAddToCart}
            onNavigateHome={() => handleNavigate('home')}
          />
        ) : activeSection === 'outlet' ? (
          <OutletSection
            selectedOutletId={selectedOutletId}
            onSelectOutletForOrder={handleSelectOutletForOrder}
            onNavigateHome={() => handleNavigate('home')}
          />
        ) : activeSection === 'rush' ? (
          <NaskenRushSection
            selectedOutletId={selectedOutletId}
            onSelectOutletId={setSelectedOutletId}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setBagOpen(true)}
            onNavigateHome={() => handleNavigate('home')}
          />
        ) : activeSection === 'career' ? (
          <CareerSection onNavigateHome={() => handleNavigate('home')} />
        ) : activeSection === 'news' ? (
          <NewsSection
            selectedArticleId={selectedArticleId}
            onSelectArticle={setSelectedArticleId}
            onNavigateHome={() => handleNavigate('home')}
          />
        ) : (
          <ContactSection onNavigateHome={() => handleNavigate('home')} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenGame={handleOpenGame} />

      <OrderBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
        selectedOutletId={selectedOutletId}
        onSelectOutletId={setSelectedOutletId}
      />

      <AddToCartPromptModal
        item={pendingDisclaimerItem}
        onProceed={handleProceedFromPrompt}
        onChooseOtherMenu={handleChooseOtherMenu}
      />

      <SupportChatDrawer onNavigate={handleNavigate} />

      <PromoModal open={promoOpen} onClose={() => setPromoOpen(false)} />
    </div>
  );
}
