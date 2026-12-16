/**
 * ASCA — rôles, modules et matrice des permissions, repris À L'IDENTIQUE de assets/js/asca/permissions.js,
 * routes.js (sections publiques) et criteria.js (critères communs) du site.
 * Utilisé uniquement pour construire la simulation : aucune donnée réelle, aucun appel réseau.
 */

export type Action = 'read' | 'create' | 'update' | 'delete' | 'validate' | 'publish' | 'archive' | 'admin'
export type AscaRole = 'admin_asca' | 'surveillant' | 'admin_classe' | 'eleve' | 'directeur_etudes' | 'colonel' | 'encadrement'
export type ModuleId =
  | 'dashboard' | 'users' | 'classes' | 'calendar' | 'responsibilities' | 'ambassador' | 'evaluations' | 'rankings'
  | 'reports' | 'initiatives' | 'messaging' | 'announcements' | 'notifications' | 'gallery' | 'archives' | 'stats'
  | 'audit' | 'settings' | 'security'

export const ACTION_FR: Record<Action, string> = {
  read: 'Lecture', create: 'Création', update: 'Modification', delete: 'Suppression', validate: 'Validation', publish: 'Publication', archive: 'Archivage', admin: 'Administration',
}
export const SCOPE_FR = { all: 'Tout le programme', cycle: 'Son cycle', classe: 'Sa classe', own: 'Ses propres données' } as const

export const ROLES: Record<AscaRole, { label: string; scope: keyof typeof SCOPE_FR }> = {
  admin_asca: { label: 'Administrateur ASCA', scope: 'all' },
  surveillant: { label: 'Surveillant', scope: 'cycle' },
  admin_classe: { label: 'Administrateur de classe', scope: 'classe' },
  eleve: { label: 'Élève', scope: 'own' },
  directeur_etudes: { label: 'Directeur des études', scope: 'all' },
  colonel: { label: 'Colonel', scope: 'all' },
  encadrement: { label: 'Encadrement militaire', scope: 'all' },
}

export const MODULES: { id: ModuleId; label: string; ico: string; desc: string }[] = [
  { id: 'dashboard', label: 'Tableau de bord', ico: '◧', desc: 'Vue d’ensemble adaptée à votre rôle.' },
  { id: 'users', label: 'Utilisateurs', ico: '👥', desc: 'Création, activation, désactivation et réinitialisation des comptes.' },
  { id: 'classes', label: 'Classes et cycles', ico: '🏫', desc: 'Cycles (collège, lycée) et classes participant au programme.' },
  { id: 'calendar', label: 'Calendrier', ico: '📅', desc: 'Vues jour, semaine et mois ; activités, zones et affectations.' },
  { id: 'responsibilities', label: 'Responsabilités', ico: '☑', desc: 'Tâches communes à toutes les classes et tâches spécifiques ASCA.' },
  { id: 'ambassador', label: 'Classe ambassadrice', ico: '🏅', desc: 'Désignation de la classe ambassadrice d’une période, sans désignation contradictoire.' },
  { id: 'evaluations', label: 'Évaluations', ico: '✓', desc: 'Cinq critères communs notés sur 20, évaluations quotidiennes, validation puis verrouillage.' },
  { id: 'rankings', label: 'Classements', ico: '★', desc: 'Classement automatique des classes sur les critères communs comparables.' },
  { id: 'reports', label: 'Rapports hebdomadaires', ico: '📄', desc: 'Rapport de la classe ambassadrice : brouillon, soumis, à corriger, validé, archivé.' },
  { id: 'initiatives', label: 'Initiatives citoyennes', ico: '💡', desc: 'Proposition et suivi des projets citoyens, de « proposée » à « réalisée ».' },
  { id: 'messaging', label: 'Messagerie', ico: '✉', desc: 'Messages individuels et groupés ; réponse limitée aux administrateurs de classe.' },
  { id: 'announcements', label: 'Annonces', ico: '📣', desc: 'Annonces générales ou ciblées par cycle, classe ou groupe.' },
  { id: 'notifications', label: 'Notifications', ico: '🔔', desc: 'Nouvelle annonce, responsabilité, désignation, évaluation, message, rapport.' },
  { id: 'gallery', label: 'Galerie privée', ico: '🖼', desc: 'Albums, photos et vidéos ; validation avant toute publication publique.' },
  { id: 'archives', label: 'Archives', ico: '🗄', desc: 'Conservation par année scolaire des classes, calendriers, évaluations, rapports et médias.' },
  { id: 'stats', label: 'Statistiques', ico: '📊', desc: 'Indicateurs et graphiques du programme.' },
  { id: 'audit', label: 'Journal d’audit', ico: '🧾', desc: 'Traçabilité des opérations sensibles ; non modifiable par les utilisateurs.' },
  { id: 'settings', label: 'Paramètres', ico: '⚙', desc: 'Intitulés et coefficients des critères, formule de la note finale, permissions.' },
  { id: 'security', label: 'Paramètres de sécurité', ico: '⛨', desc: 'Votre adresse de connexion et votre mot de passe.' },
]

