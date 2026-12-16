import { useEffect, useState, type ReactNode } from 'react'
import { Img, Medallion } from '../components/ui'
import type { EleveView } from '../data/content'
import { Chip, ExploreHint, SBtn, SIM_H, STitle, useSimToast, useSynced } from './kit'

/**
 * Reconstitution interactive de l'espace élève (mêmes rubriques et libellés que index.html, pages/exercices.js, pages/gosco.js).
 * Toutes les valeurs sont FICTIVES. Aucune connexion à Firebase : tout reste en mémoire.
 */

type Tab = 'accueil' | 'gtd' | 'gosco' | 'galerie' | 'exercices' | 'programme' | 'securite'
const TABS: { id: Tab; lbl: string; badge?: 'gtd' | 'exo' }[] = [
  { id: 'accueil', lbl: 'Mon espace' }, { id: 'gtd', lbl: 'GTD', badge: 'gtd' }, { id: 'gosco', lbl: 'GOSCO' }, { id: 'galerie', lbl: 'Galerie' },
  { id: 'exercices', lbl: 'Exercices', badge: 'exo' }, { id: 'programme', lbl: 'Mon programme' }, { id: 'securite', lbl: 'Paramètres de sécurité' },
]
const tabOf = (v: EleveView): Tab | null => (v === 'login' ? null : v.startsWith('gosco') ? 'gosco' : (v as Tab))

/* ───────── Données fictives ───────── */
type Doc = { n: string; s: string; k: 'pdf' | 'image' | 'word' }
type Exo = {
  id: string; type: 'classe' | 'gtd'; matiere: string; titre: string; prof: string; chapitre?: string; cible: string
  publie: string; pour?: string; seance?: string; jour: string; consignes: string[]; docs: Doc[]; isNew?: boolean; archive?: boolean
}
const EXOS: Exo[] = [
  { id: 'e1', type: 'classe', matiere: 'Mathématiques', titre: 'Exercices démo — suites numériques', prof: 'Professeur Démo A', chapitre: 'Chapitre démo 3', cible: 'Classe démo', publie: 'lundi (démo)', pour: 'jeudi', jour: 'Jeudi', isNew: true,
    consignes: ['Exercice 1 : consigne de démonstration.', 'Exercice 2 : consigne de démonstration, à rédiger sur une copie double.'], docs: [{ n: 'fiche-exercices-demo.pdf', s: '240 Ko', k: 'pdf' }] },
  { id: 'e2', type: 'classe', matiere: 'Physique', titre: 'Exercice démo — mouvements', prof: 'Professeur Démo B', chapitre: 'Chapitre démo 1', cible: 'Classe démo', publie: 'mardi (démo)', pour: 'vendredi', jour: 'Vendredi', isNew: true,
    consignes: ['Lire le document joint puis répondre aux questions de démonstration.'], docs: [{ n: 'schema-demo.png', s: '180 Ko', k: 'image' }] },
  { id: 'e3', type: 'classe', matiere: 'Français', titre: 'Commentaire de texte démo', prof: 'Professeur Démo C', cible: 'Classe démo', publie: 'vendredi (démo)', pour: 'mardi', jour: 'Mardi',
    consignes: ['Préparer le plan du commentaire du texte de démonstration.'], docs: [{ n: 'texte-demo.docx', s: '35 Ko', k: 'word' }] },
  { id: 'e4', type: 'classe', matiere: 'SVT', titre: 'Exercice démo archivé', prof: 'Professeur Démo D', cible: 'Classe démo', publie: 'semaine passée (démo)', jour: '—', archive: true,
    consignes: ['Exercice de démonstration archivé par le professeur.'], docs: [] },
  { id: 'g1', type: 'gtd', matiere: 'Mathématiques', titre: 'Séance GTD démo — révisions', prof: 'Professeur Démo A', cible: 'Niveau démo · Série S1', publie: 'lundi (démo)', seance: 'mercredi à 15:00', jour: 'Mercredi', isNew: true,
    consignes: ['Exercices de démonstration préparés pour la séance de GTD.'], docs: [{ n: 'seance-gtd-demo.pdf', s: '120 Ko', k: 'pdf' }] },
  { id: 'g2', type: 'gtd', matiere: 'Physique', titre: 'Séance GTD démo — méthode', prof: 'Professeur Démo B', cible: 'Niveau démo · Toutes les séries', publie: 'mardi (démo)', seance: 'samedi', jour: 'Samedi',
    consignes: ['Fiche méthode de démonstration à travailler pendant la séance.'], docs: [] },
]
const GAL: [string, string, string][] = [['dons', 'Solidarité', 'solidarite'], ['interclasse', 'Sport', 'sport'], ['campus', 'Aperçu', 'apercu'], ['randonnee', 'Vie scolaire', 'vie'], ['sport-s1', 'Sport', 'sport'], ['seconde-2025', 'Vie scolaire', 'vie'], ['robotique', 'Culture', 'culture'], ['nos-eleves', 'Remises de prix', 'remises'], ['apercu', 'Aperçu', 'apercu']]
const GAL_F: [string, string][] = [['all', 'Tout voir'], ['solidarite', 'Solidarité & dons'], ['apercu', 'Aperçu LYNAQE'], ['remises', 'Remises de prix'], ['sport', 'Sport'], ['culture', 'Culture'], ['vie', 'Vie scolaire']]

