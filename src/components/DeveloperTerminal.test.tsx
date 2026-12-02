import '../setupTests';
import React from 'react';
import { test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DeveloperTerminal from './DeveloperTerminal';
import { projectsData, getProjectsData } from '../data/portfolioData';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

afterEach(() => {
  localStorage.clear();
});

// Rend le terminal ouvert ; avec `lang`, il est placé dans un vrai LanguageProvider.
const renderTerminal = (lang?: 'fr' | 'en', extra?: React.ReactNode) => {
  const props = {
    isOpen: true,
    onClose: vi.fn(),
    onDownloadCv: vi.fn(),
    onToggleTheme: vi.fn(),
    onNavigate: vi.fn(),
    projects: getProjectsData(lang ?? 'fr'),
  };
  const terminal = <DeveloperTerminal {...props} />;
  render(lang ? <LanguageProvider initialLang={lang}>{extra}{terminal}</LanguageProvider> : terminal);
  const input = screen.getByRole('textbox');
  const run = (command: string) => {
    fireEvent.change(input, { target: { value: command } });
    fireEvent.keyDown(input, { key: 'Enter' });
  };
  return { props, input, run };
};

const commandLines = () => screen.queryAllByText(/^nicolas@portfolio:~\$ /);

test('DeveloperTerminal does not render when isOpen is false', () => {
  render(
    <DeveloperTerminal
      isOpen={false}
      onClose={() => {}}
      onDownloadCv={() => {}}
      onToggleTheme={() => {}}
      onNavigate={() => {}}
      projects={projectsData}
    />
  );
  expect(screen.queryByPlaceholderText(/Tapez une commande/i)).not.toBeInTheDocument();
});

test('DeveloperTerminal renders prompt and banner when isOpen is true', () => {
  render(
    <DeveloperTerminal
      isOpen={true}
      onClose={() => {}}
      onDownloadCv={() => {}}
      onToggleTheme={() => {}}
      onNavigate={() => {}}
      projects={projectsData}
    />
  );
  expect(screen.getByPlaceholderText(/Tapez une commande/i)).toBeInTheDocument();
  expect(screen.getByText(/NICOLAS PIRES DE JESUS - INTERACTIVE DEVELOPER TERMINAL/i)).toBeInTheDocument();
  expect(screen.getByText('nicolas@portfolio:~$')).toBeInTheDocument();
});

test('DeveloperTerminal executes help command', () => {
  render(
    <DeveloperTerminal
      isOpen={true}
      onClose={() => {}}
      onDownloadCv={() => {}}
      onToggleTheme={() => {}}
      onNavigate={() => {}}
      projects={projectsData}
    />
  );

  const input = screen.getByPlaceholderText(/Tapez une commande/i);
  fireEvent.change(input, { target: { value: 'help' } });
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

  expect(screen.getAllByText(/commandes disponibles/i).length).toBeGreaterThanOrEqual(2);
  expect(screen.getByText(/Affiche ce menu d'aide/i)).toBeInTheDocument();
});

test('DeveloperTerminal executes skills command', () => {
  render(
    <DeveloperTerminal
      isOpen={true}
      onClose={() => {}}
      onDownloadCv={() => {}}
      onToggleTheme={() => {}}
      onNavigate={() => {}}
      projects={projectsData}
    />
  );

  const input = screen.getByPlaceholderText(/Tapez une commande/i);
  fireEvent.change(input, { target: { value: 'skills' } });
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

  expect(screen.getByText(/LANGAGES/i)).toBeInTheDocument();
  expect(screen.getByText(/FRONT-END/i)).toBeInTheDocument();
});

test('DeveloperTerminal executes clear command', () => {
  render(
    <DeveloperTerminal
      isOpen={true}
      onClose={() => {}}
      onDownloadCv={() => {}}
      onToggleTheme={() => {}}
      onNavigate={() => {}}
      projects={projectsData}
    />
  );

  const input = screen.getByPlaceholderText(/Tapez une commande/i);
  fireEvent.change(input, { target: { value: 'clear' } });
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

  expect(screen.queryByText(/NICOLAS PIRES DE JESUS - INTERACTIVE DEVELOPER TERMINAL/i)).not.toBeInTheDocument();
});

test('DeveloperTerminal answers every information command in French', () => {
  const { run } = renderTerminal();

  run('about');
  expect(screen.getByText(/Recherche active : Alternance/)).toBeInTheDocument();
  run('projects');
  expect(screen.getByText(/\[1\] Projet 1: /)).toBeInTheDocument();
  run('experiences');
  expect(screen.getByText(/NRJ Group \(2026-2027\) : Alternant/)).toBeInTheDocument();
  run('education');
  run('formations');
  expect(screen.getAllByText(/Licence Pro 3 Métiers/)).toHaveLength(2);
  run('certif');
  expect(screen.getByText(/Développement de jeux sur Unity - UDEMY/)).toBeInTheDocument();
  run('whoami');
  expect(screen.getByText(/recruteur-talentueux/)).toBeInTheDocument();
  run('sudo ls');
  expect(screen.getByText(/privilèges accordés/)).toBeInTheDocument();
  run('sudo rm -rf /');
  expect(screen.getByText(/Permission denied/)).toBeInTheDocument();
  run('foo');
  expect(screen.getByText(/Commande introuvable : "foo"/)).toBeInTheDocument();

  // Une commande vide n'ajoute rien à l'historique
  expect(commandLines()).toHaveLength(10);
  run('   ');
  expect(commandLines()).toHaveLength(10);
});

test('DeveloperTerminal action commands call the matching callbacks', () => {
  const { props, run } = renderTerminal();

  run('cv');
  expect(props.onDownloadCv).toHaveBeenCalledTimes(1);
  expect(screen.getByText(/Téléchargement du CV lancé/)).toBeInTheDocument();
  run('contact');
  expect(props.onNavigate).toHaveBeenCalledWith('contact');
  expect(screen.getByText(/Réponse sous 24h garantie/)).toBeInTheDocument();
  run('theme');
  expect(props.onToggleTheme).toHaveBeenCalledTimes(1);
  expect(screen.getByText(/Thème basculé avec succès/)).toBeInTheDocument();
  run('exit');
  run('quit');
  expect(props.onClose).toHaveBeenCalledTimes(2);
});

test('DeveloperTerminal navigates the command history with arrow keys', () => {
  const { input, run } = renderTerminal();
  const value = () => (input as HTMLInputElement).value;

  // Historique vide : rien ne change
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  expect(value()).toBe('');

  run('about');
  run('skills');
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  expect(value()).toBe('skills');
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  expect(value()).toBe('about');
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  expect(value()).toBe('about');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  expect(value()).toBe('skills');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  expect(value()).toBe('');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  expect(value()).toBe('');
});

test('DeveloperTerminal closes with Escape, the backdrop and header buttons', () => {
  const { props, input } = renderTerminal();

  fireEvent.keyDown(input, { key: 'Escape' });
  fireEvent.click(screen.getByRole('dialog'));
  fireEvent.click(input); // un clic dans la fenêtre ne ferme pas
  fireEvent.click(screen.getByRole('button', { name: 'Fermer le terminal' }));
  fireEvent.click(screen.getByRole('button', { name: 'ESC' }));
  expect(props.onClose).toHaveBeenCalledTimes(4);

  fireEvent.click(screen.getByRole('button', { name: 'Nettoyer le terminal' }));
  expect(screen.queryByText(/INTERACTIVE DEVELOPER TERMINAL/)).not.toBeInTheDocument();
});

test('DeveloperTerminal answers in English and switches language', () => {
  const { props, run } = renderTerminal('en');
  expect(screen.getByText(/Type "help" to display/)).toBeInTheDocument();

  run('help');
  expect(screen.getByText(new RegExp(`List of ${props.projects.length} projects`))).toBeInTheDocument();
  run('about');
  expect(screen.getByText(/Active Search/)).toBeInTheDocument();
  run('skills');
  expect(screen.getByText(/DATABASES/)).toBeInTheDocument();
  run('experiences');
  expect(screen.getByText(/NRJ Group \(2026-2027\): Full-Stack Developer Apprentice/)).toBeInTheDocument();
  run('education');
  expect(screen.getByText(/Bachelor's Degree in CS/)).toBeInTheDocument();
  run('certifications');
  expect(screen.getByText(/Video Game Development in Unity/)).toBeInTheDocument();
  run('cv');
  expect(screen.getByText(/Resume download started/)).toBeInTheDocument();
  run('contact');
  expect(screen.getByText(/24h response guaranteed/)).toBeInTheDocument();
  run('theme');
  expect(screen.getByText(/Theme toggled successfully/)).toBeInTheDocument();
  run('whoami');
  expect(screen.getByText(/talented-recruiter/)).toBeInTheDocument();
  run('sudo reboot');
  expect(screen.getByText(/Rate Limiting security active/)).toBeInTheDocument();
  run('sudo hire');
  expect(screen.getByText(/officially authorized to hire/)).toBeInTheDocument();
  run('bogus');
  expect(screen.getByText(/Command not found: "bogus"/)).toBeInTheDocument();

  run('lang fr');
  expect(screen.getAllByText(/Langue basculée en Français \(FR\)/)).toHaveLength(1);
  expect(screen.getByPlaceholderText(/Tapez une commande/)).toBeInTheDocument();
  run('lang en');
  expect(screen.getAllByText(/Language switched to English \(EN\)/)).toHaveLength(1);
  expect(screen.getByPlaceholderText(/Type a command/)).toBeInTheDocument();
  run('lang'); // bascule EN -> FR
  expect(screen.getAllByText(/Langue basculée en Français \(FR\)/)).toHaveLength(2);
  run('language'); // bascule FR -> EN
  expect(screen.getAllByText(/Language switched to English \(EN\)/)).toHaveLength(2);
});

test('DeveloperTerminal translates the welcome banner if the language changes before any command', () => {
  const LanguageSwitch = () => {
    const { toggleLanguage } = useLanguage();
    return <button onClick={toggleLanguage}>switch-lang</button>;
  };
  renderTerminal('fr', <LanguageSwitch />);
  expect(screen.getByText(/Tapez "help"/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'switch-lang' }));
  expect(screen.getByText(/Type "help"/)).toBeInTheDocument();
  expect(screen.queryByText(/Tapez "help"/)).not.toBeInTheDocument();
});
