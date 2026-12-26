import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { usePageTitle, SITE } from '../seo';
import { lineLink } from '../line';
import { useTop } from '../page';
import { projects, provincePages, provincePage, projectHeading, sizeRange, systemArticle, useProjectText } from '../data/projects';
import { blogPosts } from '../data/posts';
import { placeName } from '../data/places';
import NotFound from './NotFound';
import AskBox from './AskBox';
import { KoratDetails, KoratPrices } from './Korat';
import { korat } from '../data/korat';
import Footer from './Footer';
import FloatingContact from './FloatingContact';
import { photo } from '../photo';
import { baht, prices } from '../data/prices';

export const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

export const Crumbs = ({ items }) => (
  <nav className="text-gray-600">
    {items.map(([name, to], i) => (
      <React.Fragment key={to}>
        {i > 0 && <span className="mx-2">/</span>}
        <Link to={to} className="hover:text-kb-orange-dark">{name}</Link>
      </React.Fragment>
    ))}
  </nav>
);

/** `message` is typed into the LINE chat for the visitor, on a phone. */
export const ContactButtons = ({ message }) => {
  const { t } = useLang();
  return (
    <div className="flex flex-wrap gap-3">
      <a {...lineLink(message)} className="btn-kb"><MessageCircle className="w-5 h-5" />{t('ถามครูบอลทาง LINE', 'Ask Kru Ball on LINE')}</a>
      <a href="tel:0872500566" className="btn-kb-ghost"><Phone className="w-5 h-5" />087-250-0566</a>
    </div>
  );
};

/** Light opening with the photo melting into it. */
export const Opening = ({ image, alt, children }) => (
  <header className="bg-kb-light text-kb-dark relative overflow-hidden pt-20">
    <img fetchpriority="high" {...photo(image, '(max-width: 1023px) 100vw, 62vw')} alt={alt} className="fade-left w-full h-72 sm:h-96 object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:w-[62%] lg:h-full" />
    <div className={`${wrap} relative pt-5 pb-14 lg:py-24 lg:min-h-[38rem] lg:flex lg:items-center`}>
      <div className="lg:w-[52%]">{children}</div>
    </div>
  </header>
);

export const JobGrid = ({ jobs, heading: Heading = 'h2', children }) => {
  const { t } = useLang();
  const { tx } = useProjectText(t);
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-8 lg:gap-y-12">
      {jobs.map((p) => (
        <Link key={p.id} to={`/projects/${p.slug}`} className="group">
          <div className="card-kb-img rounded-2xl aspect-[4/3]"><img loading="lazy" {...photo(p.images[0], '(max-width: 1023px) 50vw, 380px', true)} alt="" className="w-full h-full object-cover" /></div>
          <Heading className="mt-4 text-base lg:text-xl font-bold text-kb-dark leading-snug group-hover:text-kb-orange-dark transition-colors">{tx(p.title)}</Heading>
          <p className="mt-1 text-gray-600 flex flex-wrap gap-x-3">{t(placeName(p.location))} <span className="font-semibold text-kb-dark whitespace-nowrap">{p.systemSize} kWp</span></p>
        </Link>
      ))}
      {children}
    </div>
  );
};

