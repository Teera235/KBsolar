import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLang } from '../i18n';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="floating-btn fixed bottom-6 left-6 z-50 w-12 h-12 bg-kb-dark hover:bg-black text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
      aria-label={t('กลับขึ้นด้านบน', 'Back to top')}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

export default BackToTop;
