import fs from 'fs';
import path from 'path';
import { describe, test, expect } from 'vitest';
import { projectsData, projectsDataEn } from './data/portfolioData';
import type { Project } from './types/portfolio';

// Chaque média local d'un projet (image, carrousel, vidéo de démo) doit exister dans public/ :
// sinon la carte, la fiche ou le bouton « Test Démo » s'afficheraient cassés une fois en ligne.
const publicDir = path.resolve(__dirname, '../public');

const localMedia = (project: Project): string[] =>
  [
    project.mediaUrl,
    ...(project.additionalMedia ?? []).map((media) => media.url),
    project.demoVideo?.src,
    project.demoVideo?.poster,
  ].filter((url): url is string => Boolean(url) && (url as string).startsWith('/'));

describe('project media files', () => {
  test.each([...projectsData, ...projectsDataEn].map((p) => [p.title, p] as const))(
    '%s: every local media file exists in public/',
    (_title, project) => {
      for (const url of localMedia(project)) {
        expect(fs.existsSync(path.join(publicDir, url)), `Fichier manquant : public${url}`).toBe(true);
      }
    }
  );

  test('French and English versions share the same media and demo video', () => {
    for (const fr of projectsData) {
      const en = projectsDataEn.find((p) => p.id === fr.id);
      expect(en, `Projet ${fr.id} absent de projectsDataEn`).toBeTruthy();
      expect(localMedia(en as Project)).toEqual(localMedia(fr));
    }
  });
});
