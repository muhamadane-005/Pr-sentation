/**
 * Définition des panneaux d'administration reconstitués (source : assets/js/admin/panels.js).
 * Libellés de champs, colonnes et boutons repris du site (panels.js, comptes.js, lecons-admin.js, exercices.js) ; TOUTES les valeurs sont fictives.
 * Une clé « rôle:panneau » l'emporte sur « panneau » (variante d'un panneau selon le rôle).
 * Syntaxe d'un champ : « Libellé » ou « Libellé|valeur » ; une valeur terminée par « ▾ » est une liste déroulante.
 */

export type Cell = string // « ● … » vert · « ○ … » rouge · « {…} » pastille
export type Block =
  | { k: 'stats'; items: [string, string][] }
  | { k: 'quick'; items: [string, string, string][] }
  | { k: 'table'; head: string[]; rows: Cell[][] }
  | { k: 'form'; rows: string[][]; btn?: string; tone?: 'blue' | 'gold' | 'kaki' }
  | { k: 'alert'; tone: 'info' | 'ok' | 'warn'; text: string }
  | { k: 'rows'; items: [string, string, string?][] }
  | { k: 'sec'; text: string }
  | { k: 'cards'; items: { meta: [string, string]; cat?: string; txt: string; unread?: boolean; actions?: string[] }[] }
  | { k: 'toggle' }
  | { k: 'upload' }
  | { k: 'search'; ph: string }
  | { k: 'chips'; label?: string; items: string[] }
  | { k: 'editor' }
export type PanelDef = { title: string; sub?: string; subBtn?: string; blocks: Block[] }

const ND = '00'

