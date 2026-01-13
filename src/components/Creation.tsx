import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getProjectsByCategory, getPhotosGrouped, type Photo, type Project } from '../data/projects';
import imgImage11 from "@/assets/xgt-cover.png";
import imgImage12 from "@/assets/xgt-1.png";
import imgImage13 from "@/assets/xgt-2.png";
import imgImage10 from "@/assets/xgt-3.png";
import imgImage26 from "@/assets/xgt-4.png";
import imgImage27 from "@/assets/visual-2.png";
import imgImage23 from "@/assets/Info-2.png";
import imgImage24 from "@/assets/fleeting-3.png";
import imgImage2 from '@/assets/fzzt-2.png';
import imgImage3 from '@/assets/fzzt-3.png';

interface CreationProps {
  language: 'zh' | 'en';
  onBack?: () => void;
  onProjectClick?: (projectId: string) => void;
}

export function Creation({ language, onBack, onProjectClick }: CreationProps) {
  const [activeCategory, setActiveCategory] = useState(0);

  const content = {
    zh: {
      title: '创作作品',
      categories: [
        '数据故事与可视化',
        '系统',
        '媒体内容',
        '设计',
        '摄影'
      ]
    },
    en: {
      title: 'Creation',
      categories: [
        'Data Story & Visualization',
        'System',
        'Media Content',
        'Design',
        'Photography'
      ]
    }
  };

  const currentContent = content[language];
  const currentCategory = currentContent.categories[activeCategory];
  
  // Map Chinese categories to English for data lookup
  const categoryMap: Record<string, string> = {
    '数据故事与可视化': 'Data Story & Visualization',
    '系统': 'System',
    '媒体内容': 'Media Content',
    '设计': 'Design',
    '摄影': 'Photography'
  };
  
  const englishCategory = categoryMap[currentCategory] || currentCategory;
  const categoryProjects = getProjectsByCategory(englishCategory);
  const isDesignCategory = englishCategory === 'Design';
  const isPhotographyCategory = englishCategory === 'Photography';
  const groupedPhotos = isPhotographyCategory ? getPhotosGrouped() : null;

  // Project images mapping for thumbnails
  const projectImages = [
    [imgImage11, imgImage12, imgImage13, imgImage10, imgImage12],
    [imgImage23, imgImage24, imgImage26, imgImage27],
    [imgImage2, imgImage3, imgImage26, imgImage27],
    [imgImage23, imgImage24, imgImage10],
    [imgImage11, imgImage13]
  ];

  return (
    <section className="min-h-screen bg-[#1b1b1b]">
      <div className="container mx-auto px-8 md:px-16 py-12 max-w-7xl">
        {onBack && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onBack}
            className="flex items-center gap-2 text-[#aaa] hover:text-[#dbdbdb] mb-16 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{language === 'zh' ? '返回' : 'Back'}</span>
          </motion.button>
        )}
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl text-[#dbdbdb] font-bold tracking-tight mb-8">
            {currentContent.title}
          </h1>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 border-b border-[#333]">
            {currentContent.categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(index)}
                className={`px-6 py-3 text-sm transition-colors border-b-2 ${
                  activeCategory === index
                    ? 'border-[#dbdbdb] text-[#dbdbdb] font-semibold'
                    : 'border-transparent text-[#888] hover:text-[#dbdbdb]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {isPhotographyCategory && groupedPhotos ? (
            // Photography category with location groups
            <div className="space-y-16">
              {Array.from(groupedPhotos.entries()).map(([locationYear, photos], groupIndex) => {
                const [location, year] = locationYear.split(', ');
                const displayLocation = language === 'zh' ? location : photos[0].locationEn;
                
                return (
                  <motion.div
                    key={locationYear}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: groupIndex * 0.1 }}
                  >
                    {/* Location and Year Header */}
                    <h3 className="text-xl text-[#dbdbdb] font-bold tracking-tight mb-6">
                      {displayLocation}, {year}
                    </h3>
                    
                    {/* Photo Grid - Masonry Layout */}
                    <style>{`
                      .photo-masonry { column-count: 2; column-gap: 1rem; }
                      @media (min-width: 768px) { .photo-masonry { column-count: 3; } }
                    `}</style>
                    <div className="photo-masonry">
                      {photos.map((photo, index) => (
                        <motion.div
                          key={photo.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: groupIndex * 0.1 + index * 0.05 }}
                          className="mb-4 break-inside-avoid"
                        >
                          <img
                            src={photo.image}
                            alt={`${displayLocation} ${year}`}
                            className="w-full h-auto block"
                            style={{ borderRadius: '2px' }}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : isDesignCategory ? (
            <div 
              style={{ 
                columnCount: 3, 
                columnGap: '0.8rem',
                width: '100%' 
              }}
            >
              {categoryProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  style={{ 
                    breakInside: 'avoid', 
                    marginBottom: '0.65rem',
                    width: '100%'
                  }}
                >
                  <div className="w-full bg-[#f0f0ed] overflow-hidden">
                    <img
                      src={project.images[0]}
                      alt={language === 'zh' ? project.title : project.titleEn}
                      className="block w-full h-auto"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h4 className="text-sm text-[#dbdbdb] font-light px-2">
                      {language === 'zh' ? project.title : project.titleEn}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            // Regular grid layout for other categories
            <div className="max-w-5xl mx-auto space-y-6">
              {categoryProjects.map((project, index) => {
                const currentCategoryImages = projectImages[activeCategory] || [];
                const thumbnailImage = project.images[0] || currentCategoryImages[index % currentCategoryImages.length];
                
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group cursor-pointer flex gap-6 items-start hover:bg-[#222] transition-colors rounded-sm p-4 -mx-4"
                    onClick={() => onProjectClick && onProjectClick(project.id)}
                  >
                    {/* Image - Left Side */}
                    <div className="w-64 shrink-0">
                      <div className="aspect-[4/3] bg-[#2a2a2a] overflow-hidden">
                        <img
                          src={thumbnailImage}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    
                    {/* Content - Right Side */}
                    <div className="flex-1 pt-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-base text-[#dbdbdb] font-semibold group-hover:text-[#aaa] transition-colors">
                          {language === 'zh' ? project.title : project.titleEn}
                        </h3>
                        <span className="text-xs text-[#666] font-light shrink-0">{project.year}</span>
                      </div>
                      <p className="text-sm text-[#999] font-light leading-relaxed max-[500px]:hidden">
                        {language === 'zh' ? project.description : project.descriptionEn}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
