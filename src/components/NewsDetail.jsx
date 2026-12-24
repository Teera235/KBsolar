import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { blogPosts } from '../data/posts';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

/** One news item: its photo, its text, ways to get in touch and what to read next. */
const NewsDetail = ({ post }) => {
  const { t } = useLang();
  const others = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <div className="bg-white pt-20">
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20 grid lg:grid-cols-12 gap-8 lg:gap-16">
        <img src={post.image} alt={t(post.title)} className="lg:col-span-6 w-full max-h-[42rem] object-cover rounded-2xl" />
        <div className="lg:col-span-6 lg:py-4">
          <nav className="text-gray-600">
            <Link to="/" className="hover:text-kb-orange-dark">{t('หน้าหลัก', 'Home')}</Link>
            <span className="mx-2">/</span>
            <Link to="/#blog" className="hover:text-kb-orange-dark">{t('ข่าวและบทความ', 'News and articles')}</Link>
          </nav>
          <h1 className="mt-5 text-3xl lg:text-[2.75rem] font-bold text-kb-dark !leading-[1.35]">{t(post.title)}</h1>
          <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed">{t(post.description)}</p>

          <h2 className="mt-10 text-xl font-bold text-kb-dark">{t('อยากรู้ว่าบ้านหรือธุรกิจของคุณควรใช้ระบบไหน?', 'Which system suits your home or business?')}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="https://line.me/R/ti/p/@kbsolar" target="_blank" rel="noopener noreferrer" className="btn-kb"><MessageCircle className="w-5 h-5" />{t('ถามครูบอลทาง LINE', 'Ask Kru Ball on LINE')}</a>
            <a href="tel:0872500566" className="btn-kb-ghost"><Phone className="w-5 h-5" />087-250-0566</a>
          </div>
        </div>
      </article>

      <section className="bg-kb-light py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-4xl font-bold text-kb-dark">{t('อ่านต่อ', 'Read next')}</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {others.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group">
                <div className="card-kb-img rounded-2xl h-52"><img src={p.image} alt="" loading="lazy" className="w-full h-full object-cover" /></div>
                <h3 className="mt-4 text-lg font-bold text-kb-dark leading-snug group-hover:text-kb-orange-dark transition-colors">{t(p.title)}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default NewsDetail;
