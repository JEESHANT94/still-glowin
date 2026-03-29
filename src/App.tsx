/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Reviews from './components/Reviews';
import About from './components/About';
import BookingCTA from './components/BookingCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen selection:bg-brand-gold/30 selection:text-brand-dark">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services />
      <WhyUs />
      <Reviews />
      <About />
      <BookingCTA />
      <Footer />
    </main>
  );
}
