/**
 * Contenu de la présentation.
 * RÈGLE : chaque fonctionnalité citée ici doit exister dans le code du site (référence : reference/Site-LYNAQE-main.zip,
 * jamais modifiée). Aucune statistique d'impact, aucune donnée personnelle, aucune fonctionnalité future présentée comme disponible.
 * Sources principales : index.html (menus), assets/js/admin/auth.js (BASE_ROLES), assets/js/auth/universal.js (connexion),
 * assets/js/admin/*.js (panneaux), assets/js/pages/*.js (pages), assets/js/asca/*.js (ASCA).
 */

export const SITE_URL = 'https://lynaqe-kaffrine.web.app/'
export const CONTACT = { tel: '78 923 08 78', email: 'lynaqekaffrine@gmail.com', adresse: 'Km 15, Kaffrine, Sénégal' }

export type SceneMeta = { id: string; n: string; label: string; notes: string }

export const SCENES: SceneMeta[] = [
  {
    id: 'ouverture', n: '01', label: 'Ouverture',
    notes: "Laisser l'animation se terminer. Poser la phrase : l'excellence ne se construit pas par hasard. Annoncer que l'on va parler du site numérique de l'établissement, pas seulement de l'école.",
  },
  {
    id: 'identite', n: '02', label: 'Identité',
    notes: "Insister sur LY-N-A-Q-E : Lycée, Nation, Armée, Qualité, Équité. Rappeler la création en 2026, l'année scolaire 2026-2027, les séries S1 et S2 et les deux tutelles.",
  },
  {
    id: 'constat', n: '03', label: 'Le constat',
    notes: "Précision importante à dire à voix haute : ce sont des défis auxquels une école moderne est confrontée et auxquels le site veut répondre. Ce ne sont pas des constats mesurés dans l'établissement.",
  },
  {
    id: 'reponse', n: '04', label: 'Notre réponse',
    notes: "Moment-clé. Laisser les huit pôles converger vers le portail. Survoler chaque pôle pour montrer les rubriques réelles qui s'y rattachent. Le pôle « Pédagogie » est nouveau : exercices et espace professeur.",
  },
  {
    id: 'univers', n: '05', label: 'Écosystème',
    notes: "Douze rubriques réelles : les six du menu public, l'ASCA ouvert à tous depuis le menu « Espace », et cinq rubriques réservées aux élèves connectés. L'ASCA n'est plus une page du menu public : c'est un espace complet. Ne pas parler de « Clubs » : cette rubrique n'existe pas.",
  },
  {
    id: 'solutions', n: '06', label: 'Solutions',
    notes: "Pour chaque fonction : problématique, solution, fonctionnalité, bénéfice. L'équipe du LYNAQE est montrée avec des personnes de démonstration : le site affiche la vraie liste, jamais reprise ici.",
  },
  {
    id: 'eleve', n: '07', label: 'Élève',
    notes: "Simulation interactive, données fictives. On peut cliquer dans le menu de l'élève, ouvrir un exercice, filtrer, ajouter un favori, voir le programme de la semaine. Rappeler la règle du site : le travail se fait sur papier, il n'y a ni remise en ligne, ni correction, ni notes.",
  },
  {
    id: 'professeur', n: '08', label: 'Professeur',
    notes: "Nouvel espace. Le professeur publie, l'élève consulte. Il ne publie que pour les classes que l'administration lui a affectées. Montrer la création d'un exercice : brouillon, publication immédiate ou programmée. Tout est simulé, rien n'est enregistré.",
  },
  {
    id: 'admin', n: '09', label: 'Administration',
    notes: "Trois temps : la connexion universelle et les comptes, les 25 panneaux du Super Admin, puis les autres espaces d'administration. Les comptes se créent désormais depuis le site (plus de console Firebase). Les panneaux sont cliquables ; aucune donnée réelle n'est affichée.",
  },
  {
    id: 'asca', n: '10', label: 'ASCA',
    notes: "ASCA : Classe Ambassadrice de la Semaine à la Citoyenneté Active. Deux portes : ASCA public (sans connexion) et ASCA privé (comptes créés par le Super Admin). Le menu du privé dépend du rôle : on peut basculer entre Administrateur ASCA, Surveillant et Responsable de classe. Les droits affichés reprennent la matrice du site.",
  },
  {
    id: 'communaute', n: '11', label: 'Communauté et perspectives',
    notes: "Ce sont des bénéfices attendus, formulés au conditionnel, sans chiffres. L'espace enseignant existe désormais : il ne figure plus dans les perspectives. Espace parent, notes, paiements : PAS disponibles aujourd'hui.",
  },
  {
    id: 'vision', n: '12', label: 'Vision finale',
    notes: "Conclure sur la phrase finale puis inviter à visiter le site officiel. Rester sur l'écran final pour les questions.",
  },
]

/* ───────── Scène 03 — défis (à résoudre, pas des constats mesurés) ───────── */
export const DEFIS = [
  'Des informations scolaires dispersées',
  'Une communication difficile à fédérer autour de toute la communauté',
  'Des activités et des événements sans point de rassemblement',
  'Des réussites d’élèves peu visibles',
  'Des initiatives scolaires qui méritent d’être valorisées',
  'Pas d’espace numérique dédié aux organisations et associations',
  'Un accès à l’information institutionnelle à améliorer',
]