export const PANELS: Record<string, PanelDef> = {
  overview: {
    title: 'Vue d’ensemble', sub: 'Tableau de bord — LYNAQE Kaffrine',
    blocks: [
      { k: 'stats', items: [[ND, 'Leçons'], [ND, 'Albums'], [ND, 'ASCA'], [ND, 'GTD'], [ND, 'Palmarès'], [ND, 'Journal']] },
      { k: 'sec', text: 'Accès rapide' },
      { k: 'quick', items: [['🏆', 'Palmarès', '00 distinction(s)'], ['📰', 'Journal scolaire', '00 numéro(s)'], ['💡', 'Boîte à idées', 'Statut : Ouverte'], ['🔬', 'Gérer les GTD', '00 groupe(s)']] },
    ],
  },

  'site-config': {
    title: 'Paramètres du site', sub: 'Source unique des coordonnées et de l’identité affichées sur tout le site public',
    blocks: [
      { k: 'form', rows: [['Signification (sous-titre du logo)|…', 'Devise / slogan|À définir'], ['Téléphone|…', 'E-mail|…'], ['Adresse|…'], ['Année de création|…', 'Année scolaire|…']], btn: 'Enregistrer' },
      { k: 'sec', text: 'Réseaux sociaux' },
      { k: 'form', rows: [['Instagram', 'TikTok'], ['YouTube', 'Facebook']] },
      { k: 'sec', text: 'Diapositives du slider (page d’accueil)' },
      { k: 'rows', items: [['Titre de diapositive démo', 'Badge · assets/img/…', '🗑']] },
      { k: 'sec', text: 'Nos partenaires (bandeau au-dessus du pied de page)' },
      { k: 'rows', items: [['Partenaire démo · actif', 'assets/img/…', '↑ ↓ ⏻ 🗑']] },
    ],
  },

  'stats-admin': {
    title: 'Chiffres clés', sub: 'Affichés sur la page d’accueil — texte libre, pas forcément des nombres',
    blocks: [{ k: 'form', rows: [['Taux de réussite au baccalauréat|Ex : 92 % ou À définir'], ['Prix au Concours général|Ex : 7 distinctions'], ['Taux de réussite au BFEM|Ex : 88 % ou À définir']], btn: 'Enregistrer' }],
  },

  'eleves-manage': {
    title: 'Élèves', sub: '00 compte(s) — connexion par adresse e-mail',
    blocks: [
      { k: 'alert', tone: 'info', text: 'La personne se connecte avec son adresse e-mail et le mot de passe initial que vous lui remettez (généré si vous n’en saisissez pas). Une « désactivation » bloque tout accès aux données.' },
      { k: 'search', ph: 'Rechercher (nom, e-mail…)' },
      { k: 'table', head: ['Nom', 'Adresse e-mail', 'Détail', 'Statut', ''], rows: [
        ['Élève Démo 01', 'eleve.demo01@…', 'Classe démo {S1}', '● Actif', '👁 ✎ ⏻ 🔑'],
        ['Élève Démo 02', 'eleve.demo02@…', 'Classe démo {S2}', '● Actif', '👁 ✎ ⏻ 🔑'],
        ['Élève Démo 03', 'eleve.demo03@…', 'Classe démo', '○ Désactivé', '👁 ✎ ⏻ 🔑'],
      ] },
      { k: 'sec', text: 'Créer un compte élève' },
      { k: 'form', rows: [['Prénom *|…', 'Nom *|…'], ['Adresse e-mail (identifiant de connexion) *|prenom.nom@exemple.com', 'Mot de passe initial (vide = généré)|8 caractères au moins'], ['☑ Envoyer aussi un e-mail pour que la personne choisisse son mot de passe'], ['Matricule|Ex : SIM-0001', 'Année scolaire|2026-2027'], ['Niveau|Collège ▾', 'Classe *|Ex : Classe démo'], ['Série (lycée)|— ▾', 'Niveau scolaire (ciblage des exercices GTD)|Automatique (déduit de la classe) ▾']], btn: 'Créer le compte' },
      { k: 'sec', text: 'Créer plusieurs élèves (fichier CSV)' },
      { k: 'alert', tone: 'info', text: 'Colonnes : prenom;nom;email;classe;serie;matricule;niveau. Un mot de passe initial est généré pour chaque élève et proposé en téléchargement (CSV) une fois la création terminée.' },
    ],
  },

  /* Variante du rôle « Administration » : fiches élèves seulement (comptes.js — cptCanAccounts() faux) */
  'administration:eleves-manage': {
    title: 'Élèves', sub: '00 compte(s) — connexion par adresse e-mail (consultation et modification des fiches élèves)',
    blocks: [
      { k: 'search', ph: 'Rechercher (nom, e-mail…)' },
      { k: 'table', head: ['Nom', 'Adresse e-mail', 'Détail', 'Statut', ''], rows: [
        ['Élève Démo 01', 'eleve.demo01@…', 'Classe démo {S1}', '● Actif', '👁 ✎ ⏻'],
        ['Élève Démo 02', 'eleve.demo02@…', 'Classe démo {S2}', '● Actif', '👁 ✎ ⏻'],
      ] },
      { k: 'alert', tone: 'warn', text: 'Pas de création de compte ni d’e-mail de réinitialisation : ces actions sont réservées au Super Admin.' },
    ],
  },

  'prof-manage': {
    title: 'Professeurs', sub: '00 compte(s) — connexion par adresse e-mail',
    blocks: [
      { k: 'search', ph: 'Rechercher (nom, e-mail…)' },
      { k: 'table', head: ['Nom', 'Adresse e-mail', 'Détail', 'Statut', ''], rows: [
        ['Professeur Démo A', 'prof.demoa@…', 'Matière démo · 2 classes', '● Actif', '👁 ✎ ⏻ 🔑'],
        ['Professeur Démo B', 'prof.demob@…', 'Matière démo · 1 classe', '● Actif', '👁 ✎ ⏻ 🔑'],
      ] },
      { k: 'sec', text: 'Créer un compte professeur' },
      { k: 'form', rows: [['Prénom *|…', 'Nom *|…'], ['Adresse e-mail *|…', 'Mot de passe initial (vide = généré)|…'], ['Matricule ou référence|…', 'Matières enseignées|Ex : Mathématiques, Physique']] },
      { k: 'chips', label: 'Classes affectées — le professeur ne pourra publier que pour ces classes (et les GTD de leur niveau et série)', items: ['☑ Classe démo A', '☐ Classe démo B', '☑ Classe démo C', '☐ Classe démo D'] },
      { k: 'form', rows: [['Emploi du temps — jour|Lundi ▾', 'Début|08:00', 'Fin|10:00', 'Classe|Classe démo A ▾']], btn: 'Créer le compte' },
    ],
  },

  'resp-manage': {
    title: 'Administration et ASCA', sub: '00 compte(s) — connexion par adresse e-mail',
    blocks: [
      { k: 'table', head: ['Nom', 'Adresse e-mail', 'Rôle', 'Détail', 'Statut', ''], rows: [
        ['Compte démo 1', 'admin.demo@…', 'Administration', '—', '● Actif', '👁 ✎ ⏻ 🔑'],
        ['Compte démo 2', 'asca.demo@…', 'Administrateur ASCA', '—', '● Actif', '👁 ✎ ⏻ 🔑'],
        ['Compte démo 3', 'surv.demo@…', 'Surveillant ASCA', 'Collège', '● Actif', '👁 ✎ ⏻ 🔑'],
        ['Compte démo 4', 'resp.demo@…', 'Responsable de classe ASCA', 'Classe démo', '● Actif', '👁 ✎ ⏻ 🔑'],
      ] },
      { k: 'sec', text: 'Créer un compte' },
      { k: 'form', rows: [['Catégorie de compte|Administration ▾'], ['Prénom *|…', 'Nom *|…'], ['Adresse e-mail *|…', 'Mot de passe initial (vide = généré)|…'], ['Classe ASCA (responsable de classe)|— ▾', 'Responsabilité|Ex : Hygiène des locaux'], ['Cycle (surveillant)|Collège ▾']], btn: 'Créer le compte' },
      { k: 'alert', tone: 'info', text: 'Catégories : Administration · Administrateur ASCA · Surveillant ASCA · Responsable de classe ASCA.' },
    ],
  },

  'scolarite-manage': {
    title: 'Niveaux, séries et classes', sub: 'Utilisés par les professeurs pour choisir les destinataires des exercices (classes) et des séances GTD (niveau + série)',
    blocks: [
      { k: 'alert', tone: 'info', text: 'Cette liste est calculée à partir des élèves actifs réellement enregistrés : aucune série n’est inventée. Le niveau scolaire est déduit de la classe ; il se corrige dans la fiche de l’élève.' },
      { k: 'table', head: ['Niveau', 'Séries', 'Élèves actifs'], rows: [['Niveau démo 1', '—', '00'], ['Niveau démo 2', '{S1} {S2}', '00']] },
      { k: 'chips', label: 'Classes existantes', items: ['Classe démo A', 'Classe démo B', 'Classe démo C'] },
      { k: 'form', rows: [], btn: 'Enregistrer la configuration et compléter les fiches' },
    ],
  },

  securite: {
    title: 'Mon compte', sub: 'Votre adresse de connexion et votre code',
    blocks: [
      { k: 'rows', items: [['compte.demo@exemple.com', 'Rôle et espace du compte · seul le Super Administrateur crée les comptes']] },
      { k: 'form', rows: [['Code ou mot de passe actuel|••••'], ['Nouveau code|••••', 'Confirmer le nouveau code|••••']], btn: 'Enregistrer' },
      { k: 'alert', tone: 'info', text: 'Super Admin : un code PIN de 4 chiffres (0000, 1111, 1234… refusés) ou un mot de passe de 8 caractères au moins. Autres comptes : un mot de passe de 8 caractères au moins.' },
    ],
  },

  'lecons-admin': {
    title: 'Gestion des Leçons de vie', sub: 'Création, modification, programmation et suppression des leçons affichées sur la page publique « Leçon de vie ».',
    blocks: [
      { k: 'stats', items: [[ND, 'Leçons'], [ND, 'Publiées'], [ND, 'Programmées']] },
      { k: 'chips', items: ['Citoyenneté', 'Respect', 'Résilience', 'Solidarité', 'Discipline'] },
      { k: 'form', rows: [['Thème|Tous les thèmes ▾', 'Statut|Tous les statuts ▾', 'Recherche|titre, présentateur, matricule']], btn: '+ Nouvelle leçon' },
      { k: 'table', head: ['Publication', 'Thème', 'Titre', 'Présentateur', 'Statut', ''], rows: [
        ['Lundi démo', '{Citoyenneté}', 'Leçon démo ▶', 'Élève Démo', '● Publiée', '👁 ✎ 🗑'],
        ['Lundi démo', '{Respect}', 'Leçon démo', 'Élève Démo', '○ Programmée', '👁 ✎ 🗑'],
      ] },
    ],
  },


  'gtd-manage': {
    title: 'Gérer les groupes GTD', sub: '00 groupe(s)',
    blocks: [
      { k: 'rows', items: [['GTD démo', 'Resp. : Responsable démo & Responsable démo · 6 membre(s) · 0 rapport(s)', '🗑 Supprimer']] },
      { k: 'sec', text: 'Créer un nouveau groupe' },
      { k: 'form', rows: [['Nom du groupe|Ex : GTD1'], ['Créneau 1 — jour|Lundi ▾', 'Créneau 1 — matière|Mathématiques ▾'], ['Responsable garçon|…', 'Responsable fille|…'], ['Membre 1 — nom (optionnel)|…', 'Compte élève lié (optionnel)|— ▾']], btn: 'Créer le groupe' },
      { k: 'alert', tone: 'info', text: 'Le compte du responsable se crée depuis le panneau Élèves (Firebase Authentication + profil), pas ici.' },
    ],
  },

  messages: {
    title: 'Messages d’accueil', sub: 'Le Colonel apparaît en premier sur la page d’accueil',
    blocks: [
      { k: 'sec', text: 'Commandant (affiché en 1er)' },
      { k: 'form', rows: [['Nom complet|…'], ['Message|…']] },
      { k: 'sec', text: 'Directeur des études (affiché en 2ème)' },
      { k: 'form', rows: [['Nom complet|…'], ['Message|…']], btn: 'Enregistrer & publier' },
    ],
  },

  'palmares-admin': {
    title: 'Palmarès', sub: '00 distinction(s) publiée(s)', subBtn: 'Exporter PDF',
    blocks: [
      { k: 'table', head: ['Élève', 'Concours', 'Matière', 'Distinction', 'Niveau', 'Année', ''], rows: [['Élève Démo', 'Concours démo', 'Matière démo', '{Distinction}', 'Niveau démo', 'AAAA/AAAA', '🗑']] },
      { k: 'sec', text: 'Ajouter une distinction' },
      { k: 'form', rows: [['Nom complet de l’élève *|…', 'Classe|Ex : Première S2'], ['Concours *|Concours général ▾', 'Matière / Discipline|Mathématiques ▾'], ['Distinction *|Premier Prix ▾', 'Niveau|Niveau National ▾'], ['Année scolaire|Ex : 2025/2026', 'Photo de l’élève (URL — optionnel)|https://…']], btn: 'Ajouter au palmarès', tone: 'gold' },
    ],
  },

  'journal-admin': {
    title: 'Journal scolaire', sub: '00 numéro(s) publié(s)',
    blocks: [
      { k: 'table', head: ['N°', 'Titre', 'Date', 'PDF', ''], rows: [['0', 'Titre démo', 'Mois AAAA', 'PDF', '🗑']] },
      { k: 'sec', text: 'Publier un numéro' },
      { k: 'form', rows: [['Numéro|Ex : 1', 'Date de parution|Ex : Juin 2025'], ['Titre du numéro|…'], ['Description|Sommaire, thème principal…'], ['Lien PDF (URL Drive, etc.)|https://…', 'Image de couverture (URL)|optionnel']], btn: 'Publier ce numéro' },
      { k: 'sec', text: 'Actualités du journal' },
      { k: 'form', rows: [['Titre|…', 'Tag|Ex : Atelier, Reportage…'], ['Description|Courte description…']], btn: 'Ajouter' },
    ],
  },

  'gosco-admin': {
    title: 'Gestion GOSCO',
    blocks: [
      { k: 'sec', text: 'Membres élus' },
      { k: 'rows', items: [['Membre démo', 'Rôle démo — Classe démo · compte lié', 'Retirer'], ['Membre démo', 'Rôle démo · compte non lié', 'Retirer']] },
      { k: 'form', rows: [['Nom|…', 'Rôle|Ex : Président'], ['Classe|optionnel', 'Compte élève lié (optionnel)|— Aucun ▾']], btn: 'Ajouter' },
      { k: 'sec', text: 'Ajouter un projet' },
      { k: 'form', rows: [['Titre|…'], ['Description|…']], btn: 'Publier' },
      { k: 'sec', text: 'Ajouter une actualité' },
      { k: 'form', rows: [['Date|Ex : 10 mai', 'Texte|…']], btn: 'Publier' },
    ],
  },

  'faq-admin': {
    title: 'FAQ',
    blocks: [
      { k: 'rows', items: [['Question démo ?', 'Réponse démo…', '🗑'], ['Question démo ?', 'Réponse démo…', '🗑']] },
      { k: 'sec', text: 'Ajouter' },
      { k: 'form', rows: [['Question|Ex : Comment s’inscrire ?'], ['Réponse|…']], btn: 'Ajouter' },
    ],
  },

  'militaire-admin': {
    title: 'Page Militaire',
    blocks: [
      { k: 'sec', text: 'Chiffres clés' },
      { k: 'form', rows: [['Chefs de classe|0', 'Militaires en retraite|0'], ['Gendarmes en activités|0']], btn: 'Enregistrer', tone: 'kaki' },
      { k: 'sec', text: 'Agenda militaire' },
      { k: 'form', rows: [['Date|Ex : 15 mai', 'Titre|…'], ['Description|…']], btn: 'Ajouter', tone: 'kaki' },
      { k: 'sec', text: 'Agenda publié' },
      { k: 'rows', items: [['Date — Titre démo', 'Description démo', 'Retirer']] },
    ],
  },

  'militaire-corps-admin': {
    title: 'Corps militaire', sub: '00 membre(s) — alimente l’organigramme et la présentation du commandement',
    blocks: [
      { k: 'table', head: ['Nom', 'Grade', 'Groupe', 'Ordre', ''], rows: [['Membre démo', 'Grade démo', 'Autorité suprême', '1', '✎ 🗑'], ['Membre démo', 'Grade démo', 'Brigade 1er cycle', '2', '✎ 🗑']] },
      { k: 'sec', text: 'Ajouter un membre' },
      { k: 'form', rows: [['Nom complet *|…', 'Grade|…'], ['Fonction|…'], ['Présentation / biographie|Facultatif'], ['Groupe (position dans l’organigramme)|Autorité suprême ▾', 'Badge affiché|Ex : 1er Cycle…'], ['Couleur du badge|Or ▾', 'Ordre d’affichage|1'], ['Photo officielle|https://… ou assets/img/…']], btn: 'Ajouter', tone: 'kaki' },
    ],
  },

  'mil-chants': {
    title: 'Chants militaires', sub: '00 élément(s) — 00 publié(s), 00 brouillon(s). La page publique n’affiche que les éléments publiés.',
    blocks: [
      { k: 'table', head: ['Titre', 'Détail', 'Statut', ''], rows: [['Chant démo', 'Catégorie démo', '● Publié', 'Dépublier ✎ 🗑'], ['Chant démo', '—', '○ Brouillon', 'Publier ✎ 🗑']] },
      { k: 'sec', text: 'Ajouter' },
      { k: 'form', rows: [['Titre *|Ex : Le chant de la Brigade', 'Catégorie|Ex : Marche, Hymne'], ['Description|Courte présentation (facultatif)'], ['Paroles|Une ligne par vers, une ligne vide entre les couplets'], ['Enregistrement audio|https://… ou assets/audio/…'], ['Document associé (téléchargement)|https://… (PDF, texte…)'], ['Ordre d’affichage|1']], btn: 'Publier', tone: 'kaki' },
      { k: 'alert', tone: 'info', text: 'Aperçu avant publication, enregistrement en brouillon, import des paroles depuis un fichier texte.' },
    ],
  },

  'mil-valeurs': {
    title: 'Traditions et valeurs', sub: '00 élément(s) — 00 publié(s), 00 brouillon(s). La page publique n’affiche que les éléments publiés.',
    blocks: [
      { k: 'table', head: ['Titre', 'Détail', 'Statut', ''], rows: [['Élément démo', 'Valeur', '● Publié', 'Dépublier ✎ 🗑'], ['Élément démo', 'Tradition', '○ Brouillon', 'Publier ✎ 🗑']] },
      { k: 'sec', text: 'Ajouter' },
      { k: 'form', rows: [['Titre *|…', 'Type|Valeur ▾'], ['Contenu|Séparez les paragraphes par une ligne vide'], ['Citation (facultatif)|…', 'Auteur de la citation|…'], ['Illustration (facultatif)|https://… ou assets/img/…'], ['Ordre d’affichage|1']], btn: 'Publier', tone: 'kaki' },
    ],
  },

  'mil-events': {
    title: 'Cérémonies et événements', sub: '00 élément(s) — 00 publié(s), 00 brouillon(s). La page publique n’affiche que les éléments publiés.',
    blocks: [
      { k: 'table', head: ['Titre', 'Détail', 'Statut', ''], rows: [['Événement démo', 'JJ/MM/AAAA HH:MM', '● Publié', 'Dépublier ✎ 🗑'], ['Événement démo', 'JJ/MM/AAAA', '○ Brouillon', 'Publier ✎ 🗑']] },
      { k: 'sec', text: 'Ajouter' },
      { k: 'form', rows: [['Titre *|…'], ['Date *|JJ/MM/AAAA', 'Heure (facultatif)|HH:MM'], ['Lieu|…'], ['Description|…'], ['Affiche ou photo (facultatif)|https://… ou assets/img/…']], btn: 'Publier', tone: 'kaki' },
    ],
  },

  'mil-photos': {
    title: 'Galerie militaire', sub: '00 élément(s) — 00 publié(s), 00 brouillon(s). La page publique n’affiche que les éléments publiés.',
    blocks: [
      { k: 'table', head: ['Photo', 'Détail', 'Statut', ''], rows: [['Légende démo · Album démo', 'Date démo', '● Publié', 'Dépublier ✎ 🗑'], ['Photo sans légende', '—', '○ Brouillon', 'Publier ✎ 🗑']] },
      { k: 'sec', text: 'Ajouter' },
      { k: 'form', rows: [['Photo *|https://… ou assets/img/…'], ['Légende|…', 'Album|…'], ['Date ou contexte|…', 'Ordre d’affichage|1']], btn: 'Publier', tone: 'kaki' },
    ],
  },

  'boite-admin': {
    title: 'Boîte à idées',
    blocks: [{ k: 'toggle' }],
  },

  'idees-list': {
    title: 'Idées reçues', sub: '00 suggestion(s)',
    blocks: [{ k: 'cards', items: [
      { meta: ['JJ/MM/AAAA', 'Classe démo'], cat: 'Catégorie', txt: 'Texte d’une suggestion fictive saisie par un élève.' },
      { meta: ['JJ/MM/AAAA', 'Classe démo'], cat: 'Catégorie', txt: 'Autre suggestion fictive.' },
    ] }],
  },

  'contacts-list': {
    title: 'Messages de contact', sub: '00 message(s) · 1 non lu(s)',
    blocks: [{ k: 'cards', items: [
      { meta: ['JJ/MM/AAAA', 'Nom démo'], cat: 'Parent d’élève', txt: 'Message fictif envoyé depuis le formulaire de contact.', unread: true, actions: ['Marquer lu', 'Supprimer'] },
      { meta: ['JJ/MM/AAAA', 'Nom démo'], cat: 'Visiteur', txt: 'Message fictif déjà lu.', actions: ['Marquer non lu', 'Supprimer'] },
    ] }],
  },

  'join-requests-admin': {
    title: 'Demandes d’adhésion', sub: '2 en attente · 3 au total',
    blocks: [
      { k: 'cards', items: [
        { meta: ['Élève Démo 05', 'GOSCO'], txt: 'Rôle à attribuer si approuvé : Membre', actions: ['Approuver', 'Refuser'] },
        { meta: ['Élève Démo 06', 'GOSCO'], txt: 'Rôle à attribuer si approuvé : Membre', actions: ['Approuver', 'Refuser'] },
      ] },
      { k: 'sec', text: 'Historique' },
      { k: 'rows', items: [['Élève Démo 07 — GOSCO', 'Refusée']] },
    ],
  },

  /* ───── Espace Galerie ───── */
  'albums-list': {
    title: 'Albums publiés', sub: '00 album(s)',
    blocks: [{ k: 'table', head: ['Album', 'Date', 'Photos', ''], rows: [['Album démo', 'Mois AAAA', '0', '🗑'], ['Album démo', 'Mois AAAA', '0', '🗑']] }],
  },
  'albums-new': {
    title: 'Publier un album',
    blocks: [
      { k: 'form', rows: [['Nom de l’album|Ex : Levée des couleurs', 'Date|Ex : Mai 2025']] },
      { k: 'upload' },
      { k: 'form', rows: [], btn: 'Publier l’album' },
    ],
  },
  'photos-manage': {
    title: 'Photos (grille galerie élève)', sub: '00 photo(s)',
    blocks: [
      { k: 'table', head: ['Titre', 'Catégorie', 'Ordre', ''], rows: [['Photo démo', 'Solidarité & Dons', '1', '🗑'], ['Photo démo', 'Sport', '2', '🗑']] },
      { k: 'sec', text: 'Ajouter une photo' },
      { k: 'form', rows: [['Titre|…', 'Catégorie|Vie Scolaire ▾'], ['Sous-titre|…'], ['Image (chemin ou URL)|assets/img/…', 'Ordre d’affichage|3']], btn: 'Ajouter' },
    ],
  },

  /* ───── Espace Leçon (même gestion que le Super Admin : lecons-admin.js) ───── */
  'lecons-new': {
    title: 'Nouvelle leçon de vie', sub: 'Les champs marqués d’une étoile sont obligatoires. Le lien YouTube est facultatif.',
    blocks: [
      { k: 'form', rows: [['Thème *|Citoyenneté ▾', 'Date de publication *|JJ/MM/AAAA'], ['Titre de la leçon *|Ex : L’engagement civique'], ['Nom et prénom du présentateur *|Prénom NOM', 'Matricule du présentateur *|Ex : SIM-0001'], ['Classe du présentateur *|Ex : Classe démo', 'Lien YouTube (facultatif)|https://www.youtube.com/watch?v=…']] },
      { k: 'editor' },
      { k: 'alert', tone: 'info', text: 'Une date future programme la leçon : elle n’apparaît sur le site qu’à partir de ce jour.' },
      { k: 'form', rows: [], btn: 'Enregistrer la leçon' },
    ],
  },

  /* ───── Espace GTD ───── */
  'gtd-rapports-list': {
    title: 'Rapports — GTD démo', sub: '1 rapport(s)',
    blocks: [{ k: 'table', head: ['Date', 'Matière', 'Travail', 'Absents'], rows: [['JJ/MM/AAAA', 'Matière démo', 'Exercices fictifs', '0']] }],
  },
  'gtd-rapport-new': {
    title: 'Déposer un rapport', sub: 'GTD démo',
    blocks: [{ k: 'form', rows: [['Date de la séance|jj/mm/aaaa', 'Matière|Matière du groupe ▾'], ['Travail effectué|Ex : Exercices chapitre 4…'], ['Absents|0', 'Observations|Points à revoir…']], btn: 'Soumettre' }],
  },
}

/** Le responsable Leçon voit la même liste que le Super Admin (lecons-admin.js : LECA_IDS). */
PANELS['lecons-list'] = PANELS['lecons-admin']
