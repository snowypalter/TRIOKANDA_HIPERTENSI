import React from 'react';

interface TensiCareLogoProps {
  size?: 'sm' | 'md' | 'lg';
  subtitle?: string;
  showTagline?: boolean;
  className?: string;
}

export const TensiCareLogo: React.FC<TensiCareLogoProps> = ({
  size = 'md',
  subtitle,
  showTagline = false,
  className = '',
}) => {
  const iconWrapClass =
    size === 'sm'
      ? 'w-8 h-8 rounded-xl'
      : size === 'lg'
        ? 'w-12 h-12 rounded-2xl'
        : 'w-9 h-9 rounded-xl';

  const svgSize = size === 'sm' ? 19 : size === 'lg' ? 27 : 21;

  const textClass =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-lg';

  const resolvedSubtitle = subtitle ?? (showTagline ? 'Pahami. Peduli. Kendalikan.' : undefined);

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`${iconWrapClass} bg-[#EAF5F0] border border-[#DCECE5] text-[#2A7B76] inline-flex items-center justify-center shrink-0 shadow-2xs`}
        aria-hidden="true"
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 23.5C14 23.5 4.5 17.6 4.5 10.6C4.5 7.4 7 5 10.1 5C11.9 5 13.4 5.9 14 7.2C14.6 5.9 16.1 5 17.9 5C21 5 23.5 7.4 23.5 10.6C23.5 17.6 14 23.5 14 23.5Z"
            stroke="var(--tc-teal)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="var(--tc-surface)"
          />
          <path
            d="M7.5 13.4H10.6L12.1 10.2L14 16.6L15.7 12.1L16.9 13.4H20.5"
            stroke="var(--tc-forest)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="inline-flex flex-col leading-none">
        <span className={`${textClass} font-extrabold tracking-tight font-heading`}>
          <span className="text-[#1B4D4A]">Tensi</span>
          <span className="text-[#2A7B76]">Care</span>
        </span>
        {resolvedSubtitle && (
          <span className="text-[11px] font-medium text-[#6B7476] mt-0.5 tracking-normal">
            {resolvedSubtitle}
          </span>
        )}
      </span>
    </span>
  );
};

export default TensiCareLogo;