type Perm = { actions: Action[]; when?: Partial<Record<Action, 'ambassadrice'>> }
const FULL: Action[] = ['read', 'create', 'update', 'delete', 'validate', 'archive', 'admin']
const R: Action[] = ['read']
const STUDENT_INI: Action[] = ['read', 'create', 'update', 'delete']

export const MATRIX: Record<AscaRole, Partial<Record<ModuleId, Perm>>> = {
  admin_asca: {
    dashboard: { actions: R }, users: { actions: FULL }, classes: { actions: FULL }, calendar: { actions: FULL },
    responsibilities: { actions: FULL }, ambassador: { actions: FULL }, evaluations: { actions: FULL },
    rankings: { actions: ['read', 'validate', 'archive'] },
    reports: { actions: ['read', 'archive'] },
    initiatives: { actions: FULL }, messaging: { actions: ['read', 'create'] },
    announcements: { actions: [...FULL, 'publish'] }, notifications: { actions: R },
    gallery: { actions: ['read', 'create', 'update', 'delete', 'validate', 'archive'] },
    archives: { actions: ['read', 'archive'] }, stats: { actions: R },
    audit: { actions: R },
    settings: { actions: ['read', 'update', 'admin'] }, security: { actions: R },
  },
  surveillant: {
    dashboard: { actions: R }, users: { actions: ['read'] }, classes: { actions: ['read', 'update'] },
    calendar: { actions: ['read', 'create', 'update', 'delete'] }, responsibilities: { actions: ['read', 'create', 'update', 'delete'] },
    ambassador: { actions: ['read', 'create', 'update'] }, evaluations: { actions: ['read', 'create', 'update'] },
    rankings: { actions: R }, reports: { actions: ['read', 'update', 'validate'] },
    initiatives: { actions: ['read', 'update'] }, messaging: { actions: ['read', 'create'] },
    announcements: { actions: ['read', 'create', 'update', 'publish'] }, notifications: { actions: R },
    gallery: { actions: ['read', 'create', 'update', 'delete', 'publish'] },
    archives: { actions: R }, stats: { actions: R }, security: { actions: R },
  },
  admin_classe: {
    dashboard: { actions: R }, calendar: { actions: R }, responsibilities: { actions: R }, ambassador: { actions: R },
    evaluations: { actions: R }, rankings: { actions: R },
    reports: { actions: ['read', 'create', 'update'], when: { create: 'ambassadrice', update: 'ambassadrice' } },
    initiatives: { actions: STUDENT_INI }, messaging: { actions: R }, announcements: { actions: R },
    notifications: { actions: R }, gallery: { actions: R }, security: { actions: R },
  },
  eleve: {
    dashboard: { actions: R }, calendar: { actions: R }, responsibilities: { actions: R }, ambassador: { actions: R },
    rankings: { actions: R }, initiatives: { actions: STUDENT_INI }, messaging: { actions: R }, announcements: { actions: R },
    notifications: { actions: R }, gallery: { actions: R }, reports: { actions: R }, security: { actions: R },
  },
  directeur_etudes: {}, colonel: {}, encadrement: {},
}
const INSTITUTIONAL_READ: ModuleId[] = ['dashboard', 'classes', 'calendar', 'responsibilities', 'ambassador', 'evaluations', 'rankings',
  'reports', 'initiatives', 'announcements', 'notifications', 'gallery', 'archives', 'stats', 'security']
