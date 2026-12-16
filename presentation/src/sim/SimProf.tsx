import { useState } from 'react'
import { Medallion } from '../components/ui'
import { PROF_MENU, type ProfPanel } from '../data/content'
import { Chip, ExploreHint, SBtn, SField, SIM_H, STitle, useSimToast, useSynced } from './kit'

/**
 * Reconstitution interactive de l'espace Professeur (admin/auth.js BASE_ROLES.prof, admin/prof-espace.js, admin/exercices.js).
 * Données FICTIVES, état en mémoire uniquement : aucune connexion à Firebase.
 */

type Statut = 'brouillon' | 'programme' | 'publie' | 'archive'
type Ex = { id: number; type: 'classe' | 'gtd'; titre: string; matiere: string; chapitre: string; cible: string; statut: Statut; date: string; seance?: string }
const ST: Record<Statut, { lbl: string; tone: 'slate' | 'violet' | 'green' | 'red' }> = {
  brouillon: { lbl: 'Brouillon', tone: 'slate' }, programme: { lbl: 'Programmé', tone: 'violet' }, publie: { lbl: 'Publié', tone: 'green' }, archive: { lbl: 'Archivé', tone: 'red' },
}
const TABS: [Statut | 'tous', string][] = [['tous', 'Tous'], ['brouillon', 'Brouillons'], ['programme', 'Programmés'], ['publie', 'Publiés'], ['archive', 'Archivés']]
const INIT: Ex[] = [
  { id: 1, type: 'classe', titre: 'Exercices démo — suites numériques', matiere: 'Mathématiques', chapitre: 'Chapitre démo 3', cible: 'Classe démo A', statut: 'publie', date: 'lundi (démo)' },
  { id: 2, type: 'classe', titre: 'Problème démo — fonctions', matiere: 'Mathématiques', chapitre: 'Chapitre démo 2', cible: 'Classe démo B', statut: 'programme', date: 'vendredi 08:00 (démo)' },
  { id: 3, type: 'classe', titre: 'Fiche démo en préparation', matiere: 'Mathématiques', chapitre: 'Chapitre démo 4', cible: 'Classe démo A', statut: 'brouillon', date: '—' },
  { id: 4, type: 'classe', titre: 'Exercice démo du trimestre passé', matiere: 'Mathématiques', chapitre: 'Chapitre démo 1', cible: 'Classe démo B', statut: 'archive', date: 'semaine passée (démo)' },
  { id: 5, type: 'gtd', titre: 'Séance GTD démo — révisions', matiere: 'Mathématiques', chapitre: 'Chapitre démo 3', cible: 'Niveau démo · Série S1', statut: 'publie', date: 'lundi (démo)', seance: 'mercredi 15:00' },
  { id: 6, type: 'gtd', titre: 'Séance GTD démo — méthode', matiere: 'Mathématiques', chapitre: 'Chapitre démo 2', cible: 'Niveau démo · Toutes les séries', statut: 'programme', date: 'jeudi 18:00 (démo)', seance: 'samedi 10:00' },
]
const CLASSES = [{ c: 'Classe démo A', n: 4 }, { c: 'Classe démo B', n: 3 }]
const EDT: [string, string, string][] = [['Lundi', '08:00 – 10:00', 'Classe démo A'], ['Mardi', '10:00 – 12:00', 'Classe démo B'], ['Jeudi', '08:00 – 10:00', 'Classe démo B'], ['Vendredi', '14:00 – 16:00', 'Classe démo A']]
const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']

