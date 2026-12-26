import React, { Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageTitle, HOME_TITLE } from '../seo';
import Hero from '../components/Hero';
import PickYourCase from '../components/PickYourCase';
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

// Each in its own Suspense, so the browser starts them one by one and a tap in between still gets an answer
const sections = [Hero, PickYourCase, Partners, Projects, Packages, Calculator, KPISection, Services, HowItWorks, WhyUs, YouTubeVideos, Testimonials, Blog, AboutUs, FAQ, CTABand, Contact, Footer, FloatingContact, BackToTop];

const HomePage = () => {
  const location = useLocation();
  usePageTitle(HOME_TITLE, false);

  useEffect(() => {
    const target = location.state?.scrollTo || location.hash.slice(1);
    if (!target) return undefined;
    // Jump straight there: a smooth scroll down this long page gets cut off. The second jump corrects for photos loading above.
    const jump = () => document.getElementById(target)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const timers = [100, 700].map((ms) => setTimeout(jump, ms));
    return () => timers.forEach(clearTimeout);
  }, [location]);

  return (
    <>
      {sections.map((Section, i) => <Suspense key={i} fallback={null}><Section /></Suspense>)}
    </>
  );
};

export default HomePage;