/* ───────── Scène 04 — pôles de l'écosystème ───────── */
export type Pole = { id: string; label: string; short: string; desc: string; items: string[] }
export const POLES: Pole[] = [
  { id: 'comm', label: 'Communication institutionnelle', short: 'Communication', desc: 'Le visage public de l’établissement et les moyens de le joindre.', items: ['Accueil', 'Messages de la direction', 'L’équipe du LYNAQE', 'Contacts & FAQ'] },
  { id: 'vie', label: 'Vie scolaire et citoyenneté', short: 'Vie scolaire', desc: 'Les rituels, l’encadrement et l’engagement citoyen du quotidien.', items: ['Leçon de vie', 'Espace ASCA', 'Activités militaires'] },
  { id: 'reussite', label: 'Réussite et palmarès', short: 'Réussite', desc: 'Mettre en lumière les élèves primés.', items: ['Palmarès', 'Export PDF'] },
  { id: 'culture', label: 'Culture et créativité', short: 'Culture', desc: 'Garder la mémoire et raconter la vie du lycée.', items: ['Journal scolaire', 'Galerie photo'] },
  { id: 'orga', label: 'Organisations et associations', short: 'Organisations', desc: 'Des espaces dédiés aux groupes et au gouvernement scolaire.', items: ['GOSCO', 'GTD'] },
  { id: 'pedago', label: 'Pédagogie', short: 'Pédagogie', desc: 'Les professeurs publient, les élèves consultent : le travail se fait sur papier.', items: ['Espace professeur', 'Exercices de classe', 'Séances GTD', 'Banque d’exercices'] },
  { id: 'services', label: 'Services aux élèves', short: 'Services élèves', desc: 'Un espace personnel, un programme de travail et un canal d’expression.', items: ['Espace élève', 'Mon programme', 'Boîte à idées'] },
  { id: 'admin', label: 'Administration numérique', short: 'Administration', desc: 'Les outils pour faire vivre le site et gérer les accès.', items: ['Comptes et accès', 'Gestion des contenus', 'Demandes d’adhésion', 'Messages reçus'] },
]

/* ───────── Scène 05 — rubriques ───────── */
export type RubriqueKind = 'public' | 'asca' | 'eleve'
export type Rubrique = {
  id: string; title: string; kind: RubriqueKind; line: string; img: string; alt: string; bullets: string[]
}
export const RUBRIQUES: Rubrique[] = [
  { id: 'accueil', title: 'Accueil', kind: 'public', line: 'La vie au LYNAQE, les messages de la direction et l’équipe de l’établissement.', img: 'visite-mamans', alt: 'Élèves du LYNAQE rassemblés', bullets: ['Diaporama', 'Messages de la direction', 'Chiffres clés', 'L’équipe du LYNAQE', 'Partenaires'] },
  { id: 'palmares', title: 'Palmarès', kind: 'public', line: 'Les élèves primés lors des grands concours nationaux et internationaux.', img: 'nos-eleves', alt: 'Élèves lors d’une remise de distinctions', bullets: ['Élèves primés', 'Concours nationaux et internationaux', 'Filtres'] },
  { id: 'lecon', title: 'Leçon de vie', kind: 'public', line: 'Chaque lundi, un élève partage une leçon de vie devant toute la communauté scolaire.', img: 'encadrants', alt: 'Encadrants et élèves réunis', bullets: ['5 thèmes filtrables', 'Présentateur et classe', 'Vidéo YouTube', 'Export du texte'] },
  { id: 'journal', title: 'Journal scolaire', kind: 'public', line: 'Les élèves reporters du LYNAQE vous informent.', img: 'arrivee-secondes', alt: 'Arrivée des élèves de seconde dans la cour', bullets: ['Numéros publiés', 'Actualités du journal'] },
  { id: 'militaire', title: 'Militaire', kind: 'public', line: 'Encadrement, discipline et sécurité : la composante militaire du lycée.', img: 'defilants', alt: 'Défilé lors d’une cérémonie', bullets: ['Organigramme', 'Commandement', 'Chants militaires', 'Traditions et valeurs', 'Cérémonies', 'Galerie militaire'] },
  { id: 'contacts', title: 'Contacts', kind: 'public', line: 'Joindre l’établissement et trouver une réponse.', img: 'campage', alt: 'Rassemblement des élèves sur le campus', bullets: ['Coordonnées', 'Plan d’accès', 'Formulaire de contact', 'FAQ'] },
  { id: 'asca', title: 'ASCA', kind: 'asca', line: 'Classe Ambassadrice de la Semaine à la Citoyenneté Active : un espace public sans connexion et une plateforme privée de suivi.', img: 'visite-ministere', alt: 'Élèves en rang lors d’une visite', bullets: ['Classe ambassadrice', 'Actualités et activités', 'Initiatives citoyennes', 'Classements', 'Espace privé'] },
  { id: 'galerie', title: 'Galerie', kind: 'eleve', line: 'La mémoire collective du lycée, en albums photo.', img: 'interclasse', alt: 'Équipe lors d’un tournoi interclasses', bullets: ['Albums photo', 'Filtres thématiques', 'Visionneuse plein écran'] },
  { id: 'gtd', title: 'GTD', kind: 'eleve', line: 'Chaque élève retrouve le groupe dont il est membre et les exercices des séances.', img: 'randonnee', alt: 'Élèves en randonnée', bullets: ['Mon groupe', 'Emploi du temps', 'Rapports', 'Exercices des séances'] },
  { id: 'gosco', title: 'GOSCO', kind: 'eleve', line: 'Le gouvernement scolaire élu du LYNAQE.', img: 'campus', alt: 'Bâtiments du campus du LYNAQE', bullets: ['Demande d’adhésion', 'Membres élus', 'Projets & actualités', 'Messagerie des membres'] },
  { id: 'exercices', title: 'Exercices', kind: 'eleve', line: 'Les exercices publiés par les professeurs pour la classe de l’élève, à réaliser sur papier.', img: 'robotique', alt: 'Élèves lors d’un atelier de robotique', bullets: ['Filtres et recherche', 'Documents joints', 'Favoris', 'Impression', 'Nouveautés'] },
  { id: 'programme', title: 'Mon programme', kind: 'eleve', line: 'La semaine de travail, réunie automatiquement : exercices de classe et séances GTD.', img: 'seconde-2025', alt: 'Élèves de seconde réunis', bullets: ['Exercices de la semaine', 'Séances GTD', 'Accès direct à chaque exercice'] },
]

