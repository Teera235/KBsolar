import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Youtube, ExternalLink } from 'lucide-react';
import { useLang } from '../i18n';
import { SectionHeading } from './ui';

const YouTubeVideos = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const { t } = useLang();

  const videos = [
    {
      id: 'se8wBI5BoBA',
      title: t('ธุรกิจไม่สะดุด! รีวิว Solis 50kW + แบต High Volt', 'Keep your business running! Solis 50kW + High Volt battery review'),
      description: t('สำรองไฟโรงแรม อพาร์ทเม้นท์ ชั้น 1 ไฟดับก็ยังรอด', 'Backup power for a hotel and apartment ground floor that keeps going through outages'),
    },
    {
      id: 'qjJBaqn_HtI',
      title: t('รีวิว Solis 8kW จับคู่แบต BYD และแผง Aiko', 'Review: Solis 8kW paired with a BYD battery and Aiko panels'),
      description: t('ชาร์จรถ EV ได้ คืนทุนไวใน 5 ปี', 'Charges an EV, pays back in 5 years'),
    },
    {
      id: 'BPPscTnZMig',
      title: t('Sigenergy 10kW 1P สลับไฟ 0 วินาที', 'Sigenergy 10kW 1P with 0-second switchover'),
      description: t('ทำงานร่วมกับ On-Grid เดิม ไฟดับ ไฟตก ช่วยได้ 100%', 'Works with an existing On-Grid system and fully covers outages and voltage drops'),
    },
    {
      id: 'LDH-_5_Przw',
      title: t('Sigenergy เจาะลึก 3 โหมดชาร์จ V2X', 'Sigenergy deep dive: 3 V2X charging modes'),
      description: t('ดึงไฟรถมาใช้ในบ้าน ภัยธรรมชาติเข้า ไฟดับก็รอด!', 'Power your home from your car and get through outages and natural disasters!'),
    },
    {
      id: 'zzCjIS6j8WM',
      title: t('ATMOCE ติดตั้งกับอะไรก็ได้!', 'ATMOCE installs with almost anything!'),
      description: t('ทำ On-Grid เดิมๆ ให้เป็น Hybrid สำรองไฟเวลาไฟดับ', 'Turn an existing On-Grid system into a Hybrid with backup power during outages'),
    },
    {
      id: '__MG42V6lHc',
      title: 'Sigenergy 25kW + DC/AC EV Charger',
      description: t('Bi-directional V2X, V2H, AIKO PV สำรองไฟจัดเต็ม', 'Bi-directional V2X, V2H, AIKO PV with full backup power'),
    },
    {
      id: 'H-w_6PA0WbE',
      title: t('ATMOCE Micro Inverter @ 7-Eleven ลาว', 'ATMOCE Micro Inverter @ 7-Eleven Laos'),
      description: t('ที่แรกของ สปป.ลาว ลดค่าไฟกลางวัน คืนทุนเร็ว กำไรยาวๆ', 'The first in Laos (Lao PDR): lower daytime bills, fast payback, long-term returns'),
    }
  ];

  const getYouTubeThumbnail = (videoId) => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  return (
    <section id="videos" className="bg-kb-light py-14 md:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeading
          title={t('วิดีโอรีวิว', 'Project Review')}
          highlight={t('ผลงาน', 'Videos')}
          subtitle={t('รวมวิดีโอรีวิวการติดตั้งจริง พร้อมอธิบายระบบอย่างละเอียด จากช่อง i am teacher', 'Reviews of real installations with detailed system explanations, from the i am teacher channel')}
        />

        {/* Video Modal */}
        {activeVideo && (
          <motion.div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div 
              className="w-full max-w-5xl aspect-video"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                title={t('วิดีโอ YouTube', 'YouTube video')}
                className="w-full h-full rounded-2xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button 
                onClick={() => setActiveVideo(null)}
                aria-label={t('ปิดวิดีโอ', 'Close video')}
                className="absolute top-4 right-4 text-white bg-white/20 hover:bg-white/30 rounded-full p-2"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* Featured Video */}
        <motion.div
          className="mb-8 md:mb-12"
        >
          <div 
            className="card-kb-img relative aspect-video rounded-2xl cursor-pointer group transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
            onClick={() => setActiveVideo(videos[0].id)}
          >
            <img loading="lazy"
              src={getYouTubeThumbnail(videos[0].id)}
              alt={videos[0].title}
              className="w-full h-full object-cover"
            />
            
            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100">
                <Play className="w-8 h-8 lg:w-10 lg:h-10 text-kb-dark fill-kb-dark ml-1" />
              </div>
            </div>


          </div>

          {/* Title under the picture: the thumbnail already has its own words */}
          <div className="mt-5">
            <h3 className="text-kb-dark text-xl lg:text-3xl font-bold mb-2 !leading-snug">{videos[0].title}</h3>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed">{videos[0].description}</p>
          </div>
        </motion.div>

        {/* Video Grid */}
        <div className="flex max-md:-mr-4 max-md:pr-4 max-md:overflow-x-auto max-md:snap-x scrollbar-hide gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-6 md:gap-y-10">
          {videos.slice(1).map((video, index) => (
            <motion.div
              key={video.id}
              className="group cursor-pointer max-md:w-[72vw] max-md:flex-shrink-0 max-md:snap-start"
              onClick={() => setActiveVideo(video.id)}
            >
              <div className="card-kb-img relative aspect-video rounded-xl">
                <img loading="lazy"
                  src={getYouTubeThumbnail(video.id)}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors duration-500" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center transition-all duration-500 group-hover:opacity-100 group-hover:scale-105 motion-reduce:group-hover:scale-100">
                    <Play className="w-6 h-6 text-kb-dark fill-kb-dark ml-0.5" />
                  </div>
                </div>


              </div>

              <div className="pt-4">
                <h3 className="text-kb-dark text-lg font-semibold leading-snug group-hover:text-kb-orange-dark transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-gray-600 text-base mt-1.5 line-clamp-2">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          className="mt-8 md:mt-12"
        >
          <a
            href="https://www.youtube.com/@iamteacher7803"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-kb group"
          >
            <Youtube className="w-5 h-5" />
            {t('ดูวิดีโอทั้งหมดบน YouTube', 'Watch all videos on YouTube')}
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default YouTubeVideos;
