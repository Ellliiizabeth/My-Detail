import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface NavigationPageProps {
  language: 'zh' | 'en';
  onNavigate: (page: string) => void;
}

export function NavigationPage({ language, onNavigate }: NavigationPageProps) {
  const content = {
    zh: {
      title: '李梦伊',
      subtitle: 'Portfolio 2023 - 2025',
      intro: '数据可视化设计师 / 创作者',
      sections: [
        {
          id: 'creation',
          number: '01',
          title: '创作作品',
          subtitle: 'Creation',
          items: ['数据可视化', '系统设计', '社交媒体', '平面设计', '摄影']
        },
        {
          id: 'experience',
          number: '02',
          title: '我的经历',
          subtitle: 'Experience',
          items: ['教育背景', '实习经历', '研究方向', '获得奖项']
        },
        {
          id: 'about',
          number: '03',
          title: '关于我',
          subtitle: 'About',
          items: ['联系方式', '兴趣爱好', '技能专长', '简历下载']
        }
      ]
    },
    en: {
      title: 'Li Mengyi',
      subtitle: 'Portfolio 2023 - 2025',
      intro: 'Data Visualization Designer / Creator',
      sections: [
        {
          id: 'creation',
          number: '01',
          title: 'Creation',
          subtitle: 'My Works',
          items: ['Data Visualization', 'System Design', 'Social Media', 'Graphic Design', 'Photography']
        },
        {
          id: 'experience',
          number: '02',
          title: 'Experience',
          subtitle: 'My Journey',
          items: ['Education', 'Internship', 'Research', 'Awards']
        },
        {
          id: 'about',
          number: '03',
          title: 'About',
          subtitle: 'Get to Know Me',
          items: ['Contact', 'Interests', 'Skills', 'Download CV']
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="container mx-auto px-8 md:px-16 py-16 md:py-24 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <h1 className="text-4xl md:text-5xl mb-3 text-[#2a2a2a] font-light tracking-tight">
            {currentContent.title}
          </h1>
          <p className="text-sm text-[#888] mb-2 tracking-wide">
            {currentContent.subtitle}
          </p>
          <p className="text-base text-[#666] font-light">
            {currentContent.intro}
          </p>
        </motion.div>

        {/* Navigation Sections */}
        <div className="space-y-1">
          {currentContent.sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <motion.button
                onClick={() => onNavigate(section.id)}
                whileHover={{ x: 8 }}
                className="w-full text-left py-8 border-b border-[#e5e5e0] group transition-colors hover:border-[#2a2a2a]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-baseline gap-6 mb-3">
                      <span className="text-xs text-[#aaa] font-light tracking-widest">
                        {section.number}
                      </span>
                      <h2 className="text-3xl md:text-4xl text-[#2a2a2a] font-light tracking-tight">
                        {section.title}
                      </h2>
                    </div>
                    <div className="ml-14 flex flex-wrap gap-x-6 gap-y-2">
                      {section.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="text-sm text-[#888] font-light"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#aaa] group-hover:text-[#2a2a2a] transition-colors mt-1 opacity-0 group-hover:opacity-100" />
                </div>
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-32 text-xs text-[#aaa] font-light"
        >
          © 2026
        </motion.div>
      </div>
    </div>
  );
}