/* ───────── Scène 06 — solutions (Problématique → Solution → Fonctionnalité → Bénéfice) ───────── */
export type Where = 'Public' | 'Espace élève' | 'Espace professeur' | 'Administration' | 'Espace ASCA'
export type Solution = {
  id: string; letter: string; title: string; where: Where
  probleme: string; solution: string; fonction: string; benefice: string; demo?: 'team'
}
export const SOLUTIONS: Solution[] = [
  { id: 'comm', letter: 'A', title: 'Communication et information', where: 'Public', demo: 'team',
    probleme: 'Les informations de l’école sont éparpillées et difficiles à retrouver pour les familles et les visiteurs.',
    solution: 'Un portail unique qui rassemble le visage de l’établissement.',
    fonction: 'Accueil avec diaporama, messages du Commandant et du Directeur des études, chiffres clés, partenaires et « L’équipe du LYNAQE » : personnel administratif et équipe pédagogique en carrousels.',
    benefice: 'Une information institutionnelle accessible en quelques clics.' },
  { id: 'palmares', letter: 'B', title: 'Palmarès', where: 'Public',
    probleme: 'Les réussites des élèves restent peu visibles.',
    solution: 'Une vitrine dédiée aux distinctions.',
    fonction: 'Palmarès des élèves primés lors des concours nationaux et internationaux, avec filtres ; export PDF depuis l’administration.',
    benefice: 'L’effort est reconnu et donne envie de viser l’excellence.' },
  { id: 'lecon', letter: 'C', title: 'Leçon de vie', where: 'Public',
    probleme: 'Un message éducatif prononcé une fois peut vite être oublié.',
    solution: 'Le conserver intégralement et le rendre consultable.',
    fonction: 'Chaque leçon est publiée avec son texte intégral, le présentateur, sa classe et un lien vidéo facultatif ; filtres par thème (Citoyenneté, Respect, Résilience, Solidarité, Discipline) et « Exporter le texte ». L’administration peut programmer une publication.',
    benefice: 'Un répertoire de valeurs partagé par toute la communauté.' },
  { id: 'asca', letter: 'D', title: 'ASCA', where: 'Espace ASCA',
    probleme: 'L’engagement citoyen des classes demande organisation, suivi équitable et reconnaissance.',
    solution: 'Un espace dédié au programme, public et privé.',
    fonction: 'ASCA public sans connexion (classe ambassadrice, actualités, activités, initiatives, galerie, historique, classements) ; ASCA privé avec évaluations sur cinq critères communs, classements, rapports hebdomadaires, messagerie, annonces et journal d’audit, selon le rôle.',
    benefice: 'Un suivi transparent et un engagement citoyen valorisé.' },
  { id: 'galjour', letter: 'E', title: 'Galerie et Journal', where: 'Public',
    probleme: 'Les moments forts et les actualités ne sont pas documentés au même endroit.',
    solution: 'Une mémoire visuelle et une presse scolaire.',
    fonction: 'Journal scolaire public (numéros publiés, actualités). Galerie d’albums photo avec filtres thématiques, recherche et visionneuse, réservée aux élèves connectés.',
    benefice: 'Les événements laissent une trace et font vivre la communauté.' },
  { id: 'gtd', letter: 'F', title: 'GTD', where: 'Espace élève',
    probleme: 'Le travail des groupes est difficile à suivre pour ceux qui en font partie.',
    solution: 'Un espace par groupe, visible de ses seuls membres.',
    fonction: '« Mon GTD » : emploi du temps, responsables, membres, derniers rapports et exercices préparés par les professeurs pour les séances du niveau et de la série de l’élève.',
    benefice: 'Chacun retrouve l’information de son groupe au même endroit.' },
  { id: 'gosco', letter: 'G', title: 'GOSCO', where: 'Espace élève',
    probleme: 'Un gouvernement scolaire élu a besoin d’un lieu pour s’organiser.',
    solution: 'Un espace dédié à la vie associative des élèves.',
    fonction: 'Un élève non-membre peut demander à adhérer (envoyée, en attente, refusée puis renvoyée) ; l’administration traite la demande. Un membre accède aux membres élus, projets, actualités et à la messagerie du GOSCO.',
    benefice: 'Une vie associative structurée et participative.' },
  { id: 'exos', letter: 'H', title: 'Exercices et devoirs', where: 'Espace professeur',
    probleme: 'Les consignes données en classe se perdent et le travail de la semaine est difficile à organiser.',
    solution: 'Le professeur publie, l’élève consulte ; le travail se fait sur papier.',
    fonction: 'Exercices de classe et exercices de séance GTD, avec documents joints, publication immédiate ou programmée, banque réutilisable et calendrier. Côté élève : page Exercices filtrable, favoris, impression et « Mon programme » de la semaine.',
    benefice: 'Des consignes claires, retrouvées au même endroit, sans remplacer le papier.' },
  { id: 'militaire', letter: 'I', title: 'Espace militaire', where: 'Public',
    probleme: 'La composante militaire du lycée est mal connue du public.',
    solution: 'La présenter simplement et fidèlement.',
    fonction: 'Un tableau de bord à six rubriques : organigramme du corps militaire, commandement, chants militaires (paroles et enregistrement), traditions et valeurs, cérémonies (à venir et passées) et galerie. Seuls les contenus publiés par l’administration sont visibles.',
    benefice: 'Mieux comprendre l’encadrement du lycée.' },
  { id: 'contacts', letter: 'J', title: 'Contacts', where: 'Public',
    probleme: 'Il faut pouvoir joindre l’établissement facilement.',
    solution: 'Un point de contact unique.',
    fonction: 'Téléphone, e-mail, adresse, plan d’accès, questions fréquentes et formulaire de contact (message enregistré, lu par l’administration).',
    benefice: 'Une communication directe avec l’établissement.' },
  { id: 'comptes', letter: 'K', title: 'Comptes et sécurité', where: 'Administration',
    probleme: 'Chaque espace a besoin d’accès fiables, sans inscription libre.',
    solution: 'Une seule connexion, un espace par rôle.',
    fonction: 'Connexion par adresse e-mail et code ; chacun est conduit dans son espace. Les comptes sont créés depuis le site par le Super Admin (création groupée par CSV, réinitialisation, désactivation). Blocage de 60 s après 3 essais, fin de session après 30 min d’inactivité.',
    benefice: 'Des accès maîtrisés et adaptés à chaque acteur.' },
]

