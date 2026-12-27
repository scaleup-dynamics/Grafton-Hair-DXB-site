import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BookingDrawer } from '@/components/BookingDrawer';
import { BookingBar } from '@/components/BookingBar';
import { PageShell } from '@/components/PageShell';
import { BookingProvider } from '@/lib/BookingContext';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import About from '@/pages/About';
import LookbookPage from '@/pages/LookbookPage';
import Boutique from '@/pages/Boutique';
import Contact from '@/pages/Contact';

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-alabaster">
          <Navbar />
          <main className="pb-28 lg:pb-0">
            <PageShell>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/lookbook" element={<LookbookPage />} />
                <Route path="/boutique" element={<Boutique />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </PageShell>
          </main>
          <Footer />
          <BookingBar />
          <BookingDrawer />
        </div>
      </BrowserRouter>
    </BookingProvider>
  );
}
