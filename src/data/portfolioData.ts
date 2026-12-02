import type { Project, Certification, Experience } from '../types/portfolio';

export const contactEmail = 'nicolas.piresdejesus91170@gmail.com';
export const availabilityStatus = "À l'écoute d'opportunités en alternance";
export const cvUrl = '/cv.pdf';

// Ajout d'un projet : lui donner l'id suivant (le plus élevé) dans projectsData ET projectsDataEn,
// avec un titre sans numéro. getProjectsData() affiche le plus récent en premier et ajoute
// automatiquement « Projet N: » / « Project N: » selon la position.
export const projectsData: Project[] = [
  {
    id: 1,
    title: "Mon Portfolio",
    category: 'web',
    statusBadge: "En Ligne • PWA",
    metrics: ['112 Tests Automatisés', 'Backend Serverless', 'Core Web Vitals 99+'],
    description: "Développement d'un portfolio web moderne, ultra-rapide et sécurisé avec React 19, TypeScript et Tailwind CSS. Intégration d'un backend serverless Node.js avec rate limiting, honeypot anti-bot, micro-animations, thème dynamique et support PWA.",
    mediaUrl: "/projects/portfolio-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'TailwindCSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170/portfolio-nicolas',
    demoLink: 'https://portfolio-nicolas-lyart.vercel.app/',
    challenges: [
      {
        title: "Performance & Core Web Vitals",
        description: "Maintenir un temps de chargement éclair (LCP < 1.2s, 60 FPS) malgré les animations 3D, le canvas interactif de particules et les nombreuses modales."
      },
      {
        title: "Sécurité Serverless Robuste",
        description: "Protéger l'API de contact contre le spam automatisé, le flood DDoS, les attaques XSS et les bots de scrapping sans compromettre l'UX."
      }
    ],
    solutions: [
      {
        title: "Code-Splitting & Optimisation CSS",
        description: "Découpage dynamique des chunks avec React.lazy, rendu hors-écran optimisé via content-visibility: auto, et préchargement prioritaire des assets clés."
      },
      {
        title: "Défense en Profondeur Multi-Niveaux",
        description: "Implémentation d'un rate limiter par IP, piège honeypot silencieux, time-trap de 2s, validation RFC 5322 et assainissement HTML strict."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/portfolio-mobile.svg",
        type: 'image',
        caption: "Version mobile responsive et ergonomique"
      },
      {
        url: "/projects/portfolio-preview.svg",
        type: 'image',
        caption: "Thème sombre framboise & fond animé interactif"
      }
    ]
  },
  {
    id: 2,
    title: "Application E-commerce",
    category: 'web',
    statusBadge: "Architecture MERN",
    metrics: ['Auth JWT Sécurisée', 'Panier Temps Réel', 'API REST Modulaire'],
    description: "Création d'une plateforme e-commerce complète avec React, Node.js, Express et MongoDB. Gestion des produits, catalogues dynamiques, paniers persistants, commandes et authentification utilisateur sécurisée par JWT.",
    mediaUrl: "/projects/ecommerce-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170',
    demoLink: '#',
    challenges: [
      {
        title: "Sécurité des Transactions & Données",
        description: "Protéger les données sensibles des utilisateurs, hacher les mots de passe et sécuriser l'accès aux routes privées (commandes, profil)."
      },
      {
        title: "Fluidité du Panier d'Achat",
        description: "Gérer les variations de stocks et synchroniser le panier en temps réel sans latence perçue par le client."
      }
    ],
    solutions: [
      {
        title: "Authentification JWT & Validation Serveur",
        description: "Mise en place de tokens JWT sécurisés (HttpOnly), hachage bcrypt et validation rigoureuse des schémas de données Mongoose."
      },
      {
        title: "Gestion d'État Centralisée & Cache",
        description: "Utilisation d'un state manager réactif pour le panier avec persistance locale et synchronisation asynchrone côté back-end."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/ecommerce-admin.svg",
        type: 'image',
        caption: "Tableau de bord d'administration et suivi des commandes"
      },
      {
        url: "/projects/ecommerce-product.svg",
        type: 'image',
        caption: "Catalogue interactif et fiche produit détaillée"
      }
    ]
  },
  {
    id: 3,
    title: "API de Gestion de Tâches",
    category: 'api',
    statusBadge: "Micro-Services & Docker",
    metrics: ['Documentation OpenAPI', 'ORM PostgreSQL', 'Dockerisé'],
    description: "Conception et déploiement d'une API RESTful haute performance pour la planification et le suivi de tâches d'équipe, construite avec Python, Django REST Framework et PostgreSQL, entièrement conteneurisée sous Docker.",
    mediaUrl: "/projects/api-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170',
    demoLink: '#',
    challenges: [
      {
        title: "Intégrité des Données & Relations Complexes",
        description: "Gérer des autorisations fines par projet/équipe (RBAC) tout en prévenant les requêtes N+1 et les ralentissements en base."
      },
      {
        title: "Standardisation & Déploiement Reproductible",
        description: "Garantir un environnement de développement et de production strictement identique pour l'ensemble des collaborateurs."
      }
    ],
    solutions: [
      {
        title: "Requêtes Optimisées & Permissions DRF",
        description: "Utilisation systématique de select_related/prefetch_related sur l'ORM Django, combinée à des classes de permission personnalisées."
      },
      {
        title: "Conteneurisation Multi-Services Docker",
        description: "Création d'un docker-compose orchestrant l'API Django, PostgreSQL et pgAdmin avec volumes persistants et variables d'environnement sécurisées."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/api-docs.svg",
        type: 'image',
        caption: "Documentation Swagger / OpenAPI interactive pour les développeurs"
      },
      {
        url: "/projects/api-schema.svg",
        type: 'image',
        caption: "Schéma relationnel et modélisation de la base PostgreSQL"
      }
    ]
  },
  {
    id: 4,
    title: "Jeu mobile Unity",
    category: 'mobile',
    statusBadge: "3D Temps Réel • 60 FPS",
    metrics: ['Shaders Mobiles', 'Object Pooling C#', 'Input Tactile Réactif'],
    description: "Création d'un jeu vidéo d'action 3D pour smartphone avec Unity et C#. Comprend des mécaniques de gameplay dynamiques, un moteur physique temps réel, des shaders optimisés et une interface tactile ergonomique.",
    mediaUrl: "/projects/unity-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'Unity', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg' },
      { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'Blender', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170',
    demoLink: '#',
    challenges: [
      {
        title: "Optimisation du Framerate Mobile (60 FPS)",
        description: "Maintenir un taux de 60 images par seconde constant sur un large éventail de smartphones tout en conservant des graphismes 3D immersifs."
      },
      {
        title: "Contrôles Tactiles Précis & Maniabilité",
        description: "Concevoir des mécaniques de contrôle tactile intuitives et réactives sans encombrer la lisibilité de l'écran de jeu."
      }
    ],
    solutions: [
      {
        title: "Object Pooling & Batching GPU",
        description: "Implémentation d'un système d'Object Pooling en C# évitant les allocations mémoire Garbage Collector, combiné au static batching et à l'occlusion culling."
      },
      {
        title: "Unity New Input System & Retours Ergonomiques",
        description: "Utilisation du nouveau système d'input Unity avec joysticks virtuels flottants, détection d'accélération et retours haptiques sur smartphone."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/unity-gameplay.svg",
        type: 'image',
        caption: "Phase de gameplay 3D avec contrôles tactiles"
      },
      {
        url: "/projects/unity-preview.svg",
        type: 'image',
        caption: "Modélisation 3D sous Blender et shaders mobiles Unity"
      }
    ]
  },
  {
    id: 5,
    title: "Site vitrine HA Service Nettoyage",
    category: 'web',
    statusBadge: "Client réel • En ligne",
    metrics: ['58 Tests Automatisés', 'Formulaire Anti-Spam Sécurisé', 'Responsive 320 → 1920 px'],
    description: "Site vitrine réalisé pour une entreprise de nettoyage de Corbeil-Essonnes (91) avec Next.js 16 (App Router), React 19, TypeScript strict et Tailwind CSS 4. Pages rendues côté serveur, formulaire de devis sécurisé (Zod, jetons HMAC, rate limiting Upstash, envoi Resend), SEO local, mentions légales et RGPD, déploiement Netlify.",
    mediaUrl: "/projects/ha-nettoyage-home.webp",
    mediaType: 'image',
    technologies: [
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'TailwindCSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Netlify', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg' },
    ],
    demoLink: 'https://ha-service-nettoyage.netlify.app/',
    challenges: [
      {
        title: "Des devis par email, sans spam ni faux succès",
        description: "Acheminer les demandes de devis vers la boîte mail du client sans base de données, bloquer robots et abus, et ne jamais afficher de confirmation si l'envoi a échoué."
      },
      {
        title: "Une entreprise réelle : conformité et confiance",
        description: "Publier un site légalement conforme (mentions légales, RGPD, crédits photo) et accessible, sans avis, chiffres ni promesses inventés."
      }
    ],
    solutions: [
      {
        title: "Défense en profondeur côté serveur",
        description: "Validation Zod partagée client/serveur, jeton antispam signé (HMAC), honeypot, limiteur distribué Upstash (IP, email, global), envoi Resend idempotent, reçu signé pour la page de confirmation et CSP à nonce."
      },
      {
        title: "Rigueur légale, accessibilité et tests",
        description: "Mentions légales issues du registre officiel, politique de confidentialité et registre des traitements, navigation clavier vérifiée avec axe-core et 58 tests automatisés (serveur et interface)."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/ha-nettoyage-mobile.webp",
        type: 'image',
        caption: "Version mobile : menu, barre d'appel et devis toujours accessibles"
      },
      {
        url: "/projects/ha-nettoyage-services.webp",
        type: 'image',
        caption: "Page « Nos services » : trois univers de prestations détaillés"
      },
      {
        url: "/projects/ha-nettoyage-contact.webp",
        type: 'image',
        caption: "Formulaire de demande de devis validé côté client et serveur"
      }
    ]
  },
  {
    id: 6,
    title: "Jeu Run & Gun 2.5D façon comics (Godot 4)",
    category: 'mobile',
    statusBadge: "En développement • Projet solo",
    metrics: ['235+ FPS en combat (1080p)', '92 scripts GDScript typés', 'Pixel art 3D par shader maison'],
    description: "Jeu d'action run & gun en 2.5D que je développe seul sous Godot 4.7 : Miami, 1987, mis en scène comme un comic book des années 80-90 (couverture de numéro, encarts, bulles, onomatopées). Les scènes sont en 3D puis redessinées en pixel art par un shader maison ; personnages, animations et décors sont générés par des scripts Python pour Blender. Deux missions sont déjà jouables, en route vers une démo d'environ 15 minutes.",
    mediaUrl: "/projects/godot-run-gun-combat.webp",
    mediaType: 'image',
    technologies: [
      { name: 'Godot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg' },
      { name: 'GDScript', icon: '' },
      { name: 'Blender', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    ],
    // Vidéo de gameplay de 30 s enregistrée en jeu, ouverte par le bouton « Test Démo ».
    demoVideo: { src: "/projects/godot-run-gun-demo.mp4", poster: "/projects/godot-run-gun-combat.webp", duration: "30 s" },
    challenges: [
      {
        title: "Une 3D qui se lit comme du pixel art",
        description: "Garder les atouts de la 3D (caméra, lumière, animations réutilisables) tout en obtenant un pixel art net et cohérent, sans dessiner chaque sprite à la main en développant seul."
      },
      {
        title: "Fluide en pleine action",
        description: "Tenir 60 FPS stables avec jusqu'à 25 ennemis et 150 projectiles à l'écran sur un PC portable milieu de gamme, sans saccade pendant les tirs et les explosions."
      }
    ],
    solutions: [
      {
        title: "Shader de post-traitement et pipeline procédural",
        description: "Un shader maison lit l'image, la profondeur et les normales pour produire de gros pixels entiers, une palette réduite avec trame ordonnée et un contour d'un pixel. Les personnages partagent un squelette et 19 animations jouées « en steps » à 12 images/s ; eux et les décors sont générés par des scripts Python pour Blender."
      },
      {
        title: "Pools d'objets, signaux et tests automatisés",
        description: "Projectiles, effets, onomatopées et ennemis sont recyclés par des pools (aucune instanciation en combat), les scènes communiquent par signaux et ressources personnalisées, et des tests automatisés rejouent les combats. Mesuré en 1080p pendant un combat : 235 à 268 images par seconde en moyenne."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/godot-run-gun-embuscade.webp",
        type: 'image',
        caption: "Fusillade à l'aube : encart narratif, bulles et tirs ennemis"
      },
      {
        url: "/projects/godot-run-gun-molotov.webp",
        type: 'image',
        caption: "Molotov par-dessus un muret, avec son onomatopée façon comics"
      },
      {
        url: "/projects/godot-run-gun-boulevard.webp",
        type: 'image',
        caption: "Décor de nuit entièrement généré par script, rendu en pixel art"
      },
      {
        url: "/projects/godot-run-gun-intro-boss.webp",
        type: 'image',
        caption: "Intro de boss en trois cases, filmées en direct dans le niveau"
      }
    ]
  },
  {
    id: 7,
    title: "Hub, lanceur de jeux façon console (Electron)",
    category: 'web',
    statusBadge: "Application de bureau • v0.3.0 publiée",
    metrics: ['4 boutiques détectées automatiquement', 'Navigation 100 % manette', 'Mises à jour automatiques via GitHub'],
    description: "Application de bureau Windows qui réunit tous mes jeux Steam, Epic Games, GOG et Xbox dans une interface façon console : carrousel 3D de jaquettes, fiches de jeu, temps de jeu mesuré et tirage « Je joue à quoi ce soir ? ». Développée avec Electron, React 19 et TypeScript strict, elle se pilote au clavier, à la souris ou entièrement à la manette, peut démarrer en plein écran avec Windows (mode console pour la télé) et se met à jour toute seule via GitHub Releases.",
    mediaUrl: "/projects/hub-launcher-carousel.webp",
    mediaType: 'image',
    technologies: [
      { name: 'Electron', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    ],
    // Le code est privé : seul l'installateur est publié sur un dépôt GitHub public.
    demoLink: 'https://github.com/Nico91170/hub-releases/releases/latest',
    demoLinkLabel: "Télécharger (Windows)",
    challenges: [
      {
        title: "Quatre boutiques, aucune API commune",
        description: "Chaque boutique range ses jeux à sa façon (fichiers VDF de Steam, manifestes Epic, registre Windows pour GOG, paquets Xbox protégés) sans API locale officielle, et il faut aussi retrouver jaquettes, fonds et temps de jeu."
      },
      {
        title: "Une vraie expérience console sur PC",
        description: "Tout faire depuis le canapé à la manette, fiches et paramètres compris, mesurer le temps de jeu même hors Steam et livrer les nouvelles versions sans réinstallation, dans une application Electron sécurisée."
      }
    ],
    solutions: [
      {
        title: "Un scanner par boutique, lancés en parallèle",
        description: "Parseur VDF maison pour Steam (bibliothèques, manifestes, temps de jeu), manifestes et cache catalogue pour Epic, registre lu via PowerShell pour GOG, appxmanifest pour Xbox. Les images viennent des caches locaux ou des catalogues publics (Steam, GOG, Microsoft Store), sinon une jaquette est générée ; un scanner en échec n'empêche pas les autres."
      },
      {
        title: "Navigation spatiale, suivi des processus et mises à jour silencieuses",
        description: "API Gamepad et navigation spatiale entre les éléments, temps de jeu mesuré en surveillant les processus Windows lancés depuis le dossier du jeu, rendu isolé (sandbox, contextIsolation, CSP, pont preload typé) et electron-updater qui installe les nouvelles versions publiées sur GitHub, le code restant privé."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/hub-launcher-details.webp",
        type: 'image',
        caption: "Fiche de jeu : temps de jeu, dernière partie, sessions et statut"
      },
      {
        url: "/projects/hub-launcher-grid.webp",
        type: 'image',
        caption: "Affichage en grille, avec onglets par boutique"
      },
      {
        url: "/projects/hub-launcher-random.webp",
        type: 'image',
        caption: "« Je joue à quoi ce soir ? » : tirage parmi les jeux pas encore terminés"
      },
      {
        url: "/projects/hub-launcher-settings.webp",
        type: 'image',
        caption: "Mode console : plein écran, démarrage avec Windows, taille de l'interface"
      }
    ]
  },
];

export const certificationsData: Certification[] = [
  {
    id: 1,
    title: "Développement de jeux sur Unity",
    issuer: "UDEMY",
    date: "3 Juillet 2025",
    pdfUrl: "/certifications/Certif_Unity_jeuMobile.pdf",
  },
  {
    id: 2,
    title: "BTS SIO SLAM (Solutions Logicielles et Applications Métiers)",
    issuer: "Éducation Nationale / Académie de Versailles",
    date: "Session Juillet 2025",
    pdfUrl: "/certifications/Attestation_BTS_SIO_SLAM.pdf",
  },
  {
    id: 3,
    title: "Formation Initiation Développement Web & Langages",
    issuer: "Doranco Tech School",
    date: "Année 2022",
    pdfUrl: "/certifications/Attestation_BTS_SIO_SLAM.pdf",
  },
];

export const experiencesData: Experience[] = [
  {
    id: 'nrj-group',
    varName: 'nrjGroupExperience',
    comment: '// Alternance Full Stack',
    lineNum: 1,
    contentLineNum: 2,
    title: 'Alternant Développeur Full Stack',
    company: 'NRJ Group',
    location: 'Paris 75016',
    period: 'Septembre 2026 – Septembre 2027',
    logo: '/logos/nrj.jpg',
    logoBg: 'bg-white',
    responsibilities: [
      "Participation au développement des applications métiers et implémentation des évolutions",
      "Amélioration des parties back-end et front-end des applications existantes",
      "Conception et réalisation des tests unitaires et d'intégration pour garantir la qualité",
      "Rédaction et mise à jour de la documentation technique des applications"
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Tests Unitaires']
  },
  {
    id: 'icmaae',
    varName: 'icmaaeExperience',
    comment: '// Alternance Full Stack',
    lineNum: 7,
    contentLineNum: 8,
    title: 'Alternant Développeur Full Stack',
    company: 'ICMAAE',
    period: '2024 – 2025',
    logo: '/logos/icmaae.png',
    logoBg: 'bg-white',
    responsibilities: [
      "Développement d'un tableau de bord Next.js connecté à des services open source",
      "Intégration SSO (Keycloak, OpenLDAP), gestion avancée des droits (JWT)",
      "Automatisation des processus via n8n, configuration serveur (Nginx, HTTPS)"
    ],
    stack: ['Next.js', 'Keycloak (SSO)', 'OpenLDAP', 'JWT', 'n8n', 'Nginx', 'Ubuntu']
  },
  {
    id: 'snowpack',
    varName: 'snowpackExperience',
    comment: '// Stage React Front-End',
    lineNum: 13,
    contentLineNum: 14,
    title: 'Développeur Front-End React',
    company: 'Snowpack',
    period: 'Déc 2023 – Jan 2024',
    logo: '/logos/snowpack.png',
    logoBg: 'bg-[#0e173a]',
    responsibilities: [
      "Refonte de l'app de démonstration et du site web en React.js",
      "Maintenance technique et évolutions"
    ],
    stack: ['React.js', 'JavaScript ES6+', 'CSS Modules', 'REST API', 'Git']
  },
  {
    id: 'mutuaide',
    varName: 'mutuaideExperience',
    comment: '// Stage Angular Front-End',
    lineNum: 19,
    contentLineNum: 20,
    title: 'Développeur Front-End Angular',
    company: 'Mutuaide Assistance',
    period: 'Mai – Juil 2023',
    logo: '/logos/mutuaide.png',
    logoBg: 'bg-[#00685e]',
    responsibilities: [
      "Migration Angular 7 → Angular 16, intégration UI (Ng Prime), appels API REST",
      "Débogage et optimisation des performances"
    ],
    stack: ['Angular 16', 'TypeScript', 'PrimeNG', 'RxJS', 'REST API']
  },
  {
    id: 'apprentis-dev',
    varName: 'apprentisDevExperience',
    comment: '// Stage WordPress',
    lineNum: 25,
    contentLineNum: 26,
    title: 'Développeur WordPress',
    company: 'Les Apprentis Dev',
    period: 'Juil 2022',
    logo: '/logos/apprentis-dev.jpg',
    logoBg: 'bg-white',
    responsibilities: [
      "Développement d'une plateforme web respectant un cahier des charges"
    ],
    stack: ['WordPress', 'PHP', 'HTML5 / CSS3', 'MySQL', 'SEO']
  }
];

export const projectsDataEn: Project[] = [
  {
    id: 1,
    title: "Portfolio & PWA",
    category: 'web',
    statusBadge: "Live • PWA",
    metrics: ['112 Automated Tests', 'Serverless Backend', 'Core Web Vitals 99+'],
    description: "Development of a modern, blazing-fast, and secure web portfolio built with React 19, TypeScript, and Tailwind CSS. Features a serverless Node.js backend with IP rate limiting, anti-bot honeypot, micro-animations, dynamic theme, and full PWA support.",
    mediaUrl: "/projects/portfolio-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'TailwindCSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170/portfolio-nicolas',
    demoLink: 'https://portfolio-nicolas-lyart.vercel.app/',
    challenges: [
      {
        title: "Performance & Core Web Vitals",
        description: "Maintaining lightning-fast load times (LCP < 1.2s, 60 FPS) while running 3D animations, an interactive particle canvas, and rich modal dialogues."
      },
      {
        title: "Robust Serverless Security",
        description: "Safeguarding the contact API against automated spam, DDoS flood, XSS injections, and scraping bots without degrading user experience."
      }
    ],
    solutions: [
      {
        title: "Code-Splitting & CSS Optimization",
        description: "Dynamic chunk splitting via React.lazy, off-screen rendering optimization with content-visibility: auto, and priority asset preloading."
      },
      {
        title: "Multi-Layered Defense in Depth",
        description: "Implementing an IP rate limiter, silent honeypot trap, 2s time-trap, RFC 5322 validation, and strict HTML sanitization."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/portfolio-mobile.svg",
        type: 'image',
        caption: "Responsive and ergonomic mobile version"
      },
      {
        url: "/projects/portfolio-preview.svg",
        type: 'image',
        caption: "Raspberry dark theme & interactive canvas background"
      }
    ]
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    category: 'web',
    statusBadge: "MERN Architecture",
    metrics: ['Secure JWT Auth', 'Real-Time Cart', 'Modular REST API'],
    description: "Creation of a comprehensive e-commerce platform using React, Node.js, Express, and MongoDB. Features product management, dynamic catalogs, persistent shopping carts, order checkout, and secure JWT authentication.",
    mediaUrl: "/projects/ecommerce-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170',
    demoLink: '#',
    challenges: [
      {
        title: "Data & Transaction Security",
        description: "Protecting sensitive user information, hashing passwords, and securing private API endpoints (orders, profile)."
      },
      {
        title: "Seamless Shopping Cart Experience",
        description: "Handling stock fluctuations and synchronizing the shopping cart in real-time with zero noticeable latency."
      }
    ],
    solutions: [
      {
        title: "JWT Authentication & Server Validation",
        description: "Implementing secure HttpOnly JWT tokens, bcrypt hashing, and rigorous Mongoose schema validations."
      },
      {
        title: "Centralized State Management & Caching",
        description: "Leveraging reactive client-side state with local persistence and asynchronous backend synchronization."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/ecommerce-admin.svg",
        type: 'image',
        caption: "Admin dashboard and order tracking"
      },
      {
        url: "/projects/ecommerce-product.svg",
        type: 'image',
        caption: "Interactive catalog and detailed product view"
      }
    ]
  },
  {
    id: 3,
    title: "Task Management REST API",
    category: 'api',
    statusBadge: "Micro-Services & Docker",
    metrics: ['OpenAPI Documentation', 'PostgreSQL ORM', 'Docker Containerized'],
    description: "Design and deployment of a high-performance RESTful API for team task scheduling and tracking, engineered with Python, Django REST Framework, and PostgreSQL, fully containerized with Docker.",
    mediaUrl: "/projects/api-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170',
    demoLink: '#',
    challenges: [
      {
        title: "Data Integrity & Complex Relationships",
        description: "Managing granular project/team permissions (RBAC) while preventing N+1 query bottlenecks and database slowdowns."
      },
      {
        title: "Standardization & Reproducible Deployment",
        description: "Ensuring identical development, staging, and production environments across all collaborating engineers."
      }
    ],
    solutions: [
      {
        title: "Optimized Queries & Custom DRF Permissions",
        description: "Systematic use of select_related/prefetch_related on Django ORM paired with custom permission classes."
      },
      {
        title: "Docker Multi-Service Containerization",
        description: "Creating a Docker Compose environment orchestrating the Django API, PostgreSQL, and pgAdmin with persistent volumes and secure env vars."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/api-docs.svg",
        type: 'image',
        caption: "Interactive Swagger / OpenAPI documentation for developers"
      },
      {
        url: "/projects/api-schema.svg",
        type: 'image',
        caption: "Relational schema and PostgreSQL database modeling"
      }
    ]
  },
  {
    id: 4,
    title: "3D Mobile Game",
    category: 'mobile',
    statusBadge: "Real-Time 3D • 60 FPS",
    metrics: ['Mobile Shaders', 'C# Object Pooling', 'Responsive Touch Input'],
    description: "Creation of a 3D smartphone action video game using Unity and C#. Features dynamic gameplay mechanics, real-time physics engine, optimized shaders, and an ergonomic touch control scheme.",
    mediaUrl: "/projects/unity-preview.svg",
    mediaType: 'image',
    technologies: [
      { name: 'Unity', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg' },
      { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'Blender', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg' },
    ],
    codeLink: 'https://github.com/Nico91170',
    demoLink: '#',
    challenges: [
      {
        title: "Mobile Framerate Optimization (60 FPS)",
        description: "Maintaining a steady 60 FPS across a wide range of mobile devices while delivering immersive 3D graphics."
      },
      {
        title: "Precise Touch Controls & Usability",
        description: "Designing intuitive, responsive touch controls without obstructing game visibility on mobile screens."
      }
    ],
    solutions: [
      {
        title: "Object Pooling & GPU Batching",
        description: "Implementing a C# Object Pooling system eliminating Garbage Collector allocation spikes, combined with static batching and occlusion culling."
      },
      {
        title: "Unity New Input System & Haptic Feedback",
        description: "Leveraging Unity's new Input System with floating virtual joysticks, acceleration sensing, and mobile haptic feedback."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/unity-gameplay.svg",
        type: 'image',
        caption: "3D gameplay phase with responsive touch controls"
      },
      {
        url: "/projects/unity-preview.svg",
        type: 'image',
        caption: "Blender 3D modeling and custom Unity mobile shaders"
      }
    ]
  },
  {
    id: 5,
    title: "HA Service Nettoyage Business Website",
    category: 'web',
    statusBadge: "Real Client • Live",
    metrics: ['58 Automated Tests', 'Secure Anti-Spam Form', 'Responsive 320 → 1920 px'],
    description: "Business website built for a cleaning company based in Corbeil-Essonnes, France, with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS 4. Server-rendered pages, secure quote request form (Zod, HMAC tokens, Upstash rate limiting, Resend delivery), local SEO, legal notices and GDPR compliance, deployed on Netlify.",
    mediaUrl: "/projects/ha-nettoyage-home.webp",
    mediaType: 'image',
    technologies: [
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'TailwindCSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Netlify', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg' },
    ],
    demoLink: 'https://ha-service-nettoyage.netlify.app/',
    challenges: [
      {
        title: "Email Quotes Without Spam or False Success",
        description: "Routing quote requests to the client's inbox without a database, blocking bots and abuse, and never showing a confirmation when delivery has failed."
      },
      {
        title: "A Real Business: Compliance and Trust",
        description: "Shipping a legally compliant (legal notices, GDPR, photo credits) and accessible website, with no invented reviews, figures or promises."
      }
    ],
    solutions: [
      {
        title: "Server-Side Defense in Depth",
        description: "Zod validation shared between client and server, signed anti-spam token (HMAC), honeypot, distributed Upstash rate limiter (IP, email, global), idempotent Resend delivery, signed receipt for the confirmation page and nonce-based CSP."
      },
      {
        title: "Legal Rigor, Accessibility and Testing",
        description: "Legal notices based on the official business registry, privacy policy and processing register, keyboard navigation checked with axe-core, and 58 automated tests (server and UI)."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/ha-nettoyage-mobile.webp",
        type: 'image',
        caption: "Mobile version: menu, call bar and quote button always within reach"
      },
      {
        url: "/projects/ha-nettoyage-services.webp",
        type: 'image',
        caption: "\"Our services\" page: three detailed service areas"
      },
      {
        url: "/projects/ha-nettoyage-contact.webp",
        type: 'image',
        caption: "Quote request form validated on both client and server"
      }
    ]
  },
  {
    id: 6,
    title: "2.5D Comic-Book Run & Gun Game (Godot 4)",
    category: 'mobile',
    statusBadge: "In Development • Solo Project",
    metrics: ['235+ FPS in Combat (1080p)', '92 Typed GDScript Files', 'Custom 3D-to-Pixel-Art Shader'],
    description: "2.5D run & gun action game I am developing solo in Godot 4.7: Miami, 1987, staged like an 80s-90s comic book (issue cover, captions, speech bubbles, sound effects). Scenes are built in 3D and redrawn as pixel art by a custom shader; characters, animations and levels are generated by Python scripts for Blender. Two missions are already playable, on the way to a demo of about 15 minutes.",
    mediaUrl: "/projects/godot-run-gun-combat.webp",
    mediaType: 'image',
    technologies: [
      { name: 'Godot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg' },
      { name: 'GDScript', icon: '' },
      { name: 'Blender', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    ],
    // Vidéo de gameplay de 30 s enregistrée en jeu, ouverte par le bouton « Test Démo ».
    demoVideo: { src: "/projects/godot-run-gun-demo.mp4", poster: "/projects/godot-run-gun-combat.webp", duration: "30 s" },
    challenges: [
      {
        title: "3D That Reads Like Pixel Art",
        description: "Keeping the strengths of 3D (camera, lighting, reusable animations) while getting crisp, consistent pixel art, without hand-drawing every sprite as a solo developer."
      },
      {
        title: "Smooth in the Heat of Action",
        description: "Holding a steady 60 FPS with up to 25 enemies and 150 projectiles on screen on a mid-range gaming laptop, with no stutter during gunfire and explosions."
      }
    ],
    solutions: [
      {
        title: "Post-Processing Shader and Procedural Pipeline",
        description: "A custom shader reads color, depth and normals to output whole chunky pixels, a reduced palette with ordered dithering and a one-pixel outline. Characters share one skeleton and 19 animations played \"on steps\" at 12 fps; they and the levels are generated by Python scripts for Blender."
      },
      {
        title: "Object Pools, Signals and Automated Tests",
        description: "Projectiles, effects, sound-effect words and enemies are recycled through pools (no instancing during combat), scenes talk through signals and custom resources, and automated tests replay the fights. Measured in 1080p during combat: 235 to 268 frames per second on average."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/godot-run-gun-embuscade.webp",
        type: 'image',
        caption: "Dawn shootout: narrative caption, speech bubbles and enemy fire"
      },
      {
        url: "/projects/godot-run-gun-molotov.webp",
        type: 'image',
        caption: "Molotov over a low wall, with its comic-book sound effect"
      },
      {
        url: "/projects/godot-run-gun-boulevard.webp",
        type: 'image',
        caption: "Night scenery fully generated by script, rendered as pixel art"
      },
      {
        url: "/projects/godot-run-gun-intro-boss.webp",
        type: 'image',
        caption: "Three-panel boss intro, filmed live inside the level"
      }
    ]
  },
  {
    id: 7,
    title: "Hub, Console-Style Game Launcher (Electron)",
    category: 'web',
    statusBadge: "Desktop App • v0.3.0 Released",
    metrics: ['4 Stores Detected Automatically', '100% Gamepad Navigation', 'Automatic Updates via GitHub'],
    description: "Windows desktop app that brings all my Steam, Epic Games, GOG and Xbox games together in a console-style interface: a 3D cover carousel, game pages, tracked playtime and a “What should I play tonight?” picker. Built with Electron, React 19 and strict TypeScript, it works with keyboard, mouse or entirely with a gamepad, can start full screen with Windows (console mode for the TV) and updates itself through GitHub Releases.",
    mediaUrl: "/projects/hub-launcher-carousel.webp",
    mediaType: 'image',
    technologies: [
      { name: 'Electron', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    ],
    // Le code est privé : seul l'installateur est publié sur un dépôt GitHub public.
    demoLink: 'https://github.com/Nico91170/hub-releases/releases/latest',
    demoLinkLabel: "Download (Windows)",
    challenges: [
      {
        title: "Four stores, no common API",
        description: "Each store keeps its games its own way (Steam VDF files, Epic manifests, the Windows registry for GOG, protected Xbox packages) with no official local API, and covers, backgrounds and playtime must be found too."
      },
      {
        title: "A real console experience on PC",
        description: "Do everything from the couch with a gamepad, including game pages and settings, track playtime even outside Steam and ship new versions without reinstalling, in a secure Electron app."
      }
    ],
    solutions: [
      {
        title: "One scanner per store, run in parallel",
        description: "Custom VDF parser for Steam (libraries, manifests, playtime), manifests and catalog cache for Epic, registry read through PowerShell for GOG, appxmanifest for Xbox. Images come from local caches or public catalogs (Steam, GOG, Microsoft Store), otherwise a cover is generated; a failing scanner never blocks the others."
      },
      {
        title: "Spatial navigation, process tracking and silent updates",
        description: "Gamepad API with spatial navigation between elements, playtime measured by watching Windows processes started from the game folder, an isolated renderer (sandbox, contextIsolation, CSP, typed preload bridge) and electron-updater installing new versions published on GitHub while the code stays private."
      }
    ],
    additionalMedia: [
      {
        url: "/projects/hub-launcher-details.webp",
        type: 'image',
        caption: "Game page: playtime, last played, sessions and status"
      },
      {
        url: "/projects/hub-launcher-grid.webp",
        type: 'image',
        caption: "Grid view, with one tab per store"
      },
      {
        url: "/projects/hub-launcher-random.webp",
        type: 'image',
        caption: "“What should I play tonight?”: a pick among unfinished games"
      },
      {
        url: "/projects/hub-launcher-settings.webp",
        type: 'image',
        caption: "Console mode: full screen, start with Windows, interface size"
      }
    ]
  },
];

export const certificationsDataEn: Certification[] = [
  {
    id: 1,
    title: "Video Game Development in Unity",
    issuer: "UDEMY",
    date: "July 3, 2025",
    pdfUrl: "/certifications/Certif_Unity_jeuMobile.pdf",
  },
  {
    id: 2,
    title: "State Degree in Software Engineering (BTS SIO SLAM)",
    issuer: "French National Education / Versailles Academy",
    date: "July 2025 Session",
    pdfUrl: "/certifications/Attestation_BTS_SIO_SLAM.pdf",
  },
  {
    id: 3,
    title: "Web Development & Programming Foundations",
    issuer: "Doranco Tech School",
    date: "Year 2022",
    pdfUrl: "/certifications/Attestation_BTS_SIO_SLAM.pdf",
  },
];

export const experiencesDataEn: Experience[] = [
  {
    id: 'nrj-group',
    varName: 'nrjGroupExperience',
    comment: '// Full-Stack Apprenticeship',
    lineNum: 1,
    contentLineNum: 2,
    title: 'Full-Stack Developer Apprentice',
    company: 'NRJ Group',
    location: 'Paris 75016, France',
    period: 'September 2026 – September 2027',
    logo: '/logos/nrj.jpg',
    logoBg: 'bg-white',
    responsibilities: [
      "Contributing to business application development and implementing new features",
      "Enhancing front-end and back-end modules of existing enterprise systems",
      "Designing and executing unit and integration tests to ensure software quality",
      "Writing and updating comprehensive technical documentation for applications"
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Unit Testing']
  },
  {
    id: 'icmaae',
    varName: 'icmaaeExperience',
    comment: '// Full-Stack Apprenticeship',
    lineNum: 7,
    contentLineNum: 8,
    title: 'Full-Stack Developer Apprentice',
    company: 'ICMAAE',
    period: '2024 – 2025',
    logo: '/logos/icmaae.png',
    logoBg: 'bg-white',
    responsibilities: [
      "Designing and developing a full internal Next.js dashboard connected to open-source services",
      "SSO integration (Keycloak, OpenLDAP) and advanced IAM access management (JWT)",
      "Workflow and process automation with n8n, server setup (Nginx, HTTPS)"
    ],
    stack: ['Next.js', 'Keycloak (SSO)', 'OpenLDAP', 'JWT', 'n8n', 'Nginx', 'Ubuntu']
  },
  {
    id: 'snowpack',
    varName: 'snowpackExperience',
    comment: '// React Front-End Internship',
    lineNum: 13,
    contentLineNum: 14,
    title: 'React Front-End Developer',
    company: 'Snowpack',
    period: 'Dec 2023 – Jan 2024',
    logo: '/logos/snowpack.png',
    logoBg: 'bg-[#0e173a]',
    responsibilities: [
      "Redesigning the showcase demo application and website using React.js",
      "Technical maintenance and feature enhancements"
    ],
    stack: ['React.js', 'JavaScript ES6+', 'CSS Modules', 'REST API', 'Git']
  },
  {
    id: 'mutuaide',
    varName: 'mutuaideExperience',
    comment: '// Angular Front-End Internship',
    lineNum: 19,
    contentLineNum: 20,
    title: 'Angular Front-End Developer',
    company: 'Mutuaide Assistance',
    period: 'May – Jul 2023',
    logo: '/logos/mutuaide.png',
    logoBg: 'bg-[#00685e]',
    responsibilities: [
      "Migration from Angular 7 to Angular 16, UI integration (PrimeNG), REST API calls",
      "Debugging and client-side performance optimization"
    ],
    stack: ['Angular 16', 'TypeScript', 'PrimeNG', 'RxJS', 'REST API']
  },
  {
    id: 'apprentis-dev',
    varName: 'apprentisDevExperience',
    comment: '// WordPress Internship',
    lineNum: 25,
    contentLineNum: 26,
    title: 'WordPress Developer',
    company: 'Les Apprentis Dev',
    period: 'Jul 2022',
    logo: '/logos/apprentis-dev.jpg',
    logoBg: 'bg-white',
    responsibilities: [
      "Developing bespoke web platforms compliant with client technical specifications"
    ],
    stack: ['WordPress', 'PHP', 'HTML5 / CSS3', 'MySQL', 'SEO']
  }
];

// Le projet le plus récent (id le plus élevé) est toujours mis en valeur en premier.
const orderProjects = (projects: Project[], label: string): Project[] =>
  [...projects]
    .sort((a, b) => b.id - a.id)
    .map((project, index) => ({ ...project, title: `${label} ${index + 1}: ${project.title}` }));

// Calculés une seule fois : des références stables évitent des rendus inutiles.
const orderedProjectsFr = orderProjects(projectsData, 'Projet');
const orderedProjectsEn = orderProjects(projectsDataEn, 'Project');

export const getProjectsData = (language: 'fr' | 'en' = 'fr'): Project[] =>
  language === 'en' ? orderedProjectsEn : orderedProjectsFr;

export const getExperiencesData = (language: 'fr' | 'en' = 'fr'): Experience[] =>
  language === 'en' ? experiencesDataEn : experiencesData;

export const getCertificationsData = (language: 'fr' | 'en' = 'fr'): Certification[] =>
  language === 'en' ? certificationsDataEn : certificationsData;

export const getAvailabilityStatus = (language: 'fr' | 'en' = 'fr'): string =>
  language === 'en'
    ? 'Open to apprenticeship opportunities'
    : "À l'écoute d'opportunités en alternance";