const ProvinceLinks = ({ except }) => {
  const { t } = useLang();
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg lg:text-2xl font-bold">
      {provincePages.filter((p) => p.slug !== except).map((p) => (
        <li key={p.slug}>
          <Link to={`/projects/province/${p.slug}`} className="text-kb-dark hover:text-kb-orange-dark transition-colors">
            {t(placeName(p.name))} <span className="font-semibold text-kb-orange-dark">{p.projects.length}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

/** /projects/<slug>: one installation. */
export const ProjectPage = () => {
  const { slug } = useParams();
  const job = projects.find((p) => p.slug === slug);
  return job ? <Job job={job} /> : <NotFound />;
};

const Job = ({ job }) => {
  const { t } = useLang();
  const { tx, equipmentName } = useProjectText(t);
  const heading = t(projectHeading(job));
  usePageTitle(heading);
  useTop(job.slug);

  const message = [t('สนใจแบบงานนี้', 'I am interested in a system like this one:'), `${heading} (${job.systemSize} kWp)`, `${SITE}/projects/${job.slug}`].join('\n');
  const place = t(placeName(job.location));
  const area = provincePage(job.location);
  const article = blogPosts.find((p) => p.slug === systemArticle(job));
  const size = parseFloat(job.systemSize);
  const near = projects.filter((p) => p.id !== job.id && p.location === job.location);
  const alike = projects
    .filter((p) => p.id !== job.id && p.location !== job.location)
    .sort((a, b) => Math.abs(parseFloat(a.systemSize) - size) - Math.abs(parseFloat(b.systemSize) - size));
  const more = [...near, ...alike].slice(0, 6);

  const facts = [
    [t('กำลังแผง', 'Panel capacity'), job.systemSize, 'kWp'],
    job.costSaving && [t('ลดค่าไฟต่อเดือน (ประมาณ)', 'Monthly saving (estimate)'), job.costSaving, t('บาท', 'THB')],
    [t('ผลิตไฟต่อปี (ประมาณ)', 'Yearly output (estimate)'), job.annualEnergy, t('หน่วย', 'kWh')],
    job.payback && [t('คืนทุน (ประมาณ)', 'Payback (estimate)'), job.payback, t('ปี', 'years')],
  ].filter(Boolean);

  return (
    <div className="bg-white">
      <Opening image={job.images[0]} alt={heading}>
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/'], [t('ผลงาน', 'Projects'), '/projects'], ...(area ? [[place, `/projects/province/${area.slug}`]] : [])]} />
        <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold !leading-[1.3]">{tx(job.title)} <span className="block">{t(`ที่${place}`, `in ${place}`)}</span></h1>
        <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">{t(job.description)}</p>
        <div className="mt-8"><ContactButtons message={message} /></div>
      </Opening>

      <main>
        <section className={`${wrap} py-14 lg:py-24 grid lg:grid-cols-12 gap-12 lg:gap-16`}>
          <dl className="lg:col-span-5 space-y-8">
            {facts.map(([label, value, unit]) => (
              <div key={label}>
                <dt className="text-gray-600 text-lg">{label}</dt>
                <dd className="font-heading font-bold text-kb-dark text-4xl lg:text-5xl leading-tight mt-1">{value} <span className="text-lg font-semibold text-gray-600">{unit}</span></dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-7">
            <h2 className="text-2xl lg:text-4xl font-bold text-kb-dark">{t('อุปกรณ์ที่ติดตั้ง', 'Installed equipment')}</h2>
            <dl className="mt-6">
              {job.equipment.map((item, i) => (
                <div key={i} className="flex justify-between gap-6 border-b border-gray-200 py-4 text-lg">
                  <dt className="text-gray-600 flex-shrink-0">{equipmentName(item.name)}</dt>
                  <dd className="text-kb-dark font-semibold text-right">{tx(item.detail)}</dd>
                </div>
              ))}
            </dl>
            {job.warranty.length > 0 && (<>
            <h2 className="mt-12 text-2xl lg:text-4xl font-bold text-kb-dark">{t('การรับประกัน', 'Warranty')}</h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-lg text-kb-dark">
              {job.warranty.map((item, i) => (
                <li key={i} className="flex items-start gap-3"><Check className="w-5 h-5 mt-1 text-kb-orange-dark flex-shrink-0" strokeWidth={3} />{t(item)}</li>
              ))}
            </ul>
            </>)}
            {article && (
              <p className="mt-10 text-lg text-gray-700">
                {t('อยากรู้ว่าระบบแบบนี้ทำงานอย่างไร อ่าน ', 'To see how this kind of system works, read ')}
                <Link to={`/blog/${article.slug}`} className="font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark">{t(article.title)}</Link>
              </p>
            )}
          </div>
        </section>

        <section aria-label={t('ภาพหน้างาน', 'Photos from the job')} className="grid grid-cols-2 lg:flex">
          {job.images.slice(1).map((src, i) => (
            <img loading="lazy" key={src} {...photo(src, '(max-width: 1023px) 110vw, 50vw')} alt={`${heading} ${i + 2}`} className={`w-full lg:flex-1 lg:min-w-0 aspect-square lg:aspect-auto ${job.images.length === 3 ? 'lg:h-[40rem] lg:object-[50%_20%]' : 'lg:h-[30rem]'} object-cover ${i === 0 && job.images.length % 2 === 0 ? 'col-span-2' : ''}`} />
          ))}
        </section>

        <div className={`${wrap} py-14 lg:py-24`}><AskBox about={heading} /></div>

        <section className="bg-kb-light py-14 lg:py-24">
          <div className={wrap}>
            <h2 className="mb-8 lg:mb-12 text-2xl lg:text-4xl font-bold text-kb-dark">{near.length ? t(`งานอื่นใน${place}และงานขนาดใกล้เคียง`, `More in ${place} and similar sizes`) : t('งานขนาดใกล้เคียง', 'Similar systems')}</h2>
            <JobGrid jobs={more} heading="h3" />
            <Link to="/projects" className="btn-kb-ghost mt-10">{t(`ดูผลงานทั้งหมด ${projects.length} งาน`, `See all ${projects.length} projects`)}</Link>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact message={message} />
    </div>
  );
};

/** /projects: every installation, with the provinces first. */
export const ProjectsIndex = () => {
  const { t } = useLang();
  const title = t('ผลงานติดตั้งโซลาร์เซลล์', 'Solar installations');
  usePageTitle(title);
  useTop('all');
  return (
    <div className="bg-white">
      <Opening image="/media/scene/aerial.webp" alt="">
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/']]} />
        <h1 className="mt-5 text-[2rem] sm:text-4xl lg:text-6xl font-bold !leading-[1.3]">{title}</h1>
        <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
          {t(`${projects.length} งานที่เราติดตั้งจริง ตั้งแต่บ้านไปจนถึงโรงงาน ขนาด ${sizeRange(projects)} kWp กดดูอุปกรณ์ รูปหน้างาน และค่าไฟที่ลดได้ของแต่ละงาน`, `${projects.length} real installations, from homes to factories, ${sizeRange(projects)} kWp. Open one to see its equipment, photos and savings.`)}
        </p>
      </Opening>
      <main className={`${wrap} py-14 lg:py-24`}>
        <h2 className="mb-6 text-2xl lg:text-4xl font-bold text-kb-dark">{t('เลือกตามจังหวัด', 'By province')}</h2>
        <ProvinceLinks />
        <h2 className="mt-16 lg:mt-24 mb-8 lg:mb-12 text-2xl lg:text-4xl font-bold text-kb-dark">{t('ผลงานทั้งหมด', 'All projects')}</h2>
        <JobGrid jobs={projects} heading="h3" />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

/** /projects/province/<slug>: the installations in one province. */
export const ProvincePage = () => {
  const { slug } = useParams();
  const area = provincePages.find((p) => p.slug === slug);
  return area ? <Province area={area} /> : <NotFound />;
};

const Province = ({ area }) => {
  const { t } = useLang();
  const home = area.slug === korat.slug;
  const place = home ? t('โคราช', 'Korat') : t(placeName(area.name));
  const title = t(`${home ? 'รับ' : ''}ติดตั้งโซลาร์เซลล์ ${place}`, `Solar installation in ${place}`);
  usePageTitle(title);
  useTop(area.slug);
  return (
    <div className="bg-white">
      <Opening image={area.projects[0].images[0]} alt={title}>
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/'], [t('ผลงาน', 'Projects'), '/projects']]} />
        <h1 className="mt-5 text-4xl lg:text-6xl font-bold !leading-[1.3]">{t(`${home ? 'รับ' : ''}ติดตั้งโซลาร์เซลล์`, 'Solar installation')} <span className="block">{t(place, `in ${place}`)}</span></h1>
        <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
          {home
            ? t(`ทีมครูบอลอยู่ที่ ต.หนองจะบก อ.เมืองนครราชสีมา รับออกแบบ ติดตั้ง และยื่นเรื่องกับการไฟฟ้าให้ ราคาเริ่มต้น ${baht(prices.ongrid[3])} บาท มีผลงานจริงในจังหวัดให้ดู ${area.projects.length} งาน`, `Kru Ball's team is based in Nong Chabok, Mueang Nakhon Ratchasima. We design, install and handle the grid approval, from ${baht(prices.ongrid[3])} THB, with ${area.projects.length} jobs in the province to see.`)
            : t(`ดู ${area.projects.length} งานที่เราติดตั้งจริงใน${place} ขนาด ${sizeRange(area.projects)} kWp พร้อมอุปกรณ์ที่ใช้และค่าไฟที่ลดได้`, `See ${area.projects.length} systems we installed in ${place}, ${sizeRange(area.projects)} kWp, with their equipment and savings.`)}
        </p>
        <div className="mt-8"><ContactButtons /></div>
      </Opening>
      <main>
        {home && <KoratPrices />}
        <section className={`${wrap} ${home ? 'pb-14 lg:pb-24' : 'py-14 lg:py-24'}`}>
          {home && <h2 className="mb-8 lg:mb-12 text-2xl lg:text-4xl font-bold text-kb-dark">{t(`ผลงานในโคราช ${area.projects.length} งาน`, `${area.projects.length} jobs in Korat`)}</h2>}
          <JobGrid jobs={area.projects} heading={home ? 'h3' : 'h2'}>
            {/* Ten jobs leave two empty places in a row of three */}
            {home && area.projects.length % 3 === 1 && (
              <div className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center rounded-2xl bg-kb-light px-14">
                <p className="text-3xl font-bold text-kb-dark !leading-[1.35]">{t('ยังไม่เจองานที่เหมือนบ้านคุณ', 'Nothing like your home yet?')}</p>
                <p className="mt-3 text-lg text-gray-700 leading-relaxed">{t('เรามีงานในจังหวัดอื่นด้วย ทั้งบ้าน โรงงาน โรงแรม และสวน', 'We have jobs in other provinces too: homes, factories, hotels and farms.')}</p>
                <Link to="/projects" className="btn-kb-ghost mt-7">{t(`ดูผลงานทั้งหมด ${projects.length} งาน`, `See all ${projects.length} projects`)}</Link>
              </div>
            )}
          </JobGrid>
        </section>
        {home && <KoratDetails about={title} image="/media/work/9-05-2025-3.webp" />}
        <section className="bg-kb-light py-14 lg:py-20">
          <div className={wrap}>
            <h2 className="mb-6 text-2xl lg:text-4xl font-bold text-kb-dark">{t('จังหวัดอื่น', 'Other provinces')}</h2>
            <ProvinceLinks except={area.slug} />
            <Link to="/projects" className="btn-kb-ghost mt-10">{t(`ดูผลงานทั้งหมด ${projects.length} งาน`, `See all ${projects.length} projects`)}</Link>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};
