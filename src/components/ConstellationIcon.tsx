import React from 'react';
import { ConstellationId } from '../types/astronomy';

interface ConstellationIconProps {
  id: ConstellationId;
  className?: string;
}

const PATHS: Record<ConstellationId, string> = {
  aries: 'M6 17V9a4 4 0 0 1 6-3.46A4 4 0 0 1 18 9v8M12 5.5V19',
  taurus: 'M6 5a6 6 0 0 0 12 0M12 11a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z',
  gemini: 'M5 5h14M5 19h14M9 5v14M15 5v14',
  cancer: 'M5 9.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Zm9 5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0ZM7.5 7c4-1.5 8.5-.5 11.5 2.5M16.5 17c-4 1.5-8.5.5-11.5-2.5',
  leo: 'M7 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm2.2-1.5c1-4 3.5-7 6.3-7 2.2 0 3.5 1.8 2.5 4.5-.8 2.2-3 4-3 6.5 0 1.4 1 2.2 2.2 2.2 1 0 1.8-.6 2.2-1.4',
  virgo: 'M5 6v11M5 10c0-2.5 2-4 3.5-4S11 7.5 11 10v7M11 10c0-2.5 2-4 3.5-4S17 7.5 17 10v6.5c0 1.5 1 2.5 2.5 2.5M15 14c1.5 0 3.5 1.2 4 4',
  libra: 'M4 17.5h16M4 14h4.5a3.5 3.5 0 1 1 7 0H20',
  scorpius: 'M5 6v10M5 10c0-2.5 2-4 3.5-4S11 7.5 11 10v6M11 10c0-2.5 2-4 3.5-4S17 7.5 17 10v6.5c0 1.5 1 2.5 2.5 2.5l1.5-1.5',
  ophiuchus: 'M8 4v10a4 4 0 0 0 8 0V4M4.5 9.5c2.5-2 5 2 7.5 0s5 2 7.5 0',
  sagittarius: 'M5 19 19 5M12 5h7v7M7 11l6 6',
  capricornus: 'M5 6v8M5 9.5C5 7 7 5.5 8.5 5.5S11 7 11 9.5V16c0 2 1.5 3.5 3.5 3.5a3 3 0 1 0 0-6c-1.4 0-2.5.8-3 2',
  aquarius: 'M4 9l2.5-2.5L9 9l2.5-2.5L14 9l2.5-2.5L19 9M4 15l2.5-2.5L9 15l2.5-2.5L14 15l2.5-2.5L19 15',
  pisces: 'M7 4c3 4 3 12 0 16M17 4c-3 4-3 12 0 16M5 12h14'
};

export const ConstellationIcon: React.FC<ConstellationIconProps> = ({ id, className = 'w-4 h-4' }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d={PATHS[id]} />
    </svg>
  );
};
