import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'default' | 'onDark';
  compactOnMobile?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'default',
  compactOnMobile = false,
  className = '',
}) => {
  const { isDark, toggleTheme } = useTheme();

  const label = isDark ? 'Mode Terang' : 'Mode Gelap';
  const ariaLabel = isDark
    ? 'Beralih ke tema terang'
    : 'Beralih ke tema gelap kontras tinggi untuk pencahayaan redup';

  const colorClasses =
    variant === 'onDark'
      ? 'bg-white/10 hover:bg-white/20 border-white/25 text-white'
      : 'bg-white hover:bg-[#EAF5F0] border-[#E4E9E5] text-[#1B4D4A]';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`tc-press inline-flex items-center justify-center gap-1.5 rounded-full border font-semibold text-xs whitespace-nowrap shrink-0 min-h-[40px] ${
        compactOnMobile ? 'w-10 sm:w-auto px-0 sm:px-3.5' : 'px-3.5'
      } ${colorClasses} ${className}`}
    >
      {isDark ? (
        <Sun size={15} className="shrink-0 text-[#FFD573]" aria-hidden="true" />
      ) : (
        <Moon
          size={15}
          className={`shrink-0 ${variant === 'onDark' ? 'text-[#DCECE5]' : 'text-[#2A7B76]'}`}
          aria-hidden="true"
        />
      )}
      <span className={compactOnMobile ? 'hidden sm:inline' : 'inline'}>{label}</span>
    </button>
  );
};

export default ThemeToggle;