export function SimProf({ view: forced }: { view: ProfPanel }) {
  const [view, setView] = useSynced<ProfPanel>(forced)
  const [exs, setExs] = useState<Ex[]>(INIT)
  const [tab, setTab] = useState<Statut | 'tous'>('tous')
  const [roster, setRoster] = useState<string | null>('Classe démo A')
  const [pub, setPub] = useState<'immediate' | 'programmee' | 'brouillon'>('immediate')
  const [formType, setFormType] = useState<'classe' | 'gtd'>('classe')
  const [dests, setDests] = useState<Set<string>>(new Set(['Classe démo A']))
  const [month, setMonth] = useState(9)
  const [calTab, setCalTab] = useState<'cal' | 'hist'>('cal')
  const { show, node } = useSimToast()

  const menuActive = view === 'ex-form' ? (formType === 'gtd' ? 'ex-gtd' : 'ex-classe') : view
  const count = (s: Statut) => exs.filter((e) => e.statut === s).length
  const setStatut = (id: number, statut: Statut) => setExs((l) => l.map((e) => (e.id === id ? { ...e, statut } : e)))

  const openForm = (t: 'classe' | 'gtd') => { setFormType(t); setView('ex-form') }
  const save = () => {
    const statut: Statut = pub === 'immediate' ? 'publie' : pub === 'programmee' ? 'programme' : 'brouillon'
    const ex: Ex = {
      id: Date.now(), type: formType, titre: formType === 'gtd' ? 'Nouvelle séance GTD (simulation)' : 'Nouvel exercice (simulation)', matiere: 'Mathématiques', chapitre: 'Chapitre démo',
      cible: formType === 'gtd' ? 'Niveau démo · Série S1' : [...dests].join(', ') || 'Classe démo A', statut, date: statut === 'brouillon' ? '—' : statut === 'programme' ? 'date programmée (démo)' : 'à l’instant',
      seance: formType === 'gtd' ? 'mercredi 15:00' : undefined,
    }
    setExs((l) => [ex, ...l]); setTab('tous'); setView(formType === 'gtd' ? 'ex-gtd' : 'ex-classe')
    show(`${ST[statut].lbl} dans la simulation — rien n’est enregistré.`)
  }

  const list = (type: 'classe' | 'gtd') => {
    const rows = exs.filter((e) => e.type === type && (tab === 'tous' || e.statut === tab))
    return (
      <>
        <div className="mb-2 flex flex-wrap items-center gap-1">
          {TABS.map(([id, l]) => (
            <SBtn key={id} small tone="ghost" active={tab === id} onClick={() => setTab(id)}>
              {l} <span className="text-slate-500">{id === 'tous' ? exs.filter((e) => e.type === type).length : exs.filter((e) => e.type === type && e.statut === id).length}</span>
            </SBtn>
          ))}
          <span className="ml-auto" />
          <SBtn small onClick={() => openForm(type)}>＋ {type === 'gtd' ? 'Préparer une séance GTD' : 'Nouvel exercice'}</SBtn>
        </div>
        {rows.length === 0 && <p className="rounded-lg border border-dashed border-line p-4 text-center text-[11px] text-slate-400">Aucun exercice dans cet onglet.</p>}
        {rows.map((e) => (
          <div key={e.id} className="fade-in mb-1.5 rounded-xl border border-line bg-surface px-3 py-2">
            <div className="flex items-center gap-2">
              <Chip tone={ST[e.statut].tone}>{ST[e.statut].lbl}</Chip>
              <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-paper">{e.titre}</span>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-3 text-[10px] text-slate-400">
              <span>{e.matiere} · {e.chapitre}</span><span>👥 {e.cible}</span>{e.seance && <span className="text-sand">Séance : {e.seance}</span>}<span>📣 {e.date}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              <SBtn small tone="ghost" onClick={() => openForm(e.type)}>✎ Modifier</SBtn>
              <SBtn small tone="ghost" onClick={() => { setExs((l) => [{ ...e, id: Date.now(), titre: `${e.titre} (copie)`, statut: 'brouillon', date: '—' }, ...l]); show('Copie créée en brouillon (simulation).') }}>⧉ Dupliquer</SBtn>
              {e.statut === 'archive'
                ? <SBtn small tone="green" onClick={() => setStatut(e.id, 'publie')}>↺ Remettre en ligne</SBtn>
                : <SBtn small tone="ghost" onClick={() => setStatut(e.id, 'archive')}>🗄 Archiver</SBtn>}
              <SBtn small tone="red" onClick={() => { setExs((l) => l.filter((x) => x.id !== e.id)); show('Supprimé de la simulation.') }}>🗑 Supprimer</SBtn>
            </div>
          </div>
        ))}
      </>
    )
  }

  /* ── Connexion ── */
  if (view === 'login') {
    return (
      <div className="relative bg-navy-900 text-[13px] text-slate-200">
        <div className={`fade-in ${SIM_H} grid place-items-center p-4`}>
          <div className="w-full max-w-xs rounded-2xl border border-line bg-surface p-5 text-center">
            <Medallion size={44} glow={false} className="mx-auto" />
            <div className="mt-2 font-display text-lg font-bold">Espace Professeur</div>
            <div className="mt-1 text-[11px] text-slate-400">Connectez-vous avec votre adresse e-mail et votre mot de passe.</div>
            <div className="mt-3 space-y-2 text-left">
              <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-2 text-slate-500">professeur.demo@exemple.com</div>
              <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-2 tracking-widest text-slate-500">••••••••</div>
            </div>
            <button type="button" onClick={() => setView('pr-dash')} className="relative mt-3 w-full rounded-lg bg-royal px-4 py-2 text-xs font-medium text-white transition hover:bg-sky">
              <span className="pulse-ring absolute inset-0 rounded-lg border border-sky" />Se connecter
            </button>
            <div className="mt-2 text-[10px] text-slate-500">Un compte d’un autre rôle est conduit dans son propre espace.</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative bg-navy-900 text-[13px] text-slate-200">
      <div className="flex items-center gap-3 border-b border-line bg-navy-800/90 px-4 py-2">
        <Medallion size={24} glow={false} />
        <div className="leading-tight"><div className="text-xs font-semibold text-paper">Espace Professeur</div><div className="text-[9px] text-slate-400">Professeur Démo · Mathématiques</div></div>
        <div className="ml-auto flex items-center gap-2"><ExploreHint /><button type="button" onClick={() => setView('login')} className="text-[10px] text-slate-500 hover:text-red-300">Déconnexion</button></div>
      </div>
      <div className={`grid ${SIM_H} grid-cols-[auto_minmax(0,1fr)]`}>
        <nav aria-label="Menu de l’espace professeur" className="sim-scroll w-12 overflow-y-auto border-r border-line bg-navy-950/60 py-2 sm:w-44">
          {PROF_MENU.map((m) => (
            <button type="button" key={m.id} onClick={() => setView(m.id)} aria-current={menuActive === m.id ? 'page' : undefined} title={m.lbl}
              className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-[11px] transition-colors ${menuActive === m.id ? 'border-l-2 border-copper bg-royal/20 text-sand' : 'border-l-2 border-transparent text-slate-400 hover:bg-white/5 hover:text-sky-200'}`}>
              <span className="w-4 text-center">{m.ico}</span><span className="hidden truncate sm:inline">{m.lbl}</span>
            </button>
          ))}
        </nav>

        <div key={view} className="fade-in sim-scroll overflow-y-auto p-3.5 pb-10">
          {view === 'pr-dash' && (
            <>
              <STitle>Tableau de bord</STitle>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(['publie', 'programme', 'brouillon', 'archive'] as Statut[]).map((s) => (
                  <button type="button" key={s} onClick={() => { setTab(s); setView('ex-classe') }} className="rounded-xl border border-line bg-surface p-2.5 text-left transition hover:border-sky/60">
                    <div className="font-num text-xl font-semibold text-paper">{count(s)}</div><div className="text-[10px] text-slate-400">{ST[s].lbl}s</div>
                  </button>
                ))}
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-surface p-2.5">
                  <div className="mb-1 text-[11px] font-semibold text-paper">Mes classes</div>
                  <div className="flex flex-wrap gap-1">{CLASSES.map((c) => <Chip key={c.c}>{c.c}</Chip>)}</div>
                  <div className="mb-1 mt-2 text-[11px] font-semibold text-paper">Mes matières</div><Chip tone="copper">Mathématiques</Chip>
                </div>
                <div className="rounded-xl border border-line bg-surface p-2.5">
                  <div className="mb-1 text-[11px] font-semibold text-paper">Aujourd’hui</div>
                  <div className="text-[10.5px] text-slate-300">08:00 – 10:00 · Classe démo A</div>
                  <div className="mb-1 mt-2 text-[11px] font-semibold text-paper">Prochaines séances GTD</div>
                  {exs.filter((e) => e.type === 'gtd' && e.statut !== 'archive').map((e) => <div key={e.id} className="text-[10.5px] text-slate-300">{e.seance} · {e.cible}</div>)}
                </div>
              </div>
              <div className="mt-2 rounded-xl border border-line bg-surface p-2.5">
                <div className="mb-1 text-[11px] font-semibold text-paper">Publications programmées</div>
                {exs.filter((e) => e.statut === 'programme').map((e) => <div key={e.id} className="flex justify-between text-[10.5px] text-slate-300"><span className="truncate">{e.titre}</span><span className="text-violet-300">{e.date}</span></div>)}
              </div>
            </>
          )}

          {view === 'pr-classes' && (
            <>
              <STitle>Mes classes</STitle>
              {CLASSES.map((c) => (
                <div key={c.c} className="mb-2 overflow-hidden rounded-xl border border-line bg-surface">
                  <button type="button" aria-expanded={roster === c.c} onClick={() => setRoster(roster === c.c ? null : c.c)} className="flex w-full items-center justify-between px-3 py-2 text-left text-[11px] hover:bg-white/5">
                    <strong className="text-paper">{c.c}</strong>
                    <span className="text-slate-400">{c.n} élèves · {exs.filter((e) => e.cible.includes(c.c) && e.statut === 'publie').length} exercice(s) publié(s) {roster === c.c ? '▴' : '▾'}</span>
                  </button>
                  {roster === c.c && (
                    <table className="fade-in w-full border-t border-line text-[10.5px]">
                      <thead><tr className="text-left text-slate-500"><th className="px-3 py-1 font-medium">Matricule</th><th className="py-1 font-medium">Élève</th><th className="py-1 font-medium">Série</th></tr></thead>
                      <tbody>{Array.from({ length: c.n }, (_, i) => (
                        <tr key={i} className="border-t border-line/60 text-slate-300"><td className="px-3 py-1 font-num">SIM-{c.c.slice(-1)}{i + 1}</td><td>Élève démo {i + 1}</td><td>S1</td></tr>
                      ))}</tbody>
                    </table>
                  )}
                </div>
              ))}
              <p className="text-[10px] text-slate-500">Seules les classes affectées par l’administration sont lisibles.</p>
            </>
          )}

          {view === 'pr-edt' && (
            <>
              <STitle right={<Chip tone="slate">Lecture seule</Chip>}>Emploi du temps</STitle>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {JOURS.map((j, i) => (
                  <div key={j} className={`rounded-xl border p-2 ${i === 0 ? 'border-copper/70 bg-copper/10' : 'border-line bg-surface'}`}>
                    <div className={`text-[10.5px] font-semibold ${i === 0 ? 'text-sand' : 'text-paper'}`}>{j}{i === 0 && ' · aujourd’hui'}</div>
                    {EDT.filter((e) => e[0] === j).map((e) => <div key={e[1]} className="mt-1 rounded bg-royal/20 px-1.5 py-0.5 text-[10px] text-sky-200">{e[1]}<br />{e[2]}</div>)}
                    {!EDT.some((e) => e[0] === j) && <div className="mt-1 text-[10px] text-slate-500">—</div>}
                  </div>
                ))}
              </div>
            </>
          )}

          {view === 'ex-classe' && (<><STitle>Exercices de classe</STitle>{list('classe')}</>)}
          {view === 'ex-gtd' && (<><STitle>Exercices GTD</STitle><p className="mb-2 text-[10px] text-slate-400">La date de séance et la date de publication sont distinctes.</p>{list('gtd')}</>)}

          {view === 'ex-form' && (
            <>
              <STitle right={<SBtn small tone="ghost" onClick={() => setView(formType === 'gtd' ? 'ex-gtd' : 'ex-classe')}>← Retour</SBtn>}>{formType === 'gtd' ? 'Préparer une séance GTD' : 'Nouvel exercice de classe'}</STitle>
              <div className="space-y-2 rounded-xl border border-line bg-surface p-3">
                <div className="flex gap-2"><SField label="Titre *" value={formType === 'gtd' ? 'Nouvelle séance GTD' : 'Nouvel exercice'} /><SField label="Matière *" value="Mathématiques" select /></div>
                <div className="flex gap-2"><SField label="Chapitre" value="Chapitre démo" /><SField label="Infos" value="Facultatif" /></div>
                <SField label="Consignes *" value="Consignes de démonstration…" area />
                {formType === 'classe' ? (
                  <div>
                    <div className="mb-1 text-[9.5px] font-medium text-slate-400">Classes destinataires * (classes affectées uniquement)</div>
                    <div className="flex gap-1">{CLASSES.map((c) => (
                      <SBtn key={c.c} small tone="ghost" active={dests.has(c.c)} onClick={() => setDests((s) => { const n = new Set(s); if (n.has(c.c)) n.delete(c.c); else n.add(c.c); return n })}>{dests.has(c.c) ? '☑' : '☐'} {c.c}</SBtn>
                    ))}</div>
                  </div>
                ) : (
                  <div className="flex gap-2"><SField label="Niveau *" value="Niveau démo" select /><SField label="Série" value="S1" select /><SField label="Séance (date et heure) *" value="mercredi 15:00" /></div>
                )}
                <div className="rounded-lg border border-dashed border-line px-3 py-2 text-center text-[10px] text-slate-400">📎 Documents joints (PDF, Word, images — 15 Mo, 8 au plus)</div>
                <div>
                  <div className="mb-1 text-[9.5px] font-medium text-slate-400">Publication</div>
                  <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="Publication">
                    {([['immediate', 'Publier immédiatement'], ['programmee', 'Programmer la publication le'], ['brouillon', 'Brouillon']] as const).map(([k, l]) => (
                      <button type="button" role="radio" aria-checked={pub === k} key={k} onClick={() => setPub(k)}
                        className={`rounded-md border px-2.5 py-1 text-[10.5px] transition ${pub === k ? 'border-copper bg-copper/15 text-sand' : 'border-line text-slate-400 hover:border-sky/60'}`}>{pub === k ? '◉' : '○'} {l}</button>
                    ))}
                    {pub === 'programmee' && <span className="fade-in rounded-md border border-line bg-navy-950/70 px-2 py-1 text-[10px] text-slate-400">📅 JJ/MM/AAAA HH:MM</span>}
                  </div>
                </div>
                <div className="flex justify-end"><SBtn onClick={save}>✓ Enregistrer</SBtn></div>
              </div>
            </>
          )}

          {view === 'ex-banque' && (
            <>
              <STitle>Ma banque</STitle>
              <div className="rounded-xl border border-line bg-surface p-2.5">
                <div className="text-[11px] font-semibold text-sand">Mathématiques</div>
                {Array.from(new Set(exs.map((e) => e.chapitre))).sort().map((ch) => (
                  <div key={ch} className="mt-1.5">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">{ch}</div>
                    {exs.filter((e) => e.chapitre === ch).map((e) => (
                      <div key={e.id} className="mt-1 flex items-center gap-2 rounded-lg bg-navy-950/50 px-2 py-1 text-[10.5px]">
                        <Chip tone={e.type === 'gtd' ? 'copper' : 'sky'}>{e.type === 'gtd' ? 'GTD' : 'Classe'}</Chip>
                        <span className="min-w-0 flex-1 truncate">{e.titre}</span>
                        <SBtn small tone="ghost" onClick={() => openForm(e.type)}>↻ Réutiliser / republier pour d’autres destinataires</SBtn>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}

          {view === 'ex-cal' && (
            <>
              <div className="mb-2 flex gap-1"><SBtn small tone="ghost" active={calTab === 'cal'} onClick={() => setCalTab('cal')}>Calendrier</SBtn><SBtn small tone="ghost" active={calTab === 'hist'} onClick={() => setCalTab('hist')}>Historique</SBtn></div>
              {calTab === 'cal' ? (
                <div className="rounded-xl border border-line bg-surface p-2.5">
                  <div className="mb-2 flex items-center justify-between">
                    <SBtn small tone="ghost" label="Mois précédent" onClick={() => setMonth((m) => (m + 11) % 12)}>‹</SBtn>
                    <strong className="text-[11.5px] text-paper">{MOIS[month]} (démo)</strong>
                    <SBtn small tone="ghost" label="Mois suivant" onClick={() => setMonth((m) => (m + 1) % 12)}>›</SBtn>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-[9.5px]">
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <span key={i} className="text-slate-500">{d}</span>)}
                    {Array.from({ length: 30 }, (_, i) => {
                      const ev = (i + month) % 7 === 2 || (i + month) % 7 === 5
                      return <span key={i} className={`rounded py-1 ${ev ? 'bg-copper/25 font-semibold text-sand' : 'bg-navy-950/40 text-slate-400'}`}>{i + 1}</span>
                    })}
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500"><span className="mr-1 inline-block h-2 w-2 rounded bg-copper/60" />Séance GTD préparée</div>
                </div>
              ) : (
                <div className="divide-y divide-line rounded-xl border border-line bg-surface text-[10.5px]">
                  {exs.map((e) => <div key={e.id} className="flex items-center gap-2 px-3 py-1.5"><Chip tone={ST[e.statut].tone}>{ST[e.statut].lbl}</Chip><span className="min-w-0 flex-1 truncate">{e.titre}</span><span className="text-slate-500">{e.date}</span></div>)}
                </div>
              )}
            </>
          )}

          {view === 'securite' && (
            <>
              <STitle>Mon compte</STitle>
              <div className="mb-2 rounded-xl border border-line bg-surface p-3">
                <div className="text-[11px] font-semibold text-paper">🪪 Mon adresse de connexion</div>
                <code className="mt-1 block rounded bg-navy-950/70 px-2 py-1 text-[11px] text-sky-200">professeur.demo@exemple.com</code>
                <div className="mt-1 text-[10px] text-slate-400">Professeur · espace Professeurs</div>
              </div>
              <div className="space-y-1.5 rounded-xl border border-line bg-surface p-3">
                <SField label="Code ou mot de passe actuel" value="••••••••" /><SField label="Nouveau mot de passe" value="••••••••" /><SField label="Confirmer le nouveau mot de passe" value="••••••••" />
                <div className="text-[10px] text-slate-500">Un mot de passe de 8 caractères au moins.</div>
                <SBtn onClick={() => show()}>✓ Enregistrer</SBtn>
              </div>
            </>
          )}
        </div>
      </div>
      {node}
    </div>
  )
}
