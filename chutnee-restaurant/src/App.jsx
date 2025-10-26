import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutIntro from './components/AboutIntro';
import WhatWeOffer from './components/WhatWeOffer';
import WhyChoose from './components/WhyChoose';
import BestSellers from './components/BestSellers';
import ReserveTable from './components/ReserveTable';
import PopularDishes from './components/PopularDishes';
import AboutUs from './components/AboutUs';
import WatchReels from './components/WatchReels';
import SocialConnect from './components/SocialConnect';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Remove will-change after animation completes for performance
          setTimeout(() => {
            entry.target.classList.add('animation-complete');
          }, 1000);
        }
      });
    }, observerOptions);

    // Observe all elements with fade-in-element class
    const animatedElements = document.querySelectorAll('.fade-in-element');
    animatedElements.forEach(el => {
      observer.observe(el);
    });

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <AboutIntro />
        <WhatWeOffer />
        <WhyChoose />
        <BestSellers />
        <ReserveTable />
        <PopularDishes />
        <AboutUs />
        <WatchReels />
        <SocialConnect />
      </main>
      <Footer />
    </div>
  );
}

export default App;
