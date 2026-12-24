import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { blogPosts } from '../data/posts';
import { guides } from '../data/guides';
import { SectionHeading } from './ui';
import { photo } from '../photo';

const Blog = () => {
  const { t } = useLang();
  const articles = [...guides.slice(0, 3), ...blogPosts.filter((p) => !p.news)];

  return (
    <section id="blog" className="py-14 md:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading title={t('ข่าวเด่น', 'Featured')} highlight={t('', 'News')} />

        {/* Featured Layout: 1 Large + 1 Medium + 2 Small */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 mb-8">
          
          {/* Left - Main Large Feature (5 columns) */}
          <div className="md:col-span-2 lg:col-span-5">
            <Link
              to={`/blog/${blogPosts[0].slug}`}
              className="block group relative overflow-hidden bg-black h-full rounded-2xl transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
            >
              <div className="card-kb-img relative h-[280px] sm:h-[350px] md:h-[400px] lg:h-full">
                <img loading="lazy" 
                  src={blogPosts[0].image} 
                  alt={t(blogPosts[0].title)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kb-dark/85 via-kb-dark/25 to-transparent" />
                
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white text-kb-dark px-2.5 py-1 rounded-md text-sm font-semibold">
                  {t(blogPosts[0].badge)}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors line-clamp-2">
                    {t(blogPosts[0].title)}
                  </h3>
                  <p className="text-gray-200 text-base line-clamp-2 sm:line-clamp-3">
                    {t(blogPosts[0].description)}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Middle - Medium Feature (4 columns) */}
          <div className="max-md:hidden md:col-span-2 lg:col-span-4">
            <Link
              to={`/blog/${blogPosts[1].slug}`}
              className="block group relative overflow-hidden bg-black h-full rounded-2xl transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
            >
              <div className="card-kb-img relative h-[300px] sm:h-[350px] md:h-[400px] lg:h-full">
                <img loading="lazy" 
                  src={blogPosts[1].image} 
                  alt={t(blogPosts[1].title)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kb-dark/85 via-kb-dark/25 to-transparent" />
                
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white text-kb-dark px-2.5 py-1 rounded-md text-sm font-semibold">
                  {t(blogPosts[1].badge)}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-orange-300 transition-colors line-clamp-2">
                    {t(blogPosts[1].title)}
                  </h3>
                </div>
              </div>
            </Link>
          </div>

          {/* Right - 2 Small Features Stacked (3 columns) */}
          <div className="max-md:hidden md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {blogPosts.slice(2, 4).map((post, index) => (
              <Link
                to={`/blog/${post.slug}`}
                key={post.id}
                className="block group relative overflow-hidden bg-black rounded-2xl transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
              >
                <div className="card-kb-img relative h-[180px] sm:h-[190px]">
                  <img loading="lazy" 
                    {...photo(post.image, '(max-width: 639px) 66vw, 380px')}
                    alt={t(post.title)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-kb-dark/85 via-kb-dark/25 to-transparent" />
                  
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white text-kb-dark px-2.5 py-1 rounded-md text-sm font-semibold">
                  {t(post.badge)}
                </span>

                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                    <h3 className="text-base font-bold text-white group-hover:text-orange-300 transition-colors line-clamp-2">
                      {t(post.title)}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 md:gap-y-10 mt-6 md:mt-12">
          {articles.map((post, idx) => {
            return (
              <motion.div
                key={post.slug}
                className={`group h-full ${idx > 2 ? 'max-md:hidden' : ''}`}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="h-full flex gap-4 md:gap-0 md:flex-col"
                >
                  {/* Image Section */}
                  <div className="card-kb-img rounded-xl md:rounded-2xl relative w-28 h-28 md:w-full md:h-56 flex-shrink-0">
                    <img loading="lazy" 
                      {...photo(post.image, '(max-width: 639px) 66vw, 380px')}
                      alt={t(post.title)}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="md:pt-5 flex-1 min-w-0 flex flex-col max-md:justify-center">
                    {/* Title */}
                    <h3 className="text-lg md:text-xl font-bold text-kb-dark mb-1 md:mb-2 line-clamp-3 md:line-clamp-2 group-hover:text-kb-orange transition-colors">
                      {t(post.title)}
                    </h3>
                    
                    {/* Description */}
                    <p className="max-md:hidden text-gray-600 text-base leading-relaxed mb-4 line-clamp-3 flex-1">
                      {t(post.description)}
                    </p>
                    
                    {/* Read More Link */}
                    <div className="flex items-center gap-2 text-kb-orange-dark font-semibold md:mt-auto">
                      <span>{t('อ่านเพิ่มเติม', 'Read More')}</span>
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 md:mt-12 text-center"><Link to="/blog" className="btn-kb-ghost">{t('ดูบทความทั้งหมด', 'See all articles')}</Link></div>
      </div>
    </section>
  );
};

export default Blog;