/* ───────── Petites briques ───────── */
const Box = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-xl border border-line bg-surface p-3">
    <div className="text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
    <div className="mt-0.5 text-sm font-semibold text-paper">{value}</div>
  </div>
)
const Hero = ({ badge, title, sub }: { badge: string; title: string; sub?: string }) => (
  <div className="relative mb-4 overflow-hidden rounded-xl bg-gradient-to-r from-navy-700 to-royal/50 px-5 py-3.5">
    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-sky-200">{badge}</span>
    <div className="mt-1 font-display text-xl font-bold">{title}</div>
    {sub && <div className="text-[11px] text-slate-300">{sub}</div>}
  </div>
)
const Paper = ({ children = 'Travail à réaliser sur papier et à remettre directement à votre professeur.' }: { children?: ReactNode }) => (
  <p className="mt-2 rounded-lg border border-copper/40 bg-copper/10 px-3 py-1.5 text-[10.5px] text-sand">✎ {children}</p>
)
const docIcon = (k: Doc['k']) => (k === 'pdf' ? '📕' : k === 'word' ? '📘' : '🖼')

function Lock({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(60)
  useEffect(() => {
    if (n <= 0) { onDone(); return }
    const t = window.setTimeout(() => setN((x) => x - 1), 1000)
    return () => window.clearTimeout(t)
  }, [n, onDone])
  return <div role="alert" className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-[10.5px] text-red-300">Trop d’essais erronés. Réessayez dans {n} s.</div>
}

export function SimStudent({ view: forced }: { view: EleveView }) {
  const [view, setView] = useSynced<EleveView>(forced)
  const [open, setOpen] = useState<string | null>(forced === 'exercices' ? 'e1' : null)
  const [favs, setFavs] = useState<Set<string>>(new Set(['e2']))
  const [seen, setSeen] = useState(false)
  const [mat, setMat] = useState('')
  const [onlyFav, setOnlyFav] = useState(false)
  const [preview, setPreview] = useState<Doc | null>(null)
  const [gal, setGal] = useState('all')
  const [lb, setLb] = useState<number | null>(null)
  const [locked, setLocked] = useState(false)
  const [chat, setChat] = useState<{ who: string; txt: string; mine?: boolean }[]>([
    { who: 'Membre démo · Président', txt: 'Message de démonstration aux membres du GOSCO.' },
    { who: 'Élève Démo · Membre', txt: 'Réponse fictive.', mine: true },
  ])
  const { show, node } = useSimToast()
  const tab = tabOf(view)

  const newCount = (type: Exo['type']) => (seen ? 0 : EXOS.filter((e) => e.type === type && e.isNew).length)
  const openExo = (id: string) => { const e = EXOS.find((x) => x.id === id); if (!e) return; setOpen(id); setView(e.type === 'gtd' ? 'gtd' : 'exercices') }
  const goTab = (t: Tab) => setView(t === 'gosco' ? 'gosco-nm' : t)
  const toggleFav = (id: string) => setFavs((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n })

  const feed = (type: Exo['type']) => {
    const list = EXOS.filter((e) => e.type === type && e.isNew)
    if (!list.length) return null
    const nw = newCount(type)
    return (
      <div className="mb-3 rounded-xl border border-sky/30 bg-royal/10 p-2.5">
        <div className="mb-1.5 flex items-center justify-between">
          <strong className="text-[11px] text-sky-200">🔔 Nouveautés {nw > 0 && <span className="ml-1 rounded-full bg-copper px-1.5 text-[9.5px] text-white">{nw} nouveau{nw > 1 ? 'x' : ''}</span>}</strong>
          <SBtn small tone="ghost" onClick={() => setSeen(true)}>✓ Tout marquer comme lu</SBtn>
        </div>
        {list.map((e) => (
          <button type="button" key={e.id} onClick={() => openExo(e.id)} className={`flex w-full justify-between rounded-md px-2 py-1 text-left text-[10.5px] transition hover:bg-white/5 ${!seen ? 'text-paper' : 'text-slate-400'}`}>
            <span>Nouvel exercice de {e.matiere} : {e.titre}</span><span className="text-slate-500">{e.publie}</span>
          </button>
        ))}
      </div>
    )
  }

  const card = (e: Exo) => {
    const isOpen = open === e.id, fav = favs.has(e.id)
    return (
      <div key={e.id} className={`mb-2 overflow-hidden rounded-xl border ${isOpen ? 'border-sky/50' : 'border-line'} ${e.archive ? 'opacity-70' : ''} bg-surface`}>
        <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)} className="flex w-full items-center gap-2 px-3 py-2 text-left transition hover:bg-white/5">
          <Chip tone={e.type === 'gtd' ? 'copper' : 'sky'}>{e.type === 'gtd' ? 'GTD' : 'Classe'}</Chip>
          <span className="text-[10.5px] font-semibold text-sky-200">{e.matiere}</span>
          <span className="min-w-0 flex-1 truncate text-[11px] text-paper">{e.titre}</span>
          {e.seance && <span className="text-[10px] text-sand">{e.seance}</span>}
          {fav && <span className="text-gold" aria-label="Favori">★</span>}
          <span className="text-slate-500">{isOpen ? '▴' : '▾'}</span>
        </button>
        {isOpen && (
          <div className="fade-in border-t border-line px-3 py-2.5 text-[10.5px]">
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-400">
              <span>👤 {e.prof}</span>{e.chapitre && <span>🔖 {e.chapitre}</span>}<span>👥 {e.cible}</span>
              <span>📣 Publié le {e.publie}</span>
              {e.pour && <span className="text-sand">📅 À réaliser pour {e.pour}</span>}{e.seance && <span className="text-sand">📅 Séance GTD : {e.seance}</span>}
            </div>
            <div className="mt-2 space-y-1 text-slate-200">{e.consignes.map((c) => <p key={c}>{c}</p>)}</div>
            {e.docs.map((d) => (
              <div key={d.n} className="mt-2 flex items-center gap-2 rounded-lg border border-line bg-navy-950/50 px-2 py-1.5">
                <span>{docIcon(d.k)}</span><span className="min-w-0 flex-1 truncate">{d.n} <small className="text-slate-500">{d.s}</small></span>
                {d.k !== 'word' && <SBtn small tone="ghost" onClick={() => setPreview(d)}>👁 Aperçu</SBtn>}
                <SBtn small tone="ghost" onClick={() => show('Simulation : aucun fichier n’est téléchargé.')}>⬇ Télécharger</SBtn>
              </div>
            ))}
            <div className="mt-2 flex gap-1.5">
              <SBtn small tone="ghost" active={fav} onClick={() => toggleFav(e.id)}>{fav ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}</SBtn>
              <SBtn small tone="ghost" onClick={() => show('Simulation : l’impression ne contiendrait que cet exercice.')}>🖨 Imprimer</SBtn>
            </div>
            <Paper />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="relative select-none bg-navy-900 text-[13px] text-slate-200">
      {/* Barre du haut */}
      <div className="flex items-center gap-3 border-b border-line bg-navy-800/90 px-4 py-2">
        <Medallion size={26} glow={false} />
        <div className="leading-tight"><div className="text-xs font-semibold text-paper">LYNAQE — Kaffrine</div><div className="text-[9px] text-slate-400">Espace → Élève</div></div>
        <div className="ml-auto"><ExploreHint /></div>
      </div>

      {/* Navigation élève (visible une fois connecté) */}
      {tab && (
        <nav aria-label="Menu de l’espace élève" className="sim-scroll flex items-center gap-1 overflow-x-auto border-b border-line bg-navy-800/50 px-3 py-1.5 text-[11px]">
          {TABS.map((t) => {
            const b = t.badge === 'gtd' ? newCount('gtd') : t.badge === 'exo' ? newCount('classe') : 0
            return (
              <button type="button" key={t.id} onClick={() => goTab(t.id)} aria-current={t.id === tab ? 'page' : undefined}
                className={`shrink-0 rounded-lg px-2.5 py-1.5 transition-colors ${t.id === tab ? 'bg-royal text-white' : 'text-slate-400 hover:bg-white/5 hover:text-sky-200'}`}>
                {t.lbl}{b > 0 && <span className="ml-1 rounded-full bg-copper px-1.5 text-[9px] text-white">{b}</span>}
              </button>
            )
          })}
          <button type="button" onClick={() => setView('login')} className="ml-auto shrink-0 px-2 text-slate-500 hover:text-red-300">Déconnexion</button>
        </nav>
      )}

      <div key={view} className={`fade-in sim-scroll ${SIM_H} overflow-y-auto p-4 sm:p-5`}>
        {view === 'login' && (
          <div className="mx-auto mt-1 max-w-xs rounded-2xl border border-line bg-surface p-5 text-center">
            <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-full bg-royal/20 text-lg">🎓</div>
            <div className="font-display text-lg font-bold">Espace Élève — Connexion</div>
            <div className="mt-1 text-[11px] text-slate-400">Réservé aux élèves du LYNAQE. Saisissez votre adresse e-mail et votre mot de passe.</div>
            {locked && <Lock onDone={() => setLocked(false)} />}
            <div className="mt-3 space-y-2 text-left">
              <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-2 text-slate-500">prenom.nom@exemple.com</div>
              <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-2 tracking-widest text-slate-500">••••••••</div>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button type="button" disabled={locked} onClick={() => setView('accueil')} className="relative rounded-lg bg-royal px-4 py-2 text-xs font-medium text-white shadow-[0_0_0_4px_rgba(59,130,246,.25)] transition enabled:hover:bg-sky disabled:opacity-40">
                {!locked && <span className="pulse-ring absolute inset-0 rounded-lg border border-sky" />}Se connecter
              </button>
              <SBtn tone="ghost" onClick={() => setLocked(true)}>Simuler 3 essais erronés</SBtn>
            </div>
            <div className="mt-3 text-[11px] text-sky-300 underline">Mot de passe oublié ?</div>
          </div>
        )}

        {view === 'accueil' && (
          <>
            <div className="mb-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-copper/90 to-gold/90 px-4 py-2.5 text-navy-950">
              <span className="text-xs font-semibold">💡 La boîte à idées est ouverte !</span>
              <SBtn small tone="ghost" className="!bg-navy-950/85 !text-sand" onClick={() => show('Simulation : catégorie, idée, classe facultative, envoi anonyme possible.')}>Donner mon avis</SBtn>
            </div>
            <STitle>Bienvenue, Élève Démo</STitle>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Box label="Matricule" value="SIM-0001" /><Box label="Classe" value="Classe démo" /><Box label="Niveau" value="Lycée" /><Box label="Série" value="S1" />
            </div>
            <div className="mt-3"><STitle>Accès rapides</STitle></div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              {([['gtd', 'Mon GTD'], ['gosco', 'GOSCO'], ['galerie', 'Galerie']] as [Tab, string][]).map(([t, l]) => (
                <button type="button" key={t} onClick={() => goTab(t)} className="rounded-xl border border-line bg-surface p-3 text-sky-200 transition hover:border-sky/60">{l}</button>
              ))}
            </div>
          </>
        )}

        {view === 'gtd' && (
          <>
            <Hero badge="Mon groupe" title="Mon GTD" sub="Vous ne voyez que le(s) groupe(s) dont vous êtes membre" />
            <STitle>Exercices des séances GTD</STitle>
            {feed('gtd')}
            <div className="mb-1 text-[10.5px] font-semibold text-slate-300">Séances de la semaine</div>
            {EXOS.filter((e) => e.type === 'gtd').map(card)}
            <div className="mt-3 rounded-xl border border-line bg-surface p-4">
              <div className="font-display text-lg font-bold">Groupe démo</div>
              <div className="mt-2 text-xs font-semibold text-paper">Emploi du temps</div>
              <div className="mt-1 divide-y divide-line text-[12px] text-slate-300">
                <div className="flex justify-between py-1"><span>Mercredi</span><span>Mathématiques</span></div>
                <div className="flex justify-between py-1"><span>Samedi</span><span>Physique</span></div>
              </div>
              <div className="mt-2 text-xs font-semibold text-paper">Responsables</div>
              <div className="mt-1 flex gap-2 text-[11px]"><Chip tone="copper">Responsable démo (G)</Chip><Chip tone="copper">Responsable démo (F)</Chip></div>
              <div className="mt-2 text-xs font-semibold text-paper">Derniers rapports</div>
              <div className="mt-1 grid grid-cols-4 gap-2 rounded-lg bg-navy-950/60 px-3 py-2 text-[11px] text-slate-400">
                <span>Date</span><span>Matière</span><span>Travail</span><span>Absents</span>
                <span className="text-slate-300">JJ/MM</span><span className="text-slate-300">Démo</span><span className="text-slate-300">Exemple</span><span className="text-slate-300">0</span>
              </div>
            </div>
          </>
        )}

        {view === 'exercices' && (() => {
          const all = EXOS.filter((e) => e.type === 'classe')
          const list = all.filter((e) => (!mat || e.matiere === mat) && (!onlyFav || favs.has(e.id)))
          const cur = list.filter((e) => !e.archive), arch = list.filter((e) => e.archive)
          return (
            <>
              <Hero badge="Travail scolaire" title="Exercices" sub="Les exercices de vos professeurs pour votre classe — à réaliser sur papier" />
              {feed('classe')}
              <div className="mb-2 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-surface/60 p-2">
                <span className="rounded-md border border-line bg-navy-950/70 px-2 py-1 text-[10px] text-slate-500">🔍 Rechercher (titre, consignes, chapitre…)</span>
                {['', ...Array.from(new Set(all.map((e) => e.matiere)))].map((m) => (
                  <SBtn key={m || 'all'} small tone="ghost" active={mat === m} onClick={() => setMat(m)}>{m || 'Toutes les matières'}</SBtn>
                ))}
                <SBtn small tone="ghost" active={onlyFav} onClick={() => setOnlyFav(!onlyFav)}>★ Favoris</SBtn>
                <SBtn small tone="ghost" onClick={() => { setMat(''); setOnlyFav(false) }}>↺ Réinitialiser</SBtn>
              </div>
              <div className="mb-2 text-[10.5px] text-slate-400">{list.length} exercice{list.length > 1 ? 's' : ''}</div>
              {cur.length ? cur.map(card) : <p className="text-[11px] text-slate-400">Aucun exercice ne correspond à ces critères.</p>}
              {arch.length > 0 && <details className="mt-2 rounded-xl border border-line bg-navy-950/40 p-2"><summary className="cursor-pointer text-[10.5px] text-slate-300">🗄 Archives <span className="text-slate-500">{arch.length}</span></summary><div className="mt-2">{arch.map(card)}</div></details>}
            </>
          )
        })()}

        {view === 'programme' && (
          <>
            <Hero badge="Cette semaine" title="Mon programme de travail" sub="Exercices de classe et séances GTD, réunis automatiquement" />
            <div className="mb-3 rounded-lg bg-navy-950/60 px-3 py-2 font-num text-[11px] font-semibold tracking-[.15em] text-sand">MON PROGRAMME DE TRAVAIL — SEMAINE DÉMO</div>
            <div className="mb-1 text-[11px] font-semibold text-sky-200">✎ Exercices de classe <span className="text-slate-500">{EXOS.filter((e) => e.type === 'classe' && !e.archive).length}</span></div>
            {EXOS.filter((e) => e.type === 'classe' && !e.archive).map((e) => (
              <button type="button" key={e.id} onClick={() => openExo(e.id)} className="mb-1 flex w-full items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-left text-[11px] transition hover:border-sky/60">
                <strong className="text-paper">{e.matiere}</strong><span className="min-w-0 flex-1 truncate text-slate-300">: {e.titre}</span><em className="text-sand">pour {e.pour}</em>
              </button>
            ))}
            <div className="mb-1 mt-3 text-[11px] font-semibold text-sand">⚗ GTD <span className="text-slate-500">{EXOS.filter((e) => e.type === 'gtd').length}</span></div>
            {EXOS.filter((e) => e.type === 'gtd').map((e) => (
              <button type="button" key={e.id} onClick={() => openExo(e.id)} className="mb-1 flex w-full items-center gap-2 rounded-lg border border-copper/40 bg-copper/5 px-3 py-1.5 text-left text-[11px] transition hover:border-copper">
                <strong className="text-paper">{e.matiere}</strong><span className="min-w-0 flex-1 truncate text-slate-300">: {e.titre}</span><em className="text-sand">{e.seance}</em>
              </button>
            ))}
            <Paper>Les exercices se réalisent sur papier et se remettent directement aux professeurs.</Paper>
          </>
        )}

        {view === 'gosco-nm' && (
          <>
            <Hero badge="Gouvernement élu" title="GOSCO" />
            <div className="rounded-2xl border border-line bg-surface p-7 text-center">
              <div className="text-3xl">🏛️</div>
              <div className="mt-2 font-display text-lg font-bold">Vous ne faites pas partie du GOSCO</div>
              <div className="mt-1 text-xs text-slate-400">Le GOSCO est le gouvernement scolaire élu du LYNAQE.</div>
              <button type="button" onClick={() => setView('gosco-pending')} className="relative mt-4 inline-flex rounded-lg bg-royal px-4 py-2 text-xs font-medium text-white transition hover:bg-sky">
                <span className="pulse-ring absolute inset-0 rounded-lg border border-sky" />✈ Demander à rejoindre le GOSCO
              </button>
            </div>
          </>
        )}

        {view === 'gosco-pending' && (
          <>
            <Hero badge="Gouvernement élu" title="GOSCO" />
            <div className="rounded-2xl border border-line bg-surface p-7 text-center">
              <div className="text-3xl">⏳</div>
              <div className="mt-2 font-display text-lg font-bold">Demande envoyée</div>
              <div className="mt-1 text-xs text-slate-400">Votre demande d’adhésion au GOSCO est en attente de traitement.</div>
              <div className="mx-auto mt-3 w-fit rounded-full border border-copper/60 bg-copper/10 px-3 py-1 text-[11px] text-sand">Statut : en attente</div>
              <div className="mt-3"><SBtn tone="ghost" onClick={() => setView('gosco-member')}>Démo : l’administration approuve →</SBtn></div>
            </div>
          </>
        )}

        {view === 'gosco-member' && (
          <>
            <STitle>Bienvenue, Élève Démo</STitle>
            <div className="grid grid-cols-2 gap-2"><Box label="Votre rôle au GOSCO" value="Membre" /><Box label="Projets en cours" value="Projet démo" /></div>
            <div className="mt-3"><STitle>Membres élus</STitle></div>
            <div className="mb-3 grid grid-cols-3 gap-2">{['Président', 'Secrétaire', 'Trésorier'].map((r) => (
              <div key={r} className="rounded-lg border border-line bg-surface p-2 text-center"><div className="text-[9.5px] uppercase tracking-wide text-sand">{r}</div><div className="text-[11px] text-paper">Membre démo</div></div>
            ))}</div>
            <STitle>Communication du GOSCO</STitle>
            <div className="space-y-2 rounded-xl border border-line bg-surface p-3 text-[12px]">
              {chat.map((m, i) => (
                <div key={i} className={`fade-in max-w-[75%] rounded-lg p-2 ${m.mine ? 'ml-auto bg-royal/30' : 'bg-navy-950/70'}`}><div className={`text-[10px] font-semibold ${m.mine ? 'text-sand' : 'text-sky-300'}`}>{m.who}</div>{m.txt}</div>
              ))}
              <div className="flex gap-2 pt-1">
                <div className="flex-1 rounded-lg border border-line bg-navy-950/70 px-3 py-1.5 text-slate-500">Votre message aux membres du GOSCO…</div>
                <SBtn onClick={() => setChat((c) => [...c, { who: 'Élève Démo · Membre', txt: 'Nouveau message de démonstration.', mine: true }])}>Envoyer</SBtn>
              </div>
            </div>
          </>
        )}

        {view === 'galerie' && (
          <>
            <div className="mb-3 flex flex-wrap gap-1.5 text-[10px]">
              {GAL_F.map(([id, f]) => (
                <button type="button" key={id} onClick={() => setGal(id)} aria-pressed={gal === id}
                  className={`rounded-full border px-2.5 py-1 transition ${gal === id ? 'border-copper bg-copper/20 text-sand' : 'border-line text-slate-400 hover:border-sky/60'}`}>{f}</button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {GAL.map(([n, l, c], i) => (gal === 'all' || gal === c) && (
                <button type="button" key={n} onClick={() => setLb(i)} className="relative overflow-hidden rounded-lg" aria-label={`Agrandir : ${l}`}>
                  <Img name={n} alt="" className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" sizes="200px" />
                  <span className="absolute bottom-1 left-1 rounded bg-navy-950/75 px-1.5 py-0.5 text-[9px] text-sky-200">{l}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {view === 'securite' && (
          <>
            <div className="font-display text-lg font-bold">Mon compte</div>
            <div className="mb-3 text-[11px] text-slate-400">Votre adresse de connexion et votre code</div>
            <div className="mb-3 rounded-xl border border-line bg-surface p-3">
              <div className="text-[11px] font-semibold text-paper">🪪 Mon adresse de connexion</div>
              <code className="mt-1 block rounded bg-navy-950/70 px-2 py-1 text-[11px] text-sky-200">eleve.demo@exemple.com</code>
              <div className="mt-1 text-[10px] text-slate-400">Élève · espace Élèves</div>
              <div className="text-[10px] text-slate-500">Votre adresse e-mail est votre identifiant. Seul le Super Administrateur crée les comptes.</div>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3">
              <div className="mb-2 text-[11px] font-semibold text-paper">🔑 Modifier mon mot de passe</div>
              {['Code ou mot de passe actuel', 'Nouveau mot de passe', 'Confirmer le nouveau mot de passe'].map((l) => (
                <div key={l} className="mb-1.5"><div className="text-[9.5px] text-slate-400">{l}</div><div className="rounded-md border border-line bg-navy-950/70 px-2 py-1 text-[10.5px] tracking-widest text-slate-500">••••••••</div></div>
              ))}
              <div className="mb-2 text-[10px] text-slate-500">Un mot de passe de 8 caractères au moins.</div>
              <SBtn onClick={() => show()}>✓ Enregistrer</SBtn>
            </div>
          </>
        )}
      </div>

      {/* Visionneuse (galerie) */}
      {lb !== null && (
        <div className="fade-in absolute inset-0 z-30 grid place-items-center bg-navy-950/95 p-6" role="dialog" aria-label="Visionneuse">
          <button type="button" onClick={() => setLb(null)} className="absolute right-3 top-3 rounded-full border border-line px-2.5 py-1 text-xs text-slate-300 hover:text-white" aria-label="Fermer">✕</button>
          <Img name={GAL[lb][0]} alt="" className="max-h-[80%] rounded-lg object-contain" sizes="600px" />
          <div className="mt-2 text-xs text-sky-200">{GAL[lb][1]}</div>
        </div>
      )}
      {/* Aperçu d'un document joint */}
      {preview && (
        <div className="fade-in absolute inset-0 z-30 grid place-items-center bg-navy-950/90 p-6" role="dialog" aria-label="Aperçu du document">
          <div className="w-full max-w-sm overflow-hidden rounded-xl border border-line bg-navy-900">
            <div className="flex items-center justify-between border-b border-line px-3 py-2 text-[11px]"><strong>{preview.n}</strong><SBtn small tone="ghost" onClick={() => setPreview(null)}>✕ Fermer</SBtn></div>
            <div className="space-y-2 bg-paper/95 p-5 text-navy-900">
              <div className="h-3 w-2/3 rounded bg-navy-900/70" />
              {[90, 80, 95, 60, 85, 70].map((w, i) => <div key={i} className="h-2 rounded bg-navy-900/25" style={{ width: `${w}%` }} />)}
              <div className="pt-2 text-center text-[10px] italic text-navy-700">Document de démonstration</div>
            </div>
          </div>
        </div>
      )}
      {node}
    </div>
  )
}