/** « L'équipe du LYNAQE » — personnes de DÉMONSTRATION uniquement (le site affiche la liste officielle, jamais reprise ici). */
export const TEAM_DEMO = {
  admin: Array.from({ length: 6 }, (_, i) => ({ nom: `Personne démo ${i + 1}`, role: 'Fonction démo' })),
  ped: Array.from({ length: 6 }, (_, i) => ({ nom: `Professeur démo ${i + 1}`, role: 'Discipline démo' })),
}

/* ───────── Scène 07 — espace élève (simulation interactive) ─────────
 * Source : index.html (#eleve-nav), pages/eleve.js, pages/exercices.js, pages/gosco.js, auth/universal.js. */
export type EleveView = 'login' | 'accueil' | 'gtd' | 'exercices' | 'programme' | 'gosco-nm' | 'gosco-pending' | 'gosco-member' | 'galerie' | 'securite'
export const ELEVE_STEPS: { view: EleveView; group: string; title: string; text: string }[] = [
  { view: 'login', group: 'Accès', title: 'Connexion', text: 'L’élève se connecte avec son adresse e-mail et son mot de passe. Après trois essais erronés, l’accès est bloqué 60 secondes ; « Mot de passe oublié ? » envoie un e-mail de réinitialisation.' },
  { view: 'accueil', group: 'Mon espace', title: 'Mon espace', text: 'Il consulte son profil — matricule, classe, niveau, série — et ses accès rapides. Quand l’administration l’ouvre, la boîte à idées l’invite à donner son avis, anonymement s’il le souhaite.' },
  { view: 'gtd', group: 'Travail scolaire', title: 'Mon GTD', text: 'Il ne voit que le ou les groupes dont il est membre, et au-dessus, les exercices préparés par les professeurs pour les séances GTD de son niveau et de sa série.' },
  { view: 'exercices', group: 'Travail scolaire', title: 'Exercices', text: 'Les exercices publiés pour sa classe : consignes, professeur, documents à prévisualiser ou télécharger, favoris, impression. Les nouveautés sont signalées. Cliquez sur un exercice pour l’ouvrir.' },
  { view: 'programme', group: 'Travail scolaire', title: 'Mon programme', text: 'La semaine de travail, réunie automatiquement : exercices de classe et séances GTD. Chaque ligne ouvre l’exercice correspondant. Le travail se réalise sur papier et se remet au professeur.' },
  { view: 'gosco-nm', group: 'GOSCO', title: 'GOSCO — non-membre', text: 'S’il n’est pas membre du GOSCO, il peut demander à le rejoindre. Essayez le bouton.' },
  { view: 'gosco-pending', group: 'GOSCO', title: 'Demande envoyée', text: 'La demande passe « en attente de traitement » par l’administration. Refusée, elle peut être renvoyée.' },
  { view: 'gosco-member', group: 'GOSCO', title: 'GOSCO — membre', text: 'Une fois admis, il retrouve son rôle, les membres élus, les projets et la messagerie en temps réel du GOSCO.' },
  { view: 'galerie', group: 'Galerie', title: 'Galerie', text: 'Il parcourt les photos du lycée avec des filtres thématiques et une visionneuse plein écran.' },
  { view: 'securite', group: 'Sécurité', title: 'Paramètres de sécurité', text: 'Chaque espace propose « Mon compte » : l’adresse de connexion, le rôle et le changement de mot de passe (8 caractères au moins).' },
]

