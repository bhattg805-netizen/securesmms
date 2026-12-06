import React from 'react';
import { motion } from 'motion/react';
import { fetchPublicSettings } from '../lib/api.ts';

interface AnimatedLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  theme?: 'dark' | 'light' | 'auto';
  badgeText?: string;
  brandText?: string;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  theme = 'auto',
  badgeText = 'SMM PANEL',
  brandText,
}) => {
  const [logoImg, setLogoImg] = React.useState<string>('');
  const [siteName, setSiteName] = React.useState<string>('securesmm.in');

  React.useEffect(() => {
    const cachedLogo = localStorage.getItem('websiteLogo');
    const cachedName = localStorage.getItem('websiteName');
    if (cachedLogo) setLogoImg(cachedLogo);
    if (cachedName && cachedName.toLowerCase() !== 'ethicalsmm' && cachedName.toLowerCase() !== 'youthsmm') {
      setSiteName(cachedName);
    } else {
      setSiteName('securesmm.in');
    }

    fetchPublicSettings().then((data) => {
      if (data) {
        if (data.websiteLogo !== undefined) {
          setLogoImg(data.websiteLogo);
        }
        if (data.websiteName && data.websiteName.toLowerCase() !== 'ethicalsmm' && data.websiteName.toLowerCase() !== 'youthsmm') {
          setSiteName(data.websiteName);
        } else {
          setSiteName('securesmm.in');
        }
      }
    });
  }, []);

  const iconSizes = {
    xs: 'w-7 h-7',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-13 h-13',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    xs: 'text-sm sm:text-base',
    sm: 'text-base sm:text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
  };

  const rawName = brandText || siteName || 'securesmm.in';
  const name = rawName.toLowerCase() === 'ethicalsmm' || rawName.toLowerCase() === 'youthsmm' ? 'securesmm.in' : rawName;
  const mid = name.toLowerCase().includes('secure') ? 6 : Math.ceil(name.length / 2);
  const prefix = name.slice(0, mid);
  const suffix = name.slice(mid);

  const isSuffixLight = theme === 'dark';

  return (
    <div className={`inline-flex items-center space-x-2.5 select-none ${className}`}>
      {/* Dynamic Kinetic Emblem Container */}
      <motion.div
        className="relative flex items-center justify-center cursor-pointer group flex-shrink-0"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        {/* Glow Background Pulse */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-600 via-orange-500 to-rose-500 opacity-50 blur-md"
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.4, 0.75, 0.4],
            rotate: [0, 4, 0, -4, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Foreground Emblem Box */}
        <div
          className={`${iconSizes[size]} relative rounded-full bg-white border border-red-500/30 flex items-center justify-center overflow-hidden z-10 shadow-lg shadow-red-500/20`}
        >
          <img
            src={logoImg || '/assets/aistudio/image_d9183109.png'}
            alt={siteName}
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Orbiting particle ring */}
        <motion.div
          animate={{
            scale: [0.7, 1.3, 0.7],
            opacity: [0.3, 0.9, 0.3],
          }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-300 rounded-full blur-[0.5px] z-20"
        />
      </motion.div>

      {/* Brand Typography with dynamic animated accents */}
      {showText && (
        <div className="flex flex-col items-start leading-none">
          <div className="flex items-center">
            {/* "youth" Prefix in fiery vibrant gradient */}
            <span className={`${textSizes[size]} font-black tracking-tight bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 bg-clip-text text-transparent group-hover:brightness-110 transition-all font-display`}>
              {prefix}
            </span>

            {/* "smm" Suffix in bold high contrast with animated live pulse dot */}
            <span className={`${textSizes[size]} font-black tracking-tight ${isSuffixLight ? 'text-white' : 'text-gray-900'} ml-0.5 flex items-center font-display`}>
              {suffix}
              <motion.span
                className="inline-block w-1.5 h-1.5 rounded-full bg-red-600 ml-1 shadow-xs shadow-red-500/50"
                animate={{
                  scale: [1, 1.7, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>

          <div className="flex items-center space-x-1 mt-0.5">
            <span className="text-[8px] font-black uppercase tracking-wider text-red-600 bg-red-500/10 border border-red-500/20 px-1.5 py-0.2 rounded font-mono">
              {badgeText}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};


