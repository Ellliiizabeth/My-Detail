import { motion } from 'motion/react';
import { ArrowRight, Mail, Github, Linkedin, Twitter, Download } from 'lucide-react';
import portraitPhoto from '../assets/photo.jpg';

interface HomePageProps {
  language: 'zh' | 'en';
  onNavigate: (page: string) => void;
}

export function HomePage({ language, onNavigate }: HomePageProps) {
  const aboutContent = {
    zh: {
      myWords: {
        title: '简介',
        text: '一个创造者。'
      },
      interests: {
        title: '兴趣爱好',
        items: ['旅行', '新技术', '视觉设计', '写作', '摄影']
      },
      skills: {
        title: '技能',
        items: [
          '数据分析 - Excel, SPSS',
          '前端开发 - Python, HTML, JS',
          '交互&平面设计 - PS, PPT, Figma, Canva',
          '视频制作 - FinalCut,AE',
          'AIGC - Midjourney, Hailuo, Dreamina'
        ]
      },
      contact: {
        title: '联系方式',
        email: 'leeellliiizabeth@gmail.com'
      }
    },
    en: {
      myWords: {
        title: 'Introduction',
        text: 'A creator.'
      },
      interests: {
        title: 'Interests & Hobbies',
        items: ['Travel & Adventure', 'Music & Art', 'Photography', 'New Tech', 'Visual Design', 'Free Creation']
      },
      skills: {
        title: 'Skills',
        items: [
          'Data Analysis - Excel, SPSS',
          'Programming - Python, HTML, JS',
          'Design - PS, PPT, Figma, Canva',
          'Video - FinalCut, AE',
          'AIGC - Midjourney, Hailuo, Dreamina'
        ]
      },
      contact: {
        title: 'Contact',
        email: 'leeellliiizabeth@gmail.com',
      }
    }
  };

  const socialLinks = [
    { icon: Mail, href: 'mailto:leeellliiizabeth@gmail.com', label: 'Email' },
    { icon: Github, href: 'https://github.com/Ellliiizabeth', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' }
  ];

  const content = {
    zh: {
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
          items: ['Contact', 'Interests', 'Skills']
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="bg-[#1b1b1b]">
      {/* Cover Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      >
        {/* Main PORTFOLIO Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-black leading-[1.3] text-[#dbdbdb] text-center"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <p className="text-[15vw] md:text-[12vw] lg:text-[200px] xl:text-[280px]">PORTF</p>
            <p className="text-[15vw] md:text-[12vw] lg:text-[200px] xl:text-[280px]">OLIO</p>
          </motion.div>
        </div>

        {/* 2023 - Top Left */}
        <motion.p 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute font-bold leading-normal left-8 text-[#dbdbdb] text-[32px] md:text-[48px] lg:text-[60px] top-8"
          style={{ fontFamily: 'Playfair Display SC, serif' }}
        >
          2023 -
        </motion.p>

        {/* - 2026 Bottom Right */}
        <motion.p 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute font-bold leading-normal right-8 text-[#dbdbdb] text-[32px] md:text-[48px] lg:text-[60px] bottom-8"
          style={{ fontFamily: 'Playfair Display SC, serif' }}
        >
          - 2026
        </motion.p>

        {/* Name Box - Bottom Left */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute bg-[#dbdbdb] flex flex-col items-start justify-center leading-normal left-8 pb-2 pt-0 px-3 md:px-4 text-black bottom-8"
        >
          <p className="relative shrink-0 text-[24px] md:text-[30px] lg:text-[38px] font-normal" style={{ fontFamily: 'HYXinRenWenSongW, serif' }}>
            李梦伊
          </p>
          <p className="relative shrink-0 text-[20px] md:text-[24px] lg:text-[30px] text-nowrap font-normal" style={{ fontFamily: 'PingFang SC, sans-serif' }}>
            Mengyi Li
          </p>
        </motion.div>

        {/* Email - Center */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="absolute font-normal leading-tight left-1/2 -translate-x-1/2 text-[#dbdbdb] text-[18px] md:text-[24px] lg:text-[32px] top-[50%] translate-y-[-50%]"
          style={{ fontFamily: 'PingFang SC, sans-serif' }}
        >
          leeellliiizabeth@gmail.com
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-[#888] text-xs tracking-widest"
        >
          ↓ SCROLL
        </motion.div>
      </motion.div>

      {/* Navigation Section */}
      <div className="min-h-screen bg-[#1b1b1b]">
        <div className="container mx-auto px-8 md:px-16 py-16 md:py-24 max-w-7xl">
          {/* Navigation Sections */}
          <div className="space-y-1">
            {currentContent.sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {section.id === 'about' ? (
                  // About section with expanded content
                  <div className="w-full text-left py-16 border-b border-[#333]">
                    <div className="flex items-baseline gap-6 mb-10">
                      <span className="text-xs text-[#666] font-light tracking-widest">
                        {section.number}
                      </span>
                      <h2 className="text-3xl md:text-4xl text-[#dbdbdb] font-bold tracking-tight">
                        {section.title}
                      </h2>
                    </div>

                    {/* About Content */}
                    <div className="ml-14 space-y-16">
                      {/* Introduction with Photo */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <h3 className="text-base text-[#dbdbdb] font-semibold mb-6 tracking-tight">
                          {aboutContent[language].myWords.title}
                        </h3>
                        
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                          {/* Portrait Photo */}
                          <div className="w-40 h-40 md:w-48 md:h-48 shrink-0 bg-[#2a2a2a] overflow-hidden">
                            <img 
                              src={portraitPhoto}
                              alt="Portrait"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          {/* Introduction Text */}
                          <p className="text-sm text-[#999] leading-relaxed font-light max-w-2xl flex-1">
                            {aboutContent[language].myWords.text}
                          </p>
                        </div>
                      </motion.div>

                      {/* Contact, Interests, Skills Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                        {/* Contact */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 }}
                        >
                          <h3 className="text-base text-[#dbdbdb] font-semibold mb-4 tracking-tight">
                            {aboutContent[language].contact.title}
                          </h3>
                          
                          <p className="text-xs text-[#999] mb-4 font-light break-all">
                            {aboutContent[language].contact.email}
                          </p>

                          <div className="flex gap-3 mb-6">
                            {socialLinks.map((link) => {
                              const Icon = link.icon;
                              return (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#888] hover:text-[#dbdbdb] transition-colors"
                                  aria-label={link.label}
                                >
                                  <Icon className="w-4 h-4" />
                                </a>
                              );
                            })}
                          </div>

                        </motion.div>

                        {/* Interests */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 }}
                        >
                          <h3 className="text-base text-[#dbdbdb] font-semibold mb-4 tracking-tight">
                            {aboutContent[language].interests.title}
                          </h3>
                          <div className="space-y-2">
                            {aboutContent[language].interests.items.map((item, idx) => (
                              <div key={idx} className="text-xs text-[#999] font-light">
                                {item}
                              </div>
                            ))}
                          </div>
                        </motion.div>

                        {/* Skills */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 }}
                        >
                          <h3 className="text-base text-[#dbdbdb] font-semibold mb-4 tracking-tight">
                            {aboutContent[language].skills.title}
                          </h3>
                          <div className="space-y-2">
                            {aboutContent[language].skills.items.map((skill, idx) => (
                              <div key={idx} className="text-xs text-[#999] font-light">
                                {skill}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Other sections with navigation
                  <motion.button
                    onClick={() => onNavigate(section.id)}
                    whileHover={{ x: 8 }}
                    className="w-full text-left py-8 border-b border-[#333] group transition-colors hover:border-[#dbdbdb]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-baseline gap-6 mb-3">
                          <span className="text-xs text-[#666] font-light tracking-widest">
                            {section.number}
                          </span>
                          <h2 className="text-3xl md:text-4xl text-[#dbdbdb] font-bold tracking-tight">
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
                      <ArrowRight className="w-5 h-5 text-[#666] group-hover:text-[#dbdbdb] transition-colors mt-1 opacity-0 group-hover:opacity-100" />
                    </div>
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-32 text-xs text-[#666] font-light"
          >
            © 2026
          </motion.div>
        </div>
      </div>
    </div>
  );
}