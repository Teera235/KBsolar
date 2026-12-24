import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageTitle, HOME_TITLE } from '../seo';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import KPISection from '../components/KPISection';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import WhyUs from '../components/WhyUs';
import Calculator from '../components/Calculator';
import Blog from '../components/Blog';
import Projects from '../components/Projects';
import Packages from '../components/Packages';
import YouTubeVideos from '../components/YouTubeVideos';
import Testimonials from '../components/Testimonials';
import AboutUs from '../components/AboutUs';
import FAQ from '../components/FAQ';
import CTABand from '../components/CTABand';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';
import BackToTop from '../components/BackToTop';

const HomePage = () => {
  const location = useLocation();
  usePageTitle(HOME_TITLE, false);

  useEffect(() => {
    const target = location.state?.scrollTo || location.hash.slice(1);
    if (target) {
      setTimeout(() => {
        const element = document.getElementById(target);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Partners />
      <KPISection />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Calculator />
      <Blog />
      <Projects />
      <Packages />
      <YouTubeVideos />
      <Testimonials />
      <AboutUs />
      <FAQ />
      <CTABand />
      <Contact />
      <Footer />
      <FloatingContact />
      <BackToTop />
    </>
  );
};

export default HomePage;
