import { BrowserRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { OrderModal } from '@/components/order/OrderModal';

// Pages (will be created next)
import { Home } from '@/pages/Home';
import { MenuPage } from '@/pages/Menu';
import { LocationsPage } from '@/pages/Locations';
import { PromotionsPage } from '@/pages/Promotions';
import { BlogPage } from '@/pages/Blog';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/promotions" element={<PromotionsPage />} />
              <Route path="/blog" element={<BlogPage />} />
            </Routes>
          </main>
          <Footer />
          <OrderModal />
        </div>
      </Router>
    </I18nextProvider>
  );
}
