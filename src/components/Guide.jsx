import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { usePageTitle } from '../seo';
import { guides } from '../data/guides';
import { blogPosts } from '../data/posts';
import { projects } from '../data/projects';
import { ContactButtons, Crumbs, JobGrid, Opening, useTop, wrap } from './ProjectPages';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

const linkStyle = 'font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark';

export const PostGrid = ({ posts }) => {
  const { t } = useLang();
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
      {posts.map((p) => (
        <Link key={p.slug} to={`/blog/${p.slug}`} className="group">
          <div className="card-kb-img rounded-2xl h-56"><img src={p.image} alt="" loading="lazy" className="w-full h-full object-cover" /></div>
          <h3 className="mt-4 text-xl font-bold text-kb-dark leading-snug group-hover:text-kb-orange-dark transition-colors">{t(p.title)}</h3>
          <p className="mt-2 text-gray-600 leading-relaxed line-clamp-3">{t(p.description)}</p>
        </Link>
      ))}
    </div>
  );
};

const Table = ({ table }) => {
  const { t } = useLang();
  const head = t(table.head);
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-left text-base lg:text-lg">
        <thead>
          <tr className="border-b-2 border-kb-orange">
            {head.map((h, i) => <th key={i} scope="col" className="py-3 pr-4 last:pr-0 font-semibold text-gray-600 align-bottom">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r} className="border-b border-gray-200 align-top">
              {t(row).map((cell, i) => (i === 0
                ? <th key={i} scope="row" className="py-4 pr-4 font-semibold text-kb-dark">{cell}</th>
                : <td key={i} className="py-4 pr-4 last:pr-0 text-gray-700">{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** /blog/<slug> for an article in data/guides.js: the short answer first, then the detail. */
const Guide = ({ guide }) => {
  const { t, lang } = useLang();
  usePageTitle(t(guide.title));
  useTop(guide.slug);
  const checked = new Date(`${guide.updated}T12:00:00`).toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="bg-white">
      <Opening image={guide.image} alt="">
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/'], [t('บทความ', 'Articles'), '/blog']]} />
        <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold !leading-[1.35]">{t(guide.title)}</h1>
        <p className="mt-6 text-white/70">{t('โดยทีม KB Solar Energy ตรวจข้อมูลล่าสุด', 'By the KB Solar Energy team. Last checked')} {checked}</p>
      </Opening>
      <main>
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <p className="text-xl lg:text-2xl font-semibold text-kb-dark !leading-[1.7]">{t(guide.answer)}</p>
          {guide.sections.map((s) => (
            <section key={s.h.en} className="mt-12 lg:mt-16">
              <h2 className="text-2xl lg:text-4xl font-bold text-kb-dark !leading-[1.35]">{t(s.h)}</h2>
              {s.list && (
                <ul className="mt-6 list-disc pl-6 space-y-3 text-lg text-gray-700 leading-relaxed marker:text-kb-orange">
                  {t(s.list).map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {s.table && <Table table={s.table} />}
              {s.p && t(s.p).map((text) => <p key={text} className="mt-6 text-lg text-gray-700 leading-[1.8]">{text}</p>)}
              {s.link && <p className="mt-6 text-lg"><Link to={s.link.to} className={linkStyle}>{t(s.link)}</Link></p>}
            </section>
          ))}
          <section className="mt-14 lg:mt-20">
            <h2 className="text-2xl lg:text-3xl font-bold text-kb-dark">{t('ส่งบิลค่าไฟมา เราคำนวณให้', 'Send us your bill and we will work it out')}</h2>
            <p className="mt-3 mb-6 text-lg text-gray-700">{t('บอกขนาดที่เหมาะและราคาประมาณให้ก่อน แล้วค่อยนัดดูหน้างาน', 'We suggest a size and a rough price first, then arrange a site visit.')}</p>
            <ContactButtons />
          </section>
          <section className="mt-14 text-gray-600">
            <h2 className="font-bold text-kb-dark">{t('แหล่งข้อมูล', 'Sources')}</h2>
            <ul className="mt-3 space-y-2">
              {guide.sources.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-kb-orange-dark">{t(name)}</a></li>)}
            </ul>
          </section>
        </article>
        <section className="bg-kb-light py-14 lg:py-24">
          <div className={wrap}>
            <h2 className="mb-8 lg:mb-12 text-2xl lg:text-4xl font-bold text-kb-dark">{t('งานที่เราติดตั้งจริง', 'Systems we have installed')}</h2>
            <JobGrid jobs={guide.jobs.map((id) => projects.find((p) => p.id === id))} heading="h3" />
          </div>
        </section>
        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className="mb-8 lg:mb-12 text-2xl lg:text-4xl font-bold text-kb-dark">{t('อ่านต่อ', 'Read next')}</h2>
          <PostGrid posts={guides.filter((g) => g.slug !== guide.slug)} />
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

/** /blog: every article and news item. */
export const BlogIndex = () => {
  const { t } = useLang();
  const title = t('บทความและข่าว', 'Articles and news');
  usePageTitle(title);
  useTop('blog');
  const group = (heading, posts) => (
    <section className="mt-16 first:mt-0 lg:mt-24">
      <h2 className="mb-8 lg:mb-12 text-2xl lg:text-4xl font-bold text-kb-dark">{heading}</h2>
      <PostGrid posts={posts} />
    </section>
  );
  return (
    <div className="bg-white">
      <Opening image="/media/scene/kruball.webp" alt="">
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/']]} />
        <h1 className="mt-5 text-4xl lg:text-6xl font-bold !leading-[1.3]">{title}</h1>
        <p className="mt-6 text-lg lg:text-xl text-white/80 leading-relaxed max-w-xl">{t('คำตอบเรื่องราคา สิทธิจากรัฐ และวิธีเลือกระบบ', 'Prices, government help and choosing a system, answered before you go solar.')}</p>
      </Opening>
      <main className={`${wrap} py-14 lg:py-24`}>
        {group(t('ก่อนตัดสินใจติดตั้ง', 'Before you buy'), guides)}
        {group(t('รู้จักระบบแต่ละแบบ', 'Types of system'), blogPosts.filter((p) => !p.news))}
        {group(t('ข่าว', 'News'), blogPosts.filter((p) => p.news))}
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default Guide;
