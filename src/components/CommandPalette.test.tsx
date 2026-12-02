import '../setupTests';
import React from 'react';
import { test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CommandPalette from './CommandPalette';
import { projectsData, getProjectsData, getCertificationsData } from '../data/portfolioData';
import { LanguageProvider } from '../context/LanguageContext';

afterEach(() => {
  localStorage.clear();
});

// Rend la palette ouverte avec projets, certifications et terminal ; avec `lang`, dans un vrai LanguageProvider.
const renderPalette = (lang?: 'fr' | 'en') => {
  const props = {
    isOpen: true,
    onClose: vi.fn(),
    onNavigate: vi.fn(),
    onToggleTheme: vi.fn(),
    onDownloadCv: vi.fn(),
    onCopyEmail: vi.fn(),
    onDownloadVCard: vi.fn(),
    onSelectProject: vi.fn(),
    onOpenTerminal: vi.fn(),
    projects: getProjectsData(lang ?? 'fr'),
    certifications: getCertificationsData(lang ?? 'fr'),
  };
  const palette = <CommandPalette {...props} />;
  render(lang ? <LanguageProvider initialLang={lang}>{palette}</LanguageProvider> : palette);
  return { props, input: screen.getByRole('textbox') };
};

test('CommandPalette does not render when isOpen is false', () => {
  render(
    <CommandPalette
      isOpen={false}
      onClose={() => {}}
      onNavigate={() => {}}
      onToggleTheme={() => {}}
      onDownloadCv={() => {}}
      onCopyEmail={() => {}}
      onDownloadVCard={() => {}}
      onSelectProject={() => {}}
      projects={projectsData}
    />
  );
  expect(screen.queryByPlaceholderText(/Rechercher une section/i)).not.toBeInTheDocument();
});

test('CommandPalette renders correctly when isOpen is true', () => {
  render(
    <CommandPalette
      isOpen={true}
      onClose={() => {}}
      onNavigate={() => {}}
      onToggleTheme={() => {}}
      onDownloadCv={() => {}}
      onCopyEmail={() => {}}
      onDownloadVCard={() => {}}
      onSelectProject={() => {}}
      projects={projectsData}
    />
  );
  expect(screen.getByPlaceholderText(/Rechercher une section/i)).toBeInTheDocument();
  expect(screen.getAllByText('Navigation').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Actions').length).toBeGreaterThan(0);
});

test('CommandPalette filters commands based on search input', () => {
  render(
    <CommandPalette
      isOpen={true}
      onClose={() => {}}
      onNavigate={() => {}}
      onToggleTheme={() => {}}
      onDownloadCv={() => {}}
      onCopyEmail={() => {}}
      onDownloadVCard={() => {}}
      onSelectProject={() => {}}
      projects={projectsData}
    />
  );

  const input = screen.getByPlaceholderText(/Rechercher une section/i);
  fireEvent.change(input, { target: { value: 'Télécharger' } });

  expect(screen.getByText(/Télécharger mon CV/i)).toBeInTheDocument();
  expect(screen.queryByText(/Section Expériences/i)).not.toBeInTheDocument();
});

test('CommandPalette triggers action on click and closes', () => {
  const handleDownloadCv = vi.fn();
  const handleClose = vi.fn();

  render(
    <CommandPalette
      isOpen={true}
      onClose={handleClose}
      onNavigate={() => {}}
      onToggleTheme={() => {}}
      onDownloadCv={handleDownloadCv}
      onCopyEmail={() => {}}
      onDownloadVCard={() => {}}
      onSelectProject={() => {}}
      projects={projectsData}
    />
  );

  const cvBtn = screen.getByText(/Télécharger mon CV/i);
  fireEvent.click(cvBtn);

  expect(handleDownloadCv).toHaveBeenCalledTimes(1);
  expect(handleClose).toHaveBeenCalledTimes(1);
});

test('CommandPalette closes on Escape key', () => {
  const handleClose = vi.fn();

  render(
    <CommandPalette
      isOpen={true}
      onClose={handleClose}
      onNavigate={() => {}}
      onToggleTheme={() => {}}
      onDownloadCv={() => {}}
      onCopyEmail={() => {}}
      onDownloadVCard={() => {}}
      onSelectProject={() => {}}
      projects={projectsData}
    />
  );

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(handleClose).toHaveBeenCalledTimes(1);
});

test('CommandPalette navigates results with the keyboard and runs the selected one', () => {
  const { props, input } = renderPalette();

  fireEvent.keyDown(input, { key: 'Enter' });
  expect(props.onNavigate).toHaveBeenLastCalledWith('accueil');

  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(props.onNavigate).toHaveBeenLastCalledWith('profil');

  // Remonter depuis le premier résultat revient au dernier (une certification)
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(props.onNavigate).toHaveBeenLastCalledWith('certifications');
  expect(props.onClose).toHaveBeenCalledTimes(3);

  fireEvent.keyDown(input, { key: 'Escape' });
  expect(props.onClose.mock.calls.length).toBeGreaterThan(3);
});

test('CommandPalette runs every navigation, action and project command on click', () => {
  const { props } = renderPalette();

  const sections: [string, string][] = [
    ['Accueil', 'accueil'],
    ['À Propos de Moi & Alternance', 'profil'],
    ['Compétences Techniques', 'competences'],
    ['Expériences Professionnelles', 'experiences'],
    ['Projets Réalisés', 'projets'],
    ['Formations & Diplômes', 'formations'],
    ['Certifications & Attestations', 'certifications'],
    ['Me Contacter', 'contact'],
  ];
  sections.forEach(([title, sectionId]) => {
    fireEvent.click(screen.getByText(title));
    expect(props.onNavigate).toHaveBeenLastCalledWith(sectionId);
  });

  fireEvent.click(screen.getByText('Télécharger mon CV (PDF)'));
  fireEvent.click(screen.getByText('Copier mon adresse e-mail'));
  fireEvent.click(screen.getByText('Télécharger ma fiche contact (vCard)'));
  fireEvent.click(screen.getByText('Basculer le Thème'));
  fireEvent.click(screen.getByText('Ouvrir le Terminal Développeur CLI'));
  expect(props.onDownloadCv).toHaveBeenCalledTimes(1);
  expect(props.onCopyEmail).toHaveBeenCalledTimes(1);
  expect(props.onDownloadVCard).toHaveBeenCalledTimes(1);
  expect(props.onToggleTheme).toHaveBeenCalledTimes(1);
  expect(props.onOpenTerminal).toHaveBeenCalledTimes(1);

  const firstProject = props.projects[0];
  fireEvent.click(screen.getByText(firstProject.title));
  expect(props.onSelectProject).toHaveBeenCalledWith(firstProject);

  const firstCertification = props.certifications[0];
  fireEvent.click(screen.getByText(firstCertification.title));
  expect(props.onNavigate).toHaveBeenLastCalledWith('certifications');

  expect(props.onClose).toHaveBeenCalledTimes(sections.length + 7);
});

test('CommandPalette filters by subtitle or category and shows an empty state', () => {
  const { props, input } = renderPalette();

  fireEvent.change(input, { target: { value: 'udemy' } });
  expect(screen.getByText('Développement de jeux sur Unity')).toBeInTheDocument();
  expect(screen.getByText('1 résultat')).toBeInTheDocument();

  fireEvent.change(input, { target: { value: 'actions' } });
  expect(screen.getByText('6 résultats')).toBeInTheDocument();

  fireEvent.change(input, { target: { value: 'zzzz' } });
  expect(screen.getByText(/Aucun résultat pour "zzzz"/)).toBeInTheDocument();
  expect(screen.getByText('0 résultat')).toBeInTheDocument();

  // Sans résultat, les touches ne déclenchent rien
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(props.onNavigate).not.toHaveBeenCalled();
  expect(props.onClose).not.toHaveBeenCalled();
});

test('CommandPalette selects the hovered result for Enter', () => {
  const { props, input } = renderPalette();

  fireEvent.mouseEnter(screen.getByText('Me Contacter').closest('button') as HTMLElement);
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(props.onNavigate).toHaveBeenCalledWith('contact');
});

test('CommandPalette closes on backdrop click but not on a click inside', () => {
  const { props, input } = renderPalette();

  fireEvent.click(input);
  expect(props.onClose).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('dialog'));
  expect(props.onClose).toHaveBeenCalledTimes(1);
});

test('CommandPalette is translated in English and switches the language', () => {
  const { props, input } = renderPalette('en');

  expect(screen.getByPlaceholderText('Search section, project, action...')).toBeInTheDocument();
  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getAllByText('Projects').length).toBe(props.projects.length);

  fireEvent.change(input, { target: { value: 'udemy' } });
  expect(screen.getByText('1 result')).toBeInTheDocument();
  fireEvent.change(input, { target: { value: 'actions' } });
  expect(screen.getByText('6 results')).toBeInTheDocument();
  fireEvent.change(input, { target: { value: 'zzzz' } });
  expect(screen.getByText(/No results for "zzzz"/)).toBeInTheDocument();

  fireEvent.change(input, { target: { value: '' } });
  fireEvent.click(screen.getByText('Passer en Français (🇫🇷 FR)'));
  expect(props.onClose).toHaveBeenCalledTimes(1);
  expect(screen.getByPlaceholderText(/Rechercher une section/)).toBeInTheDocument();
});