;(['directeur_etudes', 'colonel', 'encadrement'] as const).forEach((role) => {
  INSTITUTIONAL_READ.forEach((m) => { MATRIX[role][m] = { actions: R } })
})

export type Ctx = { isAmbassadrice?: boolean }
/** Même logique que Permissions.can() du site. */
export function can(role: AscaRole, mod: ModuleId, action: Action, ctx: Ctx = {}) {
  const m = MATRIX[role][mod]
  if (!m || !m.actions.includes(action)) return false
  const cond = m.when?.[action]
  return cond ? cond === 'ambassadrice' && !!ctx.isAmbassadrice : true
}
export const modulesFor = (role: AscaRole, ctx: Ctx = {}) => MODULES.filter((m) => can(role, m.id, 'read', ctx))

/** Les trois rôles que le Super Admin peut réellement créer (comptes.js, « Administration et ASCA »). Le Super Admin du site est Administrateur ASCA par défaut. */
export const CREATABLE: { id: AscaRole; title: string; detail: string }[] = [
  { id: 'admin_asca', title: 'Administrateur ASCA', detail: 'tout le programme · Super Admin par défaut' },
  { id: 'surveillant', title: 'Surveillant ASCA', detail: 'son cycle' },
  { id: 'admin_classe', title: 'Responsable de classe ASCA', detail: 'sa classe' },
]

export const PUBLIC_SECTIONS = [
  { id: 'presentation', label: 'Présentation' }, { id: 'classe-ambassadrice', label: 'Classe ambassadrice' }, { id: 'actualites', label: 'Actualités' },
  { id: 'activites', label: 'Activités' }, { id: 'initiatives', label: 'Initiatives citoyennes' }, { id: 'galerie', label: 'Galerie' },
  { id: 'historique', label: 'Historique' }, { id: 'classements', label: 'Classements' },
] as const
export type PublicSection = (typeof PUBLIC_SECTIONS)[number]['id']

export const CRITERIA = [
  { key: 'c1', label: 'Entretien de la salle de classe', coef: 1 },
  { key: 'c2', label: 'Entretien des tables et du mobilier', coef: 1 },
  { key: 'c3', label: 'Vérification des lumières et de l’équipement', coef: 1 },
  { key: 'c4', label: 'Entretien des espaces communs', coef: 1 },
  { key: 'c5', label: 'Respect des consignes collectives', coef: 1 },
] as const

export const INITIATIVE_STATUS = ['proposée', 'en étude', 'acceptée', 'en préparation', 'en cours', 'réalisée', 'refusée', 'suspendue'] as const
export const REPORT_STATUS = { brouillon: 'Brouillon', soumis: 'Soumis', a_corriger: 'À corriger', valide: 'Validé', archive: 'Archivé' } as const

/* ───────── Parcours de la scène ASCA ───────── */
export type AscaView =
  | { mode: 'home' }
  | { mode: 'public'; section: PublicSection }
  | { mode: 'login' }
  | { mode: 'prive'; role: AscaRole; module: ModuleId }

