import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { usePageTitle } from '../seo';

const NotFound = () => {
  const { t } = useLang();
  const navigate = useNavigate();
  usePageTitle(t('ไม่พบหน้านี้', 'Page not found'));
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-kb-dark mb-4">{t('ไม่พบหน้านี้', 'Page not found')}</h1>
        <button
          onClick={() => navigate('/')}
          className="bg-kb-orange text-kb-dark px-6 py-3 rounded-full font-semibold hover:bg-orange-400 transition-all"
        >
          {t('กลับหน้าหลัก', 'Back to Home')}
        </button>
      </div>
    </div>
  );
};

export default NotFound;
