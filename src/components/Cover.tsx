import { motion } from 'motion/react';

interface CoverProps {
  onEnter: () => void;
}

export function Cover({ onEnter }: CoverProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-[#1b1b1b] not-italic relative min-h-screen w-full flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={onEnter}
    >
      {/* Main PORTFOLIO Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-black leading-none text-[#dbdbdb] text-center"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          <p className="text-[15vw] md:text-[12vw] lg:text-[200px] xl:text-[280px] mb-[-0.15em]">PORTF</p>
          <p className="text-[15vw] md:text-[12vw] lg:text-[200px] xl:text-[280px]">OLIO</p>
        </motion.div>
      </div>

      {/* 2023 - Top Left */}
      <motion.p 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute font-bold leading-normal left-[5%] md:left-[8%] text-[#dbdbdb] text-[32px] md:text-[48px] lg:text-[60px] top-[5%] md:top-[8%]"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        2023 -
      </motion.p>

      {/* - 2026 Bottom Right */}
      <motion.p 
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute font-bold leading-normal right-[5%] md:right-[8%] text-[#dbdbdb] text-[32px] md:text-[48px] lg:text-[60px] bottom-[5%] md:bottom-[8%]"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        - 2026
      </motion.p>

      {/* Name Box - Bottom Left */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="absolute bg-[#dbdbdb] flex flex-col items-start justify-center leading-normal left-[5%] md:left-[8%] pb-3 pt-0 px-4 md:px-5 text-black bottom-[5%] md:bottom-[8%]"
      >
        <p className="relative shrink-0 text-[32px] md:text-[40px] lg:text-[50px] font-normal" style={{ fontFamily: 'var(--font-pingfang)' }}>
          李梦伊
        </p>
        <p className="relative shrink-0 text-[28px] md:text-[32px] lg:text-[40px] text-nowrap font-normal" style={{ fontFamily: 'var(--font-pingfang)' }}>
          Mengyi Li
        </p>
      </motion.div>

      {/* Email - Left Side */}
      <motion.p 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute font-normal leading-tight left-[5%] md:left-[8%] text-[#dbdbdb] text-[20px] md:text-[28px] lg:text-[36px] top-[50%] translate-y-[-50%]"
        style={{ fontFamily: 'var(--font-pingfang)' }}
      >
        leeellliiizabeth@gmail.com
      </motion.p>

      {/* Enter Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-[#dbdbdb] text-sm tracking-widest"
      >
        {/* Click to enter */}
      </motion.div>
    </motion.div>
  );
}