export const ASCA_STEPS: { view: AscaView; group: string; title: string; text: string }[] = [
  { view: { mode: 'home' }, group: 'Accès', title: 'Deux portes', text: 'Depuis le menu « Espace », l’ASCA s’ouvre sur deux portes : l’ASCA public, accessible sans connexion, et l’ASCA privé, réservé aux comptes créés par le Super Admin.' },
  { view: { mode: 'public', section: 'presentation' }, group: 'ASCA public', title: 'Présentation', text: 'Classe Ambassadrice de la Semaine à la Citoyenneté Active : la devise, les objectifs et le fonctionnement du programme. Les huit onglets sont cliquables.' },
  { view: { mode: 'public', section: 'classe-ambassadrice' }, group: 'ASCA public', title: 'Classe ambassadrice', text: 'La classe ambassadrice de la semaine, une par cycle. Le public la découvre sans se connecter.' },
  { view: { mode: 'public', section: 'initiatives' }, group: 'ASCA public', title: 'Initiatives citoyennes', text: 'Les projets citoyens publiés, avec leur avancement. Les photos de la galerie publique ne paraissent qu’après vérification du consentement et validation.' },
  { view: { mode: 'public', section: 'classements' }, group: 'ASCA public', title: 'Classements', text: 'Des classements agrégés par classe, calculés à partir des évaluations validées : aucune note individuelle n’est publiée.' },
  { view: { mode: 'login' }, group: 'ASCA privé', title: 'Connexion', text: 'Aucune inscription libre. Connexion par adresse e-mail et mot de passe ; la session est partagée avec les autres espaces du site.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'dashboard' }, group: 'ASCA privé', title: 'Un menu selon le rôle', text: 'Le menu est construit à partir de la matrice des permissions du site. Basculez entre les trois rôles : le menu et les droits changent.' },
  { view: { mode: 'prive', role: 'surveillant', module: 'evaluations' }, group: 'Évaluations', title: 'Évaluer une journée', text: 'Le surveillant note sa classe sur les cinq critères communs, sur 20. La moyenne se calcule en direct. Il enregistre un brouillon ou soumet.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'evaluations' }, group: 'Évaluations', title: 'Valider puis verrouiller', text: 'L’Administrateur ASCA valide une journée complète : l’évaluation est alors verrouillée. Une correction exige une justification, inscrite au journal d’audit.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'rankings' }, group: 'Évaluations', title: 'Classements', text: 'Calculés uniquement à partir des évaluations validées, sur les critères communs comparables. Les tâches spécifiques n’influencent jamais le classement.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'ambassador' }, group: 'Organisation', title: 'Classe ambassadrice', text: 'Une classe par cycle et par semaine, sans désignation contradictoire. Tout changement exige une justification.' },
  { view: { mode: 'prive', role: 'admin_classe', module: 'reports' }, group: 'Rapports', title: 'Rapport hebdomadaire', text: 'Le responsable de classe rédige le rapport quand sa classe est l’ambassadrice. Cochez ou décochez la condition pour voir les droits changer.' },
  { view: { mode: 'prive', role: 'surveillant', module: 'reports' }, group: 'Rapports', title: 'Valider ou faire corriger', text: 'Le surveillant du cycle valide le rapport ou le renvoie « à corriger ». L’Administrateur ASCA archive.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'initiatives' }, group: 'Vie citoyenne', title: 'Initiatives citoyennes', text: 'De « proposée » à « réalisée », en passant par l’étude, l’acceptation et la préparation ; une initiative peut aussi être refusée ou suspendue.' },
  { view: { mode: 'prive', role: 'surveillant', module: 'gallery' }, group: 'Vie citoyenne', title: 'Galerie privée', text: 'L’Administrateur ASCA valide un média, le surveillant le publie. Rien ne paraît en public sans ces deux étapes.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'audit' }, group: 'Contrôle', title: 'Journal d’audit', text: 'Les opérations sensibles sont tracées. Le journal est en lecture seule pour tous, y compris l’administrateur.' },
  { view: { mode: 'prive', role: 'admin_asca', module: 'settings' }, group: 'Contrôle', title: 'Paramètres', text: 'Intitulés et coefficients des cinq critères, version des critères et matrice des permissions. Les notifications hors du site ne sont pas encore disponibles.' },
]
