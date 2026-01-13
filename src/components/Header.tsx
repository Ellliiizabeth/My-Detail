import { motion } from 'motion/react';
import { Home } from 'lucide-react';

interface HeaderProps {
  language: 'zh' | 'en';
  onLanguageChange: (lang: 'zh' | 'en') => void;
  onHomeClick?: () => void;
  showHome?: boolean;
}

export function Header({ language, onLanguageChange, onHomeClick, showHome = false }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#1b1b1b]/95 backdrop-blur-sm border-b border-[#333]"
    >
      <div className="container mx-auto px-8 md:px-16 py-6 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-6">
          {showHome && onHomeClick && (
            <button
              onClick={onHomeClick}
              className="text-[#dbdbdb] hover:text-[#aaa] transition-colors"
              aria-label={language === 'zh' ? '返回首页' : 'Back to Home'}
            >
              <Home className="w-5 h-5" />
            </button>
          )}
          <span className="text-sm text-[#dbdbdb] font-light tracking-wide">
            {language === 'zh' ? '李梦伊' : 'Li Mengyi'}
          </span>
        </div>

        <button
          onClick={() => onLanguageChange(language === 'zh' ? 'en' : 'zh')}
          className="text-xs text-[#aaa] hover:text-[#dbdbdb] transition-colors tracking-widest"
        >
          {language === 'zh' ? 'EN' : '中文'}
        </button>
      </div>
    </motion.header>
  );
}