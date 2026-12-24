import { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X, Home, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThailandMap, { MapTotals, placeName } from './ThailandMap';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { categories, projects, useProjectText } from '../data/projects';
import { More, SectionHeading } from './ui';
import { photo } from '../photo';

// Tiles shown before "View all": two full bento groups (big tile + 4 small, alternating sides)
const PAGE_SIZE = 10;
// Phones show the first group only
const PHONE_SIZE = 5;

const Projects = () => {
  const { t } = useLang();
  const { tx, equipmentName } = useProjectText(t);

  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [hoveredProjectId, setHoveredProjectId] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const displayedProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, PAGE_SIZE);

  const handleLocationClick = (locationName, pathData) => {
    setSelectedProvince({ name: locationName, pathData });
  };

  const provinceProjects = selectedProvince 
    ? projects.filter(p => p.location === selectedProvince.name)
    : [];

  const closeProvinceModal = () => {
    setSelectedProvince(null);
  };

  const getCategoryIcon = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : Home;
  };

  const getCategoryName = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? t(cat.name) : t('อื่นๆ', 'Other');
  };

  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentImage(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setCurrentImage(0);
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImage((prev) => (prev + 1) % selectedProject.images.length);
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImage((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    }
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProject || selectedProvince) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('popup-open');
      document.body.style.paddingRight = '0px'; // Prevent layout shift
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('popup-open');
      document.body.style.paddingRight = '0px';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('popup-open');
      document.body.style.paddingRight = '0px';
    };
  }, [selectedProject, selectedProvince]);

  return (
    <section id="projects" className="py-14 md:py-20 lg:py-28 bg-kb-light mobile-full-width bg-section-mobile relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mobile-container-fix relative z-10">
        <SectionHeading
          title={t('ผลงานและ', 'Projects &')}
          highlight={t('กรณีศึกษา', 'Case Studies')}
          subtitle={
            <>
              {t('ผลงานติดตั้งจริงจากลูกค้าที่ไว้วางใจ พร้อมข้อมูลประสิทธิภาพระบบ', 'Real installations for customers who trusted us, with system performance data')}
              <span className="block mt-1 text-kb-dark font-semibold">
                {t(`ลงเว็บแล้ว ${projects.length} งาน จากที่ติดตั้งแล้วกว่า 168 งาน`, `${projects.length} shown here, out of more than 168 installed`)}
              </span>
            </>
          }
        />

        {/* Category filter */}
        <div className="flex overflow-x-auto scrollbar-hide gap-6 lg:gap-9 mb-8 lg:mb-10 border-b border-gray-300">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setShowAllProjects(false); }}
                className={`flex-shrink-0 py-3 -mb-px border-b-[3px] text-base lg:text-lg font-semibold transition-colors ${
                  active
                    ? 'border-kb-orange text-kb-dark'
                    : 'border-transparent text-gray-500 hover:text-kb-dark'
                }`}
              >
                <span className="whitespace-nowrap">{t(cat.name)}</span>
              </button>
            );
          })}
        </div>

        {/* Bento grid: every 5-tile group has one big tile, alternating left / right */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[190px] sm:auto-rows-[220px] lg:auto-rows-[240px] gap-3 sm:gap-4 lg:grid-flow-dense">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, idx) => {
              const big = idx % 5 === 0;
              const bigRight = big && Math.floor(idx / 5) % 2 === 1;
              return (
                <motion.a
                  href={`/projects/${project.slug}`}
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: (idx % 10) * 0.04 }}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // open the job's page in a new tab
                    e.preventDefault();
                    openProject(project);
                  }}
                  className={`group relative block w-full h-full text-left rounded-2xl overflow-hidden bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kb-orange ${
                    big ? `col-span-2 lg:row-span-2 ${bigRight ? 'lg:col-start-3' : ''}` : ''
                  } ${!showAllProjects && idx >= PHONE_SIZE ? 'max-md:hidden' : ''}`}
                >
                  <div className="card-kb-img absolute inset-0">
                    <img loading="lazy"
                      {...photo(project.images[0], big ? '(max-width: 1023px) 100vw, 50vw' : '(max-width: 639px) 66vw, 380px')}
                      alt={tx(project.title)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-kb-dark/95 via-kb-dark/60 sm:via-kb-dark/25 to-transparent"></div>

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-5">
                    <h3 className={`font-bold text-white leading-snug mb-1 sm:mb-1.5 sm:line-clamp-2 ${big ? 'line-clamp-2' : 'line-clamp-3'} ${big ? 'text-xl lg:text-3xl' : 'text-base lg:text-lg'}`}>
                      {tx(project.title)}
                    </h3>
                    <p className={`text-white/80 ${big ? 'text-base lg:text-lg' : 'text-base'}`}>
                      <span className="text-white font-semibold">{project.systemSize} kW</span>
                      <span className={big ? 'ml-3' : 'block sm:inline sm:ml-3'}>{t(placeName(project.location))}</span>
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredProjects.length > PHONE_SIZE && (
          <div className={`${filteredProjects.length > PAGE_SIZE ? '' : 'md:hidden'} flex justify-center mt-6 md:mt-8 lg:mt-10`}>
            <button
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="btn-kb"
            >
              {showAllProjects ? (
                <>
                  <ChevronDown className="w-5 h-5 rotate-180" />
                  {t('แสดงน้อยลง', 'Show less')}
                </>
              ) : (
                <>
                  {t(`ดูผลงานทั้งหมด (${filteredProjects.length} โปรเจกต์)`, `View all projects (${filteredProjects.length})`)}
                  <ChevronDown className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        )}

        <p className="mt-6 text-center">
          <Link to="/projects" className="text-kb-dark font-semibold underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark">
            {t('ดูผลงานแยกตามจังหวัด', 'Browse projects by province')}
          </Link>
        </p>

        {/* Map: words and totals on the left, the country on the right */}
        <div className="mt-12 md:mt-20 lg:mt-28 grid lg:grid-cols-12 gap-4 md:gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <h3 className="text-3xl lg:text-5xl font-bold text-kb-dark !leading-[1.25]">{t('พื้นที่ติดตั้งทั่วประเทศ', 'Installations nationwide')}</h3>
            <p className="mt-4 text-gray-600 text-lg">{t('กดที่จังหวัดบนแผนที่เพื่อดูงานในพื้นที่', 'Pick a province on the map to see the projects there')}</p>
            <MapTotals projects={projects} />
          </div>
          <div className="lg:col-span-7">
            <More measured label={t('ดูแผนที่ผลงาน', 'Show the map')}>
              <ThailandMap projects={projects} onProvinceClick={handleLocationClick} />
            </More>
          </div>
        </div>

        {/* Province Modal */}
        <AnimatePresence>
          {selectedProvince && provinceProjects.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center p-4"
              onClick={closeProvinceModal}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-white rounded-[1.25rem] shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="bg-kb-orange px-6 py-4 relative overflow-hidden">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-xl">{t(placeName(selectedProvince.name))}</h3>
                        <p className="text-white/80 text-sm">{t(`${provinceProjects.length} โปรเจกต์ในพื้นที่นี้`, `${provinceProjects.length} ${provinceProjects.length === 1 ? 'project' : 'projects'} in this area`)}</p>
                      </div>
                    </div>
                    <button 
                      onClick={closeProvinceModal} 
                      className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Content - Two Columns */}
                <div className="flex flex-col lg:flex-row h-[70vh]">
                  {/* Left - Projects List */}
                  <div className="lg:w-1/2 p-5 overflow-y-auto modal-scrollbar border-r border-gray-100">
                    <div className="space-y-3">
                      {provinceProjects.map((project, idx) => {
                        const CategoryIcon = getCategoryIcon(project.category);
                        return (
                          <motion.div
                            key={project.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => { closeProvinceModal(); openProject(project); }}
                            onMouseEnter={() => setHoveredProjectId(project.id)}
                            onMouseLeave={() => setHoveredProjectId(null)}
                            className={`group bg-gray-50 hover:bg-gradient-to-r hover:from-orange-50 hover:to-white rounded-2xl p-3 cursor-pointer transition-all duration-300 border-2 ${hoveredProjectId === project.id ? 'border-kb-orange shadow-lg shadow-orange-100' : 'border-transparent hover:border-kb-orange/30'}`}
                          >
                            <div className="flex gap-3">
                              {/* Thumbnail */}
                              <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden relative">
                                <img
                                  {...photo(project.images[0], '160px')}
                                  alt={tx(project.title)}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-1 left-1 bg-kb-orange text-kb-dark text-[10px] px-1.5 py-0.5 rounded font-bold">
                                  #{idx + 1}
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="inline-flex items-center gap-1 bg-kb-orange/10 text-kb-orange px-2 py-0.5 rounded-full text-[10px] font-medium">
                                    <CategoryIcon className="w-2.5 h-2.5" />
                                    {getCategoryName(project.category)}
                                  </span>
                                </div>
                                
                                <h4 className="font-bold text-kb-dark text-sm group-hover:text-kb-orange transition-colors line-clamp-1 mb-1">
                                  {tx(project.title)}
                                </h4>

                                {/* Stats */}
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="bg-kb-orange text-kb-dark text-[10px] px-1.5 py-0.5 rounded font-bold">
                                    {project.systemSize} kWp
                                  </span>
                                  {project.costSaving && (
                                    <span className="text-[10px] text-green-600 font-medium">
                                      ฿{project.costSaving.split(' - ')[0]}{t('/เดือน', '/month')}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Arrow */}
                              <div className="flex items-center">
                                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-kb-orange transition-colors" />
                              </div>
                            </div>
                          </motion.div>
                      );
                    })}
                  </div>
                </div>

                  {/* Right - Province Shape with Project Dots */}
                  <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-50 via-white to-orange-50/30 p-6 flex-col items-center justify-center relative">
                    {selectedProvince.pathData ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* Province Shape SVG */}
                        <svg 
                          viewBox={selectedProvince.pathData.viewBox} 
                          className="w-full h-full max-h-[55vh]"
                          style={{ filter: 'drop-shadow(0 4px 20px rgba(251, 146, 60, 0.15))' }}
                        >
                          <defs>
                            <linearGradient id="provinceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#FED7AA" />
                              <stop offset="50%" stopColor="#FDBA74" />
                              <stop offset="100%" stopColor="#FB923C" />
                            </linearGradient>
                          </defs>
                          <path 
                            d={selectedProvince.pathData.d} 
                            fill="url(#provinceGradient)"
                            stroke="#F97316"
                            strokeWidth="1.5"
                          />
                          
                          {/* Project Dots - distributed within the province center */}
                          {provinceProjects.map((project, idx) => {
                            // Parse viewBox to get bounds
                            const vb = selectedProvince.pathData.viewBox.split(' ').map(Number);
                            const [minX, minY, width, height] = vb;
                            
                            // Calculate center of the province
                            const centerX = minX + width / 2;
                            const centerY = minY + height / 2;
                            
                            // Distribute dots in a circular/spiral pattern around center
                            const total = provinceProjects.length;
                            const maxRadius = Math.min(width, height) * 0.25; // Keep dots closer to center
                            
                            let cx, cy;
                            if (total === 1) {
                              cx = centerX;
                              cy = centerY;
                            } else if (total <= 6) {
                              // Circular pattern for small numbers
                              const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
                              const radius = maxRadius * 0.6;
                              cx = centerX + Math.cos(angle) * radius;
                              cy = centerY + Math.sin(angle) * radius;
                            } else {
                              // Spiral pattern for larger numbers
                              const spiralAngle = idx * 0.8;
                              const spiralRadius = maxRadius * 0.3 + (idx / total) * maxRadius * 0.5;
                              cx = centerX + Math.cos(spiralAngle) * spiralRadius;
                              cy = centerY + Math.sin(spiralAngle) * spiralRadius;
                            }
                            
                            const isHovered = hoveredProjectId === project.id;
                            const dotRadius = Math.min(width, height) * 0.035;
                            
                            return (
                              <g key={project.id}>
                                {/* Pulse animation for hovered */}
                                {isHovered && (
                                  <circle
                                    cx={cx}
                                    cy={cy}
                                    r={dotRadius * 2.5}
                                    fill="#F97316"
                                    opacity="0.3"
                                    className="animate-ping"
                                  />
                                )}
                                {/* Outer ring */}
                                <circle
                                  cx={cx}
                                  cy={cy}
                                  r={isHovered ? dotRadius * 1.6 : dotRadius * 1.3}
                                  fill="white"
                                  className="transition-all duration-300"
                                  style={{ 
                                    filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.15))',
                                  }}
                                />
                                {/* Main dot */}
                                <circle
                                  cx={cx}
                                  cy={cy}
                                  r={isHovered ? dotRadius * 1.3 : dotRadius}
                                  fill={isHovered ? "#EA580C" : "#F97316"}
                                  className="cursor-pointer transition-all duration-300"
                                  onClick={() => { closeProvinceModal(); openProject(project); }}
                                  onMouseEnter={() => setHoveredProjectId(project.id)}
                                  onMouseLeave={() => setHoveredProjectId(null)}
                                />
                                {/* Number label */}
                                <text
                                  x={cx}
                                  y={cy}
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fill="white"
                                  fontSize={dotRadius * 1}
                                  fontWeight="bold"
                                  className="pointer-events-none"
                                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
                                >
                                  {idx + 1}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                        
                        {/* Hover Info Card */}
                        {hoveredProjectId && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-3 shadow-xl border border-orange-200"
                          >
                            {(() => {
                              const project = provinceProjects.find(p => p.id === hoveredProjectId);
                              if (!project) return null;
                              const CategoryIcon = getCategoryIcon(project.category);
                              return (
                                <div className="flex items-center gap-3">
                                  <img
                                    {...photo(project.images[0], '56px')}
                                    alt={tx(project.title)}
                                    className="w-14 h-14 rounded-lg object-cover"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1 mb-0.5">
                                      <CategoryIcon className="w-3 h-3 text-kb-orange" />
                                      <span className="text-[10px] text-kb-gray">{getCategoryName(project.category)}</span>
                                    </div>
                                    <p className="font-bold text-sm text-kb-dark truncate">{tx(project.title)}</p>
                                    {project.costSaving && <p className="text-xs text-green-600 font-medium">฿{project.costSaving.split(' - ')[0]}{t('/เดือน', '/month')}</p>}
                                  </div>
                                </div>
                              );
                            })()}
                          </motion.div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center text-kb-gray">
                        <MapPin className="w-16 h-16 mx-auto mb-4 text-kb-orange/30" />
                        <p>{t('ไม่พบข้อมูลรูปร่างจังหวัด', 'Province shape not available')}</p>
                      </div>
                    )}
                    
                    {/* Legend */}
                    <div className="absolute top-4 right-4 bg-white/90 rounded-lg px-3 py-2 shadow-md">
                      <p className="text-xs font-bold text-kb-dark mb-1">{t('คำแนะนำ', 'Tip')}</p>
                      <p className="text-[10px] text-kb-gray">{t('คลิกที่จุดเพื่อดูโปรเจกต์', 'Click a dot to view a project')}</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-kb-gray">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>{t('คลิกเพื่อดูรายละเอียดโปรเจกต์', 'Click a project to see its details')}</span>
                    </div>
                    <button
                      onClick={closeProvinceModal}
                      className="btn-kb-ghost !px-5 !py-2 text-sm"
                    >
                      {t('ปิด', 'Close')}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center p-4"
              onClick={closeProject}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[1.25rem] shadow-2xl w-full max-w-6xl max-h-[90vh] mobile-project-modal overflow-hidden flex flex-col lg:flex-row relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Mobile Close Button - Top Right */}
                <button
                  onClick={closeProject}
                  className="block sm:hidden w-12 h-12 rounded-full flex items-center justify-center transition-all mobile-close-button-top bg-white shadow-lg border border-gray-200 hover:bg-gray-50"
                >
                  <X className="w-6 h-6 text-kb-dark" />
                </button>
                <div className="lg:w-1/2 bg-gray-100 flex flex-col">
                  <div className="flex-1 relative flex items-center justify-center p-4 min-h-[300px] lg:min-h-0">
                    <motion.img
                      key={currentImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      {...photo(selectedProject.images[currentImage], '(max-width: 1023px) 100vw, 50vw')}
                      alt={tx(selectedProject.title)}
                      className="max-w-full max-h-[50vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-2xl shadow-lg"
                    />
                    
                    <button
                      onClick={(e) => { e.stopPropagation(); prevImage(); }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white shadow-lg rounded-full flex items-center justify-center transition-all"
                    >
                      <ChevronLeft className="w-5 h-5 text-kb-dark" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); nextImage(); }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white shadow-lg rounded-full flex items-center justify-center transition-all"
                    >
                      <ChevronRight className="w-5 h-5 text-kb-dark" />
                    </button>

                    <div className="absolute bottom-6 right-6 bg-black/70 text-white text-sm px-3 py-1.5 rounded-full font-medium">
                      {currentImage + 1} / {selectedProject.images.length}
                    </div>
                  </div>

                  <div className="bg-white/80 py-4 px-4 border-t border-gray-200">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {selectedProject.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => { e.stopPropagation(); setCurrentImage(idx); }}
                          className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                            idx === currentImage 
                              ? 'border-kb-orange ring-2 ring-kb-orange/30 scale-105' 
                              : 'border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img {...photo(img, '64px')} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2 flex flex-col max-h-[90vh] overflow-y-auto">
                  <div className="flex items-start justify-between p-6 pb-0 flex-shrink-0 mobile-project-header sticky top-0 bg-white z-10">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-gray-600">
                        <MapPin className="w-3.5 h-3.5" />
                        {t(placeName(selectedProject.location))}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{t('โปรเจกต์ที่', 'Project')} {selectedProject.id}</p>
                      </div>
                      {/* Desktop Close Button - Hidden on Mobile */}
                      <button
                        onClick={closeProject}
                        className="hidden sm:flex w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full items-center justify-center transition-all"
                      >
                        <X className="w-5 h-5 text-kb-dark" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-visible p-6 pt-4 mobile-project-content">
                    <h3 className="text-2xl lg:text-3xl font-bold text-kb-dark mb-3">{tx(selectedProject.title)}</h3>
                    <p className="text-kb-gray leading-relaxed mb-6">{t(selectedProject.description)}</p>

                    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 mb-8">
                      {[
                        { label: t('ขนาดระบบ', 'System size'), value: selectedProject.systemSize, unit: 'kWp' },
                        { label: t('พลังงานต่อปี', 'Annual energy'), value: selectedProject.annualEnergy, unit: t('kWh/ปี', 'kWh/yr') },
                        selectedProject.costSaving && { label: t('ประหยัดต่อเดือน', 'Monthly saving'), value: selectedProject.costSaving.split(' - ')[0], unit: t('บาท', 'THB') },
                        selectedProject.payback && { label: t('คืนทุน', 'Payback'), value: selectedProject.payback, unit: t('ปี', 'years') },
                      ].filter(Boolean).map((item, i, all) => (
                        <div key={item.label} className={`border-t-2 border-kb-orange pt-3 ${all.length === 3 && i === 2 ? 'col-span-2' : ''}`}>
                          <dt className="text-gray-600 text-sm">{item.label}</dt>
                          <dd className="font-heading font-bold text-kb-dark text-2xl sm:text-3xl lg:text-4xl leading-tight mt-1">{item.value} <span className="text-sm sm:text-base font-semibold text-gray-600">{item.unit}</span></dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mb-6">
                      <h4 className="font-bold text-kb-dark mb-3">{t('อุปกรณ์ที่ติดตั้ง', 'Installed equipment')}</h4>
                      <div>
                        {selectedProject.equipment.map((item, idx) => (
                          <div key={idx} className="flex items-start justify-between gap-6 border-t border-gray-200 py-2.5 text-[15px]">
                            <span className="text-gray-600 flex-shrink-0">{equipmentName(item.name)}</span>
                            <span className="text-kb-dark font-medium text-right">{tx(item.detail)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pb-4">
                      {selectedProject.warranty.length > 0 && (<>
                      <h4 className="font-bold text-kb-dark mb-3">{t('การรับประกัน', 'Warranty')}</h4>
                      <ul className="space-y-1.5 text-[15px] text-kb-dark">
                        {selectedProject.warranty.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5"><Check className="w-4 h-4 mt-1 text-kb-orange-dark flex-shrink-0" strokeWidth={3} />{t(item)}</li>
                        ))}
                      </ul>
                      </>)}
                      <Link to={`/projects/${selectedProject.slug}`} className="btn-kb mt-8">{t('เปิดหน้าเต็มของงานนี้', 'Open the full page')}</Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