/* ───────── Scène 08 — espace professeur (simulation interactive) ─────────
 * Source : admin/auth.js (BASE_ROLES.prof), admin/prof-espace.js, admin/exercices.js. */
export type ProfPanel = 'login' | 'pr-dash' | 'pr-classes' | 'pr-edt' | 'ex-classe' | 'ex-form' | 'ex-gtd' | 'ex-banque' | 'ex-cal' | 'securite'
export const PROF_MENU: { id: Exclude<ProfPanel, 'login' | 'ex-form'>; lbl: string; ico: string }[] = [
  { id: 'pr-dash', lbl: 'Tableau de bord', ico: '◧' },
  { id: 'pr-classes', lbl: 'Mes classes', ico: '▦' },
  { id: 'pr-edt', lbl: 'Emploi du temps', ico: '◷' },
  { id: 'ex-classe', lbl: 'Exercices de classe', ico: '✎' },
  { id: 'ex-gtd', lbl: 'Exercices GTD', ico: '⚗' },
  { id: 'ex-banque', lbl: 'Ma banque', ico: '▤' },
  { id: 'ex-cal', lbl: 'Calendrier et historique', ico: '▣' },
  { id: 'securite', lbl: 'Paramètres de sécurité', ico: '⛨' },
]
export const PROF_STEPS: { view: ProfPanel; group: string; title: string; text: string }[] = [
  { view: 'login', group: 'Accès', title: 'Espace Professeur', text: 'Une entrée du menu « Espace », au même niveau qu’Administration. Le professeur se connecte avec son adresse e-mail et son mot de passe ; un compte d’un autre rôle est conduit dans son propre espace.' },
  { view: 'pr-dash', group: 'Pilotage', title: 'Tableau de bord', text: 'Publiés, programmés, brouillons, archivés ; ses classes et ses matières ; les cours du jour ; les prochaines séances GTD, les publications programmées et l’historique. Sans donnée, l’écran le dit : aucun chiffre n’est inventé.' },
  { view: 'pr-classes', group: 'Pilotage', title: 'Mes classes', text: 'Les classes affectées par l’administration, avec la liste de leurs élèves et les exercices publiés pour chacune. Les règles de sécurité limitent la lecture aux classes affectées.' },
  { view: 'pr-edt', group: 'Pilotage', title: 'Emploi du temps', text: 'Les créneaux de cours saisis par l’administration, en lecture seule ; la journée en cours est mise en évidence.' },
  { view: 'ex-classe', group: 'Exercices', title: 'Exercices de classe', text: 'Tous les exercices, triés par onglets : brouillons, programmés, publiés, archivés. Modifier, dupliquer, archiver ou remettre en ligne.' },
  { view: 'ex-form', group: 'Exercices', title: 'Nouvel exercice', text: 'Titre, matière, chapitre, consignes, classes destinataires, jusqu’à 8 documents (PDF, Word, images). Publication immédiate, programmée ou brouillon. Essayez : l’exercice rejoint la liste de la simulation.' },
  { view: 'ex-gtd', group: 'Exercices', title: 'Exercices GTD', text: 'Préparer à l’avance une séance de GTD : niveau, série et date de séance. La date de séance et la date de publication sont distinctes ; les élèves concernés le reçoivent dans leur espace GTD.' },
  { view: 'ex-banque', group: 'Organisation', title: 'Ma banque', text: 'Tous ses exercices rangés par matière et par chapitre, pour les réutiliser auprès d’autres destinataires au lieu de les réécrire.' },
  { view: 'ex-cal', group: 'Organisation', title: 'Calendrier et historique', text: 'Le calendrier mensuel des séances GTD et l’historique de toutes les publications.' },
  { view: 'securite', group: 'Organisation', title: 'Paramètres de sécurité', text: 'Comme dans tous les espaces : l’adresse de connexion et le changement de mot de passe.' },
]

/* ───────── Scène 09 — administration (simulation interactive) ─────────
 * Source : assets/js/admin/auth.js (BASE_ROLES), panels.js, comptes.js, lecons-admin.js, militaire-admin.js, exercices.js.
 * Les noms de personnes et les identifiants de connexion réels ne sont volontairement PAS repris. */
