import React, { useState } from 'react';
import Modal from 'react-modal';
import { useLanguage } from '../context/LanguageContext';
import type { DemoVideo } from '../types/portfolio';

interface DemoVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  video: DemoVideo;
}

// Lecteur de la vidéo de démo d'un projet. Il s'ouvre par-dessus la fiche projet (z-[60] contre z-50)
// et lance la lecture dès l'ouverture, déclenchée par un clic : le son est donc autorisé.
const DemoVideoModal: React.FC<DemoVideoModalProps> = ({ isOpen, onClose, title, video }) => {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [hasError, setHasError] = useState(false);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel={isEn ? `Demo video: ${title}` : `Vidéo de démo : ${title}`}
      overlayClassName="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
      className="relative w-full max-w-5xl outline-none"
    >
      <div className="overflow-hidden rounded-2xl border border-[#b2bec3]/20 bg-[#1e2324] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#b2bec3]/15 px-5 py-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-[#fd79a8]">
              {isEn ? 'Gameplay demo' : 'Démo de gameplay'}
              {video.duration && ` • ${video.duration}`}
            </p>
            <h2 className="truncate text-lg font-semibold text-white">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close video' : 'Fermer la vidéo'}
            className="shrink-0 rounded-lg p-2 text-[#b2bec3] transition-colors duration-300 hover:bg-[#2d3436] hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {hasError ? (
          <div className="relative aspect-video bg-black">
            {video.poster && <img src={video.poster} alt="" className="h-full w-full object-cover opacity-30" />}
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <p role="status" className="rounded-lg bg-black/75 px-4 py-2 text-center font-semibold text-white">
                {isEn ? 'The demo video is not available right now.' : "La vidéo de démo n'est pas disponible pour le moment."}
              </p>
            </div>
          </div>
        ) : (
          <video
            src={video.src}
            poster={video.poster}
            title={title}
            controls
            autoPlay
            playsInline
            preload="metadata"
            onError={() => setHasError(true)}
            // Agrandissement sans lissage : le pixel art reste net
            className="block aspect-video w-full bg-black [image-rendering:pixelated]"
          />
        )}
      </div>
    </Modal>
  );
};

export default DemoVideoModal;
