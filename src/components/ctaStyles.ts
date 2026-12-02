// Styles partagés par les boutons d'appel à l'action (site en ligne, démo) :
// dégradé framboise qui glisse au survol, halo, légère levée et anneau de focus clavier.
export const ctaPillClasses =
  'relative inline-flex items-center overflow-hidden rounded-full bg-gradient-to-r from-[#e84393] via-[#fd79a8] to-[#e84393] bg-[length:200%_100%] bg-left hover:bg-right font-bold text-white shadow-lg shadow-[#e84393]/40 hover:shadow-xl hover:shadow-[#e84393]/60 hover:-translate-y-0.5 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2d3436]';

// Reflet oblique qui traverse le bouton : chaque bouton ajoute son déclencheur `group-hover/<nom>:left-[120%]`.
export const ctaShineClasses =
  'pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-[left] duration-700 ease-out motion-reduce:hidden';
