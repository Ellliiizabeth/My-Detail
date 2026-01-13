import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, ChevronRight } from 'lucide-react';
import { useState, useRef } from 'react';

export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  description: string;
  descriptionEn: string;
  images: string[];
  link?: string;
  tags: string[];
  year: string;
}

interface ProjectDetailProps {
  project: Project;
  language: 'zh' | 'en';
  onBack: () => void;
}

export function ProjectDetail({ project, language, onBack }: ProjectDetailProps) {
  const [showScrollHint, setShowScrollHint] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (showScrollHint && scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft > 20 || scrollLeft + clientWidth >= scrollWidth - 20) {
        setShowScrollHint(false);
      }
    }
  };

  return (
    <section className="min-h-screen bg-[#1b1b1b]">
      <div className="container mx-auto px-8 md:px-16 py-12 max-w-7xl">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onBack}
          className="flex items-center gap-2 text-[#aaa] hover:text-[#dbdbdb] mb-16 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">{language === 'zh' ? '返回作品列表' : 'Back to Projects'}</span>
        </motion.button>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-4 text-xs text-[#888] tracking-widest">
            <span>{project.year}</span>
            <span>•</span>
            <span>{project.category}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl text-[#dbdbdb] font-light tracking-tight mb-8">
            {language === 'zh' ? project.title : project.titleEn}
          </h1>

          <p className="text-base md:text-lg text-[#999] leading-relaxed font-light mb-8">
            {language === 'zh' ? project.description : project.descriptionEn}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs text-[#888] px-3 py-1 border border-[#333]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* External Link */}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#dbdbdb] hover:text-[#aaa] transition-colors border-b border-[#dbdbdb] pb-1"
            >
              <span>{language === 'zh' ? '查看项目' : 'View Project'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </motion.div>

        {/* Project Images - Horizontal Scroll with Mixed Layout */}
        <div className="relative">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto overflow-y-hidden pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {project.images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="shrink-0"
              >
                <div className="h-[500px] bg-[#2a2a2a] overflow-hidden">
                  <img
                    src={image}
                    alt={`${project.title} - ${index + 1}`}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Scroll Hint */}
          {showScrollHint && project.images.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
            >
              <div className="flex items-center gap-2 text-xs text-[#666] bg-gradient-to-l from-[#1b1b1b] via-[#1b1b1b] to-transparent pl-16 pr-4 py-2">
                <span className="whitespace-nowrap">{language === 'zh' ? '滑动查看更多' : 'Scroll for more'}</span>
                <ChevronRight className="w-4 h-4 animate-pulse" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Back Button at Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 pt-12 border-t border-[#333]"
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#dbdbdb] hover:text-[#aaa] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'zh' ? '返回作品列表' : 'Back to Projects'}</span>
          </button>
        </motion.div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}