import { HashRouter, Route, Routes } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import Home from '@/pages/Home';
import CategoryPage from '@/pages/CategoryPage';
import ProductPage from '@/pages/ProductPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import PlaceholderPage from '@/pages/PlaceholderPage';
import { site } from '@/data/site';
import { occasions } from '@/data/occasions';
import { articles } from '@/data/magazine';

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<CategoryPage />} />
            <Route path="/products/:categorySlug" element={<CategoryPage />} />
            <Route path="/products/:categorySlug/:productSlug" element={<ProductPage />} />
            {occasions.map((o) => (
              <Route key={o.slug} path={`/occasions/${o.slug}`} element={<PlaceholderPage title={o.name} />} />
            ))}
            <Route path="/occasions" element={<PlaceholderPage title="هدایای مناسبتی" />} />
            <Route path="/corporate" element={<PlaceholderPage title={site.nav.corporate} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/order" element={<PlaceholderPage title="صفحه سفارش" />} />
            <Route path="/magazine" element={<PlaceholderPage title={site.nav.magazine} />} />
            {articles.map((a) => (
              <Route key={a.slug} path={`/magazine/${a.slug}`} element={<PlaceholderPage title={a.title} />} />
            ))}
            <Route path="*" element={<PlaceholderPage title="صفحه پیدا نشد" />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </HashRouter>
  );
}