export type RoleId = 'superadmin' | 'administration' | 'galerie' | 'lecon' | 'gtd'
export type AdminRole = {
  id: RoleId; name: string; role: string; badge: string; init: string; color: string
  menu: { id: string; lbl: string }[]; note?: string
}
const SECU = { id: 'securite', lbl: 'Paramètres de sécurité' }
const CONTENUS = [
  { id: 'overview', lbl: 'Vue d’ensemble' }, { id: 'site-config', lbl: 'Paramètres du site' }, { id: 'stats-admin', lbl: 'Chiffres clés' },
  { id: 'eleves-manage', lbl: 'Élèves' }, { id: 'gtd-manage', lbl: 'Gérer les GTD' }, { id: 'messages', lbl: 'Messages accueil' },
  { id: 'palmares-admin', lbl: 'Palmarès' }, { id: 'journal-admin', lbl: 'Journal scolaire' },
]
const MIL = [
  { id: 'militaire-admin', lbl: 'Militaire' }, { id: 'militaire-corps-admin', lbl: 'Corps militaire' },
  { id: 'mil-chants', lbl: 'Chants militaires' }, { id: 'mil-valeurs', lbl: 'Traditions et valeurs' }, { id: 'mil-events', lbl: 'Cérémonies militaires' }, { id: 'mil-photos', lbl: 'Galerie militaire' },
]
export const ADMIN_ROLES: Record<RoleId, AdminRole> = {
  superadmin: {
    id: 'superadmin', name: 'Super Admin', role: 'Administrateur général', badge: 'Super Admin', init: 'SA', color: '#60a5fa',
    menu: [
      ...CONTENUS, { id: 'lecons-admin', lbl: 'Gestion des Leçons de vie' }, { id: 'gosco-admin', lbl: 'GOSCO' }, { id: 'faq-admin', lbl: 'FAQ' },
      ...MIL, { id: 'boite-admin', lbl: 'Boîte à idées' }, { id: 'idees-list', lbl: 'Idées reçues' }, { id: 'contacts-list', lbl: 'Messages de contact' },
      { id: 'join-requests-admin', lbl: 'Demandes d’adhésion' }, { id: 'prof-manage', lbl: 'Professeurs' }, { id: 'resp-manage', lbl: 'Administration et ASCA' },
      { id: 'scolarite-manage', lbl: 'Niveaux, séries, classes' }, SECU,
    ],
  },
  administration: {
    id: 'administration', name: 'Administration', role: 'Administration du lycée', badge: 'Administration', init: 'AD', color: '#2dd4bf',
    note: 'sans gestion des comptes',
    menu: [
      ...CONTENUS, { id: 'gosco-admin', lbl: 'GOSCO' }, { id: 'faq-admin', lbl: 'FAQ' }, ...MIL,
      { id: 'boite-admin', lbl: 'Boîte à idées' }, { id: 'join-requests-admin', lbl: 'Demandes d’adhésion' }, { id: 'scolarite-manage', lbl: 'Niveaux, séries, classes' }, SECU,
    ],
  },
  galerie: {
    id: 'galerie', name: 'Resp. Galerie', role: 'Responsable galerie', badge: 'Galerie', init: 'RG', color: '#22b8d6',
    menu: [{ id: 'albums-list', lbl: 'Mes albums' }, { id: 'albums-new', lbl: 'Publier un album' }, { id: 'photos-manage', lbl: 'Photos (grille)' }, SECU],
  },
  lecon: {
    id: 'lecon', name: 'Resp. Leçon', role: 'Responsable Leçon', badge: 'Leçon', init: 'RL', color: '#34d399',
    menu: [{ id: 'lecons-list', lbl: 'Leçons publiées' }, { id: 'lecons-new', lbl: 'Nouvelle leçon' }, SECU],
  },
  gtd: {
    id: 'gtd', name: 'Responsable GTD', role: 'Responsable de groupe', badge: 'GTD', init: 'G', color: '#e8a020',
    note: 'un compte par groupe',
    menu: [{ id: 'gtd-rapports-list', lbl: 'Nos rapports' }, { id: 'gtd-rapport-new', lbl: 'Déposer un rapport' }, SECU],
  },
}

/** Les autres espaces du menu « Espace » (présentés dans leurs propres scènes). */
export const OTHER_SPACES = [
  { id: 'prof', name: 'Professeur', detail: '8 panneaux', scene: 'professeur', color: '#93c5fd' },
  { id: 'eleve', name: 'Élève', detail: '7 rubriques', scene: 'eleve', color: '#f0c96a' },
  { id: 'asca', name: 'ASCA', detail: '3 rôles + Super Admin', scene: 'asca', color: '#e8a020' },
]

export type AdminStep = { role: RoleId | 'login' | 'comptes'; panel?: string; group: string; title: string; text: string }

/** Partie A — accès et comptes */
export const ADMIN_STEPS_A: AdminStep[] = [
  { role: 'login', group: 'Accès', title: 'Connexion universelle', text: 'Un seul écran pour tous : adresse e-mail et code — un PIN de 4 chiffres pour le Super Admin, un mot de passe pour les autres. Le rôle vient du profil enregistré, jamais d’un choix de l’utilisateur : chacun est conduit dans son espace. Blocage de 60 s après 3 essais ; fin de session après 30 min d’inactivité ou 12 h.' },
  { role: 'comptes', group: 'Accès', title: 'Les comptes et les espaces', text: 'Cinq types de comptes d’administration : Super Admin (25 panneaux), Administration (20), Galerie (4), Leçon (3) et GTD (3, un compte par groupe). Le menu « Espace » ouvre aussi les espaces Professeur, Élève et ASCA. Cliquez sur une carte pour ouvrir un espace.' },
]

