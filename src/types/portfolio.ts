export interface Technology {
  name: string;
  icon: string;
}

export interface AdditionalMedia {
  url: string;
  type: 'image' | 'video';
  caption?: string;
}

export interface ChallengeSolution {
  title: string;
  description: string;
}

export interface DemoVideo {
  /** Vidéo MP4 (H.264) servie depuis public/. */
  src: string;
  /** Image affichée avant la lecture. */
  poster?: string;
  /** Durée affichée sur le bouton, ex. « 1 min ». */
  duration?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  technologies: Technology[];
  codeLink?: string;
  demoLink?: string;
  /** Libellé du bouton de demoLink quand ce n'est pas un site (ex. « Télécharger (Windows) »). */
  demoLinkLabel?: string;
  /** Vidéo de démo ouverte par le bouton « Test Démo ». */
  demoVideo?: DemoVideo;
  additionalMedia?: AdditionalMedia[];
  challenges?: ChallengeSolution[];
  solutions?: ChallengeSolution[];
  category?: 'web' | 'api' | 'mobile' | string;
  statusBadge?: string;
  metrics?: string[];
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  pdfUrl: string;
}

export interface Experience {
  id: string;
  varName: string;
  comment: string;
  lineNum: number;
  contentLineNum: number;
  title: string;
  company: string;
  location?: string;
  period: string;
  logo: string;
  logoBg: string;
  responsibilities: string[];
  stack: string[];
}

