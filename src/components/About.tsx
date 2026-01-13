import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Twitter, Download, ArrowLeft } from 'lucide-react';

interface AboutProps {
  language: 'zh' | 'en';
  onBack?: () => void;
}

export function About({ language, onBack }: AboutProps) {
  const content = {
    zh: {
      title: '关于我',
      myWords: {
        title: '简介',
        text: '一个创造者。'
      },
      interests: {
        title: '兴趣爱好',
        items: ['旅行探险', '音乐艺术', '咖啡文化', '新技术', '视觉设计', '自由创作']
      },
      skills: {
        title: '技能',
        items: [
          'Data Visualization',
          'UI/UX Design',
          'Photography',
          'Brand Design',
          'Interactive Design',
          'Content Creation',
          'Social Media',
          'System Design'
        ]
      },
      contact: {
        title: '联系方式',
        email: 'hello@example.com',
        downloadCV: '下载简历'
      }
    },
    en: {
      title: 'About Me',
      myWords: {
        title: 'Introduction',
        text: 'A creator'
      },
      interests: {
        title: 'Interests & Hobbies',
        items: ['Travel & Adventure', 'Music & Art', 'Coffee Culture', 'New Tech', 'Visual Design', 'Free Creation']
      },
      skills: {
        title: 'Skills',
        items: [
          'Data Visualization',
          'UI/UX Design',
          'Photography',
          'Brand Design',
          'Interactive Design',
          'Content Creation',
          'Social Media',
          'System Design'
        ]
      },
      contact: {
        title: 'Contact',
        email: 'hello@example.com',
        downloadCV: 'Download CV'
      }
    }
  };

  const currentContent = content[language];

  const socialLinks = [
    { icon: Mail, href: 'mailto:hello@example.com', label: 'Email' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' }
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
          className="mb-20"
        >
          <h1 className="text-4xl md:text-5xl text-[#dbdbdb] font-bold tracking-tight">
            {currentContent.title}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-20">
          {/* My Words */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h2 className="text-xl text-[#dbdbdb] font-bold mb-6 tracking-tight">
              {currentContent.myWords.title}
            </h2>
            <p className="text-base text-[#999] leading-relaxed font-light max-w-3xl">
              {currentContent.myWords.text}
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-[#333] pt-8"
          >
            <h2 className="text-xl text-[#dbdbdb] font-bold mb-8 tracking-tight">
              {currentContent.contact.title}
            </h2>
            
            <p className="text-sm text-[#999] mb-8 font-light">{currentContent.contact.email}</p>

            <div className="flex gap-4 mb-8">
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
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            <button 
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/resume.pdf';
                link.download = 'Li_Mengyi_Resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="flex items-center gap-2 text-sm text-[#dbdbdb] border border-[#dbdbdb] px-6 py-3 hover:bg-[#dbdbdb] hover:text-[#1b1b1b] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{currentContent.contact.downloadCV}</span>
            </button>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-[#333] pt-8"
          >
            <h2 className="text-xl text-[#dbdbdb] font-bold mb-8 tracking-tight">
              {currentContent.interests.title}
            </h2>
            <div className="space-y-3">
              {currentContent.interests.items.map((item, index) => (
                <div key={index} className="text-sm text-[#999] font-light">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 border-t border-[#333] pt-8"
          >
            <h2 className="text-xl text-[#dbdbdb] font-bold mb-8 tracking-tight">
              {currentContent.skills.title}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentContent.skills.items.map((skill, index) => (
                <div key={index} className="text-sm text-[#999] font-light">
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-xs text-[#666] font-light"
        >
          <p>© 2026 {language === 'zh' ? '李梦伊' : 'Li Mengyi'}</p>
        </motion.div>
      </div>
    </section>
  );
}