/** Partie B — les 25 panneaux de l'espace Super Admin */
const SA = 'Espace Super Admin'
export const ADMIN_STEPS_B: AdminStep[] = [
  { role: 'superadmin', panel: 'overview', group: SA, title: 'Vue d’ensemble', text: 'Tableau de bord : compteurs de contenu (leçons, albums, ASCA, GTD, palmarès, journal) et accès rapides vers Palmarès, Journal, Boîte à idées et GTD.' },
  { role: 'superadmin', panel: 'site-config', group: SA, title: 'Paramètres du site', text: 'Source unique de l’identité et des coordonnées affichées sur tout le site : signification, devise, téléphone, e-mail, adresse, années, réseaux sociaux. On y gère aussi les diapositives du diaporama et les partenaires (ordre, activation, suppression).' },
  { role: 'superadmin', panel: 'stats-admin', group: SA, title: 'Chiffres clés', text: 'Les trois chiffres de la page d’accueil — réussite au baccalauréat, prix au Concours général, réussite au BFEM — saisis en texte libre.' },
  { role: 'superadmin', panel: 'eleves-manage', group: SA, title: 'Élèves', text: 'Création directe d’un compte élève : adresse e-mail, mot de passe initial généré si vide, profil scolaire. Création groupée par fichier CSV, identifiants à remettre une seule fois, e-mail de réinitialisation, désactivation.' },
  { role: 'superadmin', panel: 'gtd-manage', group: SA, title: 'Gérer les GTD', text: 'Création d’un groupe : nom, emploi du temps (jour et matière), responsables garçon et fille, jusqu’à 6 membres, avec compte élève lié en option pour alimenter « Mon GTD ».' },
  { role: 'superadmin', panel: 'messages', group: SA, title: 'Messages accueil', text: 'Les messages du Commandant (affiché en premier) et du Directeur des études, publiés sur la page d’accueil.' },
  { role: 'superadmin', panel: 'palmares-admin', group: SA, title: 'Palmarès', text: 'Liste des distinctions, ajout (élève, classe, concours, matière, distinction, niveau, année, photo) et export PDF.' },
  { role: 'superadmin', panel: 'journal-admin', group: SA, title: 'Journal scolaire', text: 'Publication d’un numéro (numéro, date, titre, description, lien PDF, couverture) et gestion des actualités du journal.' },
  { role: 'superadmin', panel: 'lecons-admin', group: SA, title: 'Gestion des Leçons de vie', text: 'Leçons publiées et programmées, filtres par thème et statut, recherche ; aperçu, modification, suppression. Le formulaire comprend le texte intégral mis en forme, le matricule du présentateur, la date de publication et un lien YouTube facultatif.' },
  { role: 'superadmin', panel: 'gosco-admin', group: SA, title: 'GOSCO', text: 'Membres élus (rôle, classe, compte élève lié en option), projets et actualités. Lier un compte donne à l’élève l’accès à la messagerie du GOSCO.' },
  { role: 'superadmin', panel: 'faq-admin', group: SA, title: 'FAQ', text: 'Les questions fréquentes de la page Contacts : ajout et suppression.' },
  { role: 'superadmin', panel: 'militaire-admin', group: SA, title: 'Militaire', text: 'Page Militaire : les trois chiffres (chefs de classe, militaires en retraite, gendarmes en activité) et l’agenda militaire.' },
  { role: 'superadmin', panel: 'militaire-corps-admin', group: SA, title: 'Corps militaire', text: 'Organigramme et présentation du commandement : nom, grade, fonction, biographie, groupe, badge, couleur, ordre et photo. Sans photo, les initiales s’affichent.' },
  { role: 'superadmin', panel: 'mil-chants', group: SA, title: 'Chants militaires', text: 'Titre, catégorie, description, paroles saisies ou importées, enregistrement audio et document associé. Brouillon ou publié, aperçu avant publication. Le public ne voit que les chants publiés.' },
  { role: 'superadmin', panel: 'mil-valeurs', group: SA, title: 'Traditions et valeurs', text: 'Traditions, valeurs et principes : titre, type, texte en paragraphes, citation et illustration facultatives. Publication, dépublication, modification et suppression.' },
  { role: 'superadmin', panel: 'mil-events', group: SA, title: 'Cérémonies militaires', text: 'Titre, date, heure facultative, lieu, description et affiche. Le site classe lui-même les événements en « à venir » et « passés ».' },
  { role: 'superadmin', panel: 'mil-photos', group: SA, title: 'Galerie militaire', text: 'Photos ajoutées par adresse ou par téléversement, avec légende, album et date. Publication, dépublication, modification, suppression avec confirmation.' },
  { role: 'superadmin', panel: 'boite-admin', group: SA, title: 'Boîte à idées', text: 'Ouvrir ou fermer la boîte à idées, réservée aux élèves connectés. Le bouton fonctionne dans la simulation.' },
  { role: 'superadmin', panel: 'idees-list', group: SA, title: 'Idées reçues', text: 'Les suggestions des élèves : date, classe (ou « Anonyme »), catégorie et texte.' },
  { role: 'superadmin', panel: 'contacts-list', group: SA, title: 'Messages de contact', text: 'Les messages du formulaire de contact : marquer lu ou non lu, supprimer ; les messages non lus sont signalés.' },
  { role: 'superadmin', panel: 'join-requests-admin', group: SA, title: 'Demandes d’adhésion', text: 'Les demandes d’adhésion au GOSCO en attente : on choisit le rôle à attribuer puis on approuve ou on refuse. L’historique est conservé.' },
  { role: 'superadmin', panel: 'prof-manage', group: SA, title: 'Professeurs', text: 'Création des comptes professeurs : matières enseignées, classes affectées (le professeur ne publie que pour elles et les GTD de leur niveau et série) et emploi du temps.' },
  { role: 'superadmin', panel: 'resp-manage', group: SA, title: 'Administration et ASCA', text: 'Comptes Administration et comptes ASCA : Administrateur ASCA, Surveillant ASCA (avec son cycle) et Responsable de classe ASCA (avec sa classe et sa responsabilité).' },
  { role: 'superadmin', panel: 'scolarite-manage', group: SA, title: 'Niveaux, séries, classes', text: 'La liste est calculée à partir des élèves actifs réellement enregistrés : aucune série n’est inventée. Une fois enregistrée, elle sert aux professeurs pour choisir les destinataires.' },
  { role: 'superadmin', panel: 'securite', group: SA, title: 'Paramètres de sécurité', text: '« Mon compte » : adresse de connexion, rôle et changement du code — PIN de 4 chiffres (les codes trop simples sont refusés) ou mot de passe de 8 caractères au moins.' },
]

