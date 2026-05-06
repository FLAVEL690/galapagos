/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CartProvider } from './CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import WhatsAppFloating from './components/WhatsAppFloating';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-brand-light font-sans selection:bg-brand-red selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Story />
          <Menu />
          <Gallery />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <CartSidebar />
        <WhatsAppFloating />
      </div>
    </CartProvider>
  );
}
