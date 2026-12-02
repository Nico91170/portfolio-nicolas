import React from 'react';

interface LiveSiteButtonProps {
  href: string;
  label: string;
  /** Texte lu uniquement par les lecteurs d'écran, ex. « (nouvel onglet) ». */
  newTabLabel: string;
  size?: 'md' | 'lg';
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

// Appel à l'action vers un site en ligne : dégradé framboise, halo, pastille « en ligne » et reflet au survol.
const LiveSiteButton: React.FC<LiveSiteButtonProps> = ({ href, label, newTabLabel, size = 'md', onClick }) => {
  const sizeClasses = size === 'lg' ? 'px-6 py-3 text-base gap-2.5' : 'px-4 py-2 text-sm gap-2';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`group/live relative inline-flex items-center overflow-hidden rounded-full bg-gradient-to-r from-[#e84393] via-[#fd79a8] to-[#e84393] bg-[length:200%_100%] bg-left hover:bg-right font-bold text-white shadow-lg shadow-[#e84393]/40 hover:shadow-xl hover:shadow-[#e84393]/60 hover:-translate-y-0.5 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2d3436] ${sizeClasses}`}
    >
      {/* Reflet qui traverse le bouton au survol */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-[left] duration-700 ease-out group-hover/live:left-[120%] motion-reduce:hidden"
      />
      {/* Pastille « en ligne » */}
      <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <span className="relative">{label}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relative h-4 w-4 transition-transform duration-300 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
      </svg>
      <span className="sr-only">{newTabLabel}</span>
    </a>
  );
};

export default LiveSiteButton;