/** Partie C — les autres espaces d'administration */
export const ADMIN_STEPS_C: AdminStep[] = [
  { role: 'administration', panel: 'overview', group: 'Espace Administration', title: 'Le périmètre', text: 'Mêmes contenus que le Super Admin (site, élèves, GTD, palmarès, journal, GOSCO, FAQ, militaire, boîte à idées, demandes d’adhésion, niveaux) mais jamais la gestion des comptes, ni les idées et messages reçus : les règles Firestore l’imposent aussi.' },
  { role: 'administration', panel: 'eleves-manage', group: 'Espace Administration', title: 'Fiches élèves', text: 'L’Administration consulte et modifie les fiches scolaires et peut activer ou désactiver un élève, mais ne crée aucun compte.' },
  { role: 'galerie', panel: 'albums-list', group: 'Espace Galerie', title: 'Mes albums', text: 'Albums publiés : nom, date, nombre de photos, suppression.' },
  { role: 'galerie', panel: 'albums-new', group: 'Espace Galerie', title: 'Publier un album', text: 'Nom et date de l’album, puis ajout des images par glisser-déposer, avec aperçu et barre de progression.' },
  { role: 'galerie', panel: 'photos-manage', group: 'Espace Galerie', title: 'Photos (grille)', text: 'Photos de la grille de la galerie élève : titre, catégorie, ordre d’affichage, ajout et suppression.' },
  { role: 'lecon', panel: 'lecons-list', group: 'Espace Leçon', title: 'Leçons publiées', text: 'Le responsable Leçon dispose de la même gestion que le Super Admin : liste filtrable, statut publiée ou programmée, aperçu et export du texte.' },
  { role: 'lecon', panel: 'lecons-new', group: 'Espace Leçon', title: 'Nouvelle leçon', text: 'Thème, date de publication (une date future programme la leçon), titre, présentateur, matricule, classe, lien YouTube facultatif et texte intégral mis en forme.' },
  { role: 'gtd', panel: 'gtd-rapports-list', group: 'Espace GTD', title: 'Nos rapports', text: 'Le responsable de groupe consulte les rapports de son propre groupe.' },
  { role: 'gtd', panel: 'gtd-rapport-new', group: 'Espace GTD', title: 'Déposer un rapport', text: 'Date de la séance, matière (parmi celles de l’emploi du temps du groupe), travail effectué, absents et observations.' },
]

/* ───────── Scène 11 — bénéfices attendus ───────── */
export const ACTEURS = [
  { id: 'eleves', label: 'Élèves', benefits: ['Meilleur accès aux informations', 'Consignes et programme de la semaine au même endroit', 'Participation à la vie scolaire et citoyenne', 'Valorisation des réussites'] },
  { id: 'enseignants', label: 'Enseignants', benefits: ['Publication des exercices pour leurs classes et les séances GTD', 'Banque d’exercices réutilisable', 'Meilleure visibilité des initiatives pédagogiques'] },
  { id: 'administration', label: 'Administration', benefits: ['Comptes et accès gérés depuis le site', 'Centralisation de certaines informations', 'Communication institutionnelle structurée'] },
  { id: 'partenaires', label: 'Partenaires et visiteurs', benefits: ['Découverte de l’établissement et de son équipe', 'Programme citoyen ASCA visible publiquement', 'Accès aux informations utiles'] },
]
export const PERSPECTIVES = ['Espace parent', 'Notes, bulletins et absences', 'Suivi des paiements', 'Notifications ASCA envoyées hors du site']
