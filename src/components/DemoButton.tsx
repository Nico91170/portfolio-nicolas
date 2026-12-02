import React from 'react';
import { ctaPillClasses, ctaShineClasses } from './ctaStyles';

interface DemoButtonProps {
  label: string;
  /** Durée affichée dans une pastille, ex. « 1 min ». */
  duration?: string;
  size?: 'md' | 'lg';
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

// Bouton « Test Démo » : même langage visuel que LiveSiteButton, avec une pastille lecture et la durée de la vidéo.
const DemoButton: React.FC<DemoButtonProps> = ({ label, duration, size = 'md', onClick }) => {
  const sizeClasses = size === 'lg' ? 'pl-2 pr-5 py-2 text-base gap-3' : 'pl-1.5 pr-4 py-1.5 text-sm gap-2';
  const iconClasses = size === 'lg' ? 'h-8 w-8' : 'h-6 w-6';

  return (
    <button type="button" onClick={onClick} className={`group/demo ${ctaPillClasses} ${sizeClasses}`}>
      <span aria-hidden="true" className={`${ctaShineClasses} group-hover/demo:left-[120%]`} />
      {/* Pastille lecture */}
      <span
        aria-hidden="true"
        className={`relative flex shrink-0 items-center justify-center rounded-full bg-white text-[#e84393] shadow-md transition-transform duration-300 group-hover/demo:scale-110 ${iconClasses}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-1/2 w-1/2 translate-x-[1px]">
          <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.9-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
        </svg>
      </span>
      <span className="relative">{label}</span>
      {duration && (
        <span className="relative rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">{duration}</span>
      )}
    </button>
  );
};

export default DemoButton;
