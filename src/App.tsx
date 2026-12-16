import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { CartDrawer } from './components/CartDrawer';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Offers } from './components/Offers';
import { Reservation } from './components/Reservation';
import { SignatureDishes } from './components/SignatureDishes';
import { Testimonials } from './components/Testimonials';
import { DEFAULT_RESTAURANT_CONFIG } from './config/restaurantConfig';
import { RestaurantProvider } from './context/RestaurantContext';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RestaurantProvider config={DEFAULT_RESTAURANT_CONFIG}>
        <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-charcoal">
          <Header />
          <main className="flex-1">
            <Hero />
            <About />
            <SignatureDishes />
            <Menu />
            <Offers />
            <Gallery />
            <Testimonials />
            <Reservation />
            <Contact />
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </RestaurantProvider>
    </MotionConfig>
  );
}
