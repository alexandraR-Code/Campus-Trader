import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  onClick?: () => void;
  /** Clases extra para el texto de la marca (p. ej. para ocultarlo en un menú minimizado). */
  textClassName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', onClick, textClassName = '' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B1F3A]';
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#0B1F3A';
  const chartColor = variant === 'light' ? '#F5B700' : '#047857';

  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 5L4 11.5L18 18L32 11.5L18 5Z"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.5V22.2C9.5 24.4 13.3 26.5 18 26.5C22.7 26.5 26.5 24.4 26.5 22.2V14.5"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31 12.2V19.5"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M7 29.5L14 23.5L19 26.2L29.5 17.5"
          stroke={chartColor}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 17.5H29.5V21.5"
          stroke={chartColor}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-display text-lg tracking-tight ${textColor} ${textClassName}`}>
        <span className="font-normal">Campus</span>{' '}
        <span className="font-bold">Trader</span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] rounded-md cursor-pointer"
        aria-label="Campus Trader Inicio"
      >
        {content}
      </button>
    );
  }

  return content;
};
