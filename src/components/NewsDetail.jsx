import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { keepWords } from './ui';
import { blogPosts } from '../data/posts';
import AskBox from './AskBox';
import Footer from './Footer';
import FloatingContact from './FloatingContact';
import { photo } from '../photo';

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
            <Link to="/blog" className="hover:text-kb-orange-dark">{t('ข่าวและบทความ', 'News and articles')}</Link>
          </nav>
          <h1 className="mt-5 text-3xl lg:text-[2.75rem] font-bold text-kb-dark !leading-[1.35]">{keepWords(t(post.title))}</h1>
          <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed">{t(post.description)}</p>

          <AskBox about={t(post.title)} className="mt-10" />
        </div>
      </article>

      <section className="bg-kb-light py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-4xl font-bold text-kb-dark">{t('อ่านต่อ', 'Read next')}</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {others.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group">
                <div className="card-kb-img rounded-2xl h-52"><img loading="lazy" {...photo(p.image, '(max-width: 639px) 66vw, 380px')} alt="" className="w-full h-full object-cover" /></div>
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
