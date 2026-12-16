import { useState } from 'react'
import { Img, Medallion } from '../components/ui'
import {
  ACTION_FR, CREATABLE, CRITERIA, INITIATIVE_STATUS, MATRIX, MODULES, PUBLIC_SECTIONS, REPORT_STATUS, ROLES, SCOPE_FR,
  can, modulesFor, type Action, type AscaRole, type AscaView, type Ctx, type ModuleId, type PublicSection,
} from './ascaData'
import { Chip, ExploreHint, SBtn, SIM_H, STitle, useSimToast, useSynced } from './kit'

/**
 * Reconstitution interactive de l'ASCA (assets/js/asca/*). Menus et droits calculés avec la matrice du site.
 * Toutes les classes, notes et contenus sont FICTIFS ; état en mémoire uniquement, aucun appel à Firebase.
 */

const OBJECTIFS = ['Promouvoir le civisme.', 'Améliorer la propreté de l’établissement.', 'Développer la discipline.', 'Encourager la responsabilité collective.',
  'Valoriser les initiatives des élèves.', 'Améliorer le cadre scolaire.', 'Développer l’engagement citoyen.', 'Encourager l’excellence comportementale.']
const CLASSES = ['Classe démo A', 'Classe démo B', 'Classe démo C']
type Scores = Record<string, number | null>
type Eval = { scores: Scores; status: 'brouillon' | 'soumise' | 'validee' | null }
type ReportSt = keyof typeof REPORT_STATUS
const emptyScores = (): Scores => Object.fromEntries(CRITERIA.map((c) => [c.key, null]))
const avg = (s: Scores) => {
  const vals = CRITERIA.filter((c) => s[c.key] !== null)
  if (!vals.length) return null
  const w = vals.reduce((a, c) => a + c.coef, 0)
  return vals.reduce((a, c) => a + (s[c.key] as number) * c.coef, 0) / w
}
const complete = (s: Scores) => CRITERIA.every((c) => s[c.key] !== null)
const fmt = (n: number | null) => (n === null ? '—' : n.toFixed(2).replace('.', ','))

export function SimAsca({ view: forced }: { view: AscaView }) {
  const [view, setView] = useSynced<AscaView>(forced)
  const [amb, setAmb] = useState(true)
  const [evals, setEvals] = useState<Record<string, Eval>>({
    'Classe démo A': { scores: { c1: 16, c2: 15, c3: 17, c4: 14, c5: 16 }, status: 'validee' },
    'Classe démo B': { scores: { c1: 14, c2: 13, c3: 15, c4: null, c5: 12 }, status: 'brouillon' },
    'Classe démo C': { scores: emptyScores(), status: null },
  })
  const [evalCls, setEvalCls] = useState('Classe démo B')
  const [report, setReport] = useState<ReportSt>('brouillon')
  const [inis, setInis] = useState([{ t: 'Initiative démo — jardin scolaire', s: 2 }, { t: 'Initiative démo — tri des déchets', s: 4 }, { t: 'Initiative démo — affiches civiques', s: 0 }])
  const [media, setMedia] = useState([{ n: 'dons', v: true, p: true }, { n: 'campage', v: true, p: false }, { n: 'visite-ministere', v: false, p: false }])
  const [ambCls, setAmbCls] = useState({ college: 'Classe démo C', lycee: 'Classe démo A' })
  const [just, setJust] = useState(false)
  const [audit, setAudit] = useState<string[]>(['evaluation.validate · Classe démo A', 'ambassador.set · Lycée · Classe démo A', 'report.submit · Classe démo A'])
  const { show, node } = useSimToast()

  const log = (a: string) => setAudit((l) => [a, ...l])

  /* ───────── Barre haute commune ───────── */
  const top = (
    <div className="flex items-center gap-3 border-b border-line bg-navy-800/90 px-4 py-2">
      <Medallion size={24} glow={false} />
      <div className="leading-tight"><div className="text-xs font-semibold text-paper">ASCA</div><div className="text-[9px] text-slate-400">Espace → ASCA</div></div>
      <div className="ml-3 hidden gap-1 sm:flex">
        <SBtn small tone="ghost" active={view.mode === 'home'} onClick={() => setView({ mode: 'home' })}>Accueil</SBtn>
        <SBtn small tone="ghost" active={view.mode === 'public'} onClick={() => setView({ mode: 'public', section: 'presentation' })}>ASCA public</SBtn>
        <SBtn small tone="ghost" active={view.mode === 'login' || view.mode === 'prive'} onClick={() => setView({ mode: 'login' })}>ASCA privé</SBtn>
      </div>
      <div className="ml-auto"><ExploreHint /></div>
    </div>
  )

  /* ───────── Accueil ───────── */
  if (view.mode === 'home') {
    return (
      <div className="relative bg-navy-900 text-[13px] text-slate-200">{top}
        <div className={`fade-in ${SIM_H} sim-scroll overflow-y-auto p-5`}>
          <div className="text-center">
            <div className="font-display text-xl font-bold">ASCA</div>
            <div className="text-[11px] text-slate-400">Classe Ambassadrice de la Semaine à la Citoyenneté Active</div>
            <div className="mt-1 text-[11.5px] italic text-sand">« La citoyenneté s’organise, l’excellence se construit. »</div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => setView({ mode: 'public', section: 'presentation' })} className="rounded-2xl border border-line bg-surface p-5 text-left transition hover:border-sky/60">
              <div className="text-2xl">🌍</div><div className="mt-1 font-display text-lg font-bold">ASCA public</div>
              <div className="text-[11px] text-slate-400">Sans connexion : présentation, classe ambassadrice, actualités, activités, initiatives, galerie, historique, classements.</div>
              <div className="mt-2 text-[11px] text-sky-300">Entrer →</div>
            </button>
            <button type="button" onClick={() => setView({ mode: 'login' })} className="rounded-2xl border border-copper/50 bg-copper/5 p-5 text-left transition hover:border-copper">
              <div className="text-2xl">🔒</div><div className="mt-1 font-display text-lg font-bold">ASCA privé</div>
              <div className="text-[11px] text-slate-400">Réservé aux comptes créés par le Super Admin : évaluations, rapports, initiatives, communication, galerie, audit.</div>
              <div className="mt-2 text-[11px] text-sand">Se connecter →</div>
            </button>
          </div>
        </div>{node}
      </div>
    )
  }

  /* ───────── ASCA public ───────── */
  if (view.mode === 'public') {
    const sec = view.section
    const go = (s: PublicSection) => setView({ mode: 'public', section: s })
    return (
      <div className="relative bg-navy-900 text-[13px] text-slate-200">{top}
        <nav aria-label="Sections de l’ASCA public" className="sim-scroll flex gap-1 overflow-x-auto border-b border-line bg-navy-800/50 px-3 py-1.5 text-[11px]">
          {PUBLIC_SECTIONS.map((s) => (
            <button type="button" key={s.id} onClick={() => go(s.id)} aria-current={s.id === sec ? 'page' : undefined}
              className={`shrink-0 rounded-lg px-2.5 py-1.5 transition-colors ${s.id === sec ? 'bg-copper text-white' : 'text-slate-400 hover:bg-white/5 hover:text-sky-200'}`}>{s.label}</button>
          ))}
        </nav>
        <div key={sec} className={`fade-in ${SIM_H} sim-scroll overflow-y-auto p-4`}>
          {sec === 'presentation' && (
            <>
              <div className="font-display text-lg font-bold">Présentation</div>
              <p className="mt-1 text-[12px] italic text-sand">« La citoyenneté s’organise, l’excellence se construit. »</p>
              <p className="mt-2 text-[11.5px] text-slate-300"><strong>ASCA</strong> — Classe Ambassadrice de la Semaine à la Citoyenneté Active — concerne les élèves du collège et du lycée. Chaque semaine, une classe est désignée classe ambassadrice ; toutes les classes participent aux évaluations communes.</p>
              <STitle>Nos objectifs</STitle>
              <ul className="grid gap-1 sm:grid-cols-2">{OBJECTIFS.map((o) => <li key={o} className="text-[11px] text-slate-300"><span className="text-emerald-400">✓</span> {o}</li>)}</ul>
            </>
          )}
          {sec === 'classe-ambassadrice' && (
            <>
              <STitle>Classe ambassadrice actuelle</STitle>
              <div className="grid gap-2 sm:grid-cols-2">
                {(['college', 'lycee'] as const).map((c) => (
                  <div key={c} className="rounded-2xl border border-copper/50 bg-copper/10 p-4 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-sand">{c === 'lycee' ? 'Lycée' : 'Collège'}</div>
                    <div className="mt-1 font-display text-lg font-bold">🏅 {ambCls[c]}</div><div className="text-[10px] text-slate-400">Semaine démo</div>
                  </div>
                ))}
              </div>
            </>
          )}
          {sec === 'actualites' && (<><STitle>Actualités</STitle>{['Actualité démo — lancement de la semaine', 'Actualité démo — cérémonie de passation'].map((t) => <div key={t} className="mb-2 rounded-xl border border-line bg-surface p-3"><div className="text-[11.5px] font-semibold text-paper">{t}</div><div className="text-[10.5px] text-slate-400">Texte de démonstration.</div></div>)}</>)}
          {sec === 'activites' && (<><STitle>Activités</STitle>{['Entretien des espaces communs', 'Vérification des salles', 'Accueil lors des cérémonies'].map((t) => <div key={t} className="mb-1.5 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[11px]">🧹 {t}<span className="ml-auto"><Chip tone="slate">exemple</Chip></span></div>)}</>)}
          {sec === 'initiatives' && (<><STitle>Initiatives citoyennes</STitle>{inis.map((i) => <div key={i.t} className="mb-1.5 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[11px]">💡 {i.t}<span className="ml-auto"><Chip tone={i.s === 5 ? 'green' : 'violet'}>{INITIATIVE_STATUS[i.s]}</Chip></span></div>)}</>)}
          {sec === 'galerie' && (
            <>
              <STitle>Galerie</STitle>
              <div className="grid grid-cols-3 gap-2">{media.filter((m) => m.v && m.p).map((m) => <Img key={m.n} name={m.n} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" sizes="200px" />)}</div>
              <p className="mt-2 text-[10px] text-slate-500">Seuls les médias au consentement vérifié, validés puis publiés, apparaissent ici.</p>
            </>
          )}
          {sec === 'historique' && (<><STitle>Historique</STitle>{['Semaine démo 3', 'Semaine démo 2', 'Semaine démo 1'].map((w, i) => <div key={w} className="mb-1 flex justify-between rounded-lg border border-line bg-surface px-3 py-1.5 text-[11px]"><span>{w}</span><span className="text-sand">🏅 {CLASSES[i]}</span></div>)}</>)}
          {sec === 'classements' && (<><STitle>Classements</STitle>{ranking().map((r, i) => <div key={r.c} className="mb-1 flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-1.5 text-[11px]"><span className="font-num text-sand">{i + 1}</span><span className="flex-1">{r.c}</span><span className="font-num">{fmt(r.m)}</span></div>)}<p className="mt-2 text-[10px] text-slate-500">Agrégé par classe, à partir des évaluations validées.</p></>)}
        </div>{node}
      </div>
    )
  }

  /* ───────── Connexion ASCA privé ───────── */
  if (view.mode === 'login') {
    return (
      <div className="relative bg-navy-900 text-[13px] text-slate-200">{top}
        <div className={`fade-in ${SIM_H} sim-scroll grid place-items-center overflow-y-auto p-4`}>
          <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-5 text-center">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-copper/20">🔒</div>
            <div className="mt-1 font-display text-lg font-bold">ASCA Privé</div>
            <div className="text-[10.5px] text-slate-400">Espace réservé aux utilisateurs autorisés du programme. Aucune inscription libre.</div>
            <div className="mt-3 space-y-2 text-left">
              <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-2 text-slate-500">adresse@exemple.com</div>
              <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-2 tracking-widest text-slate-500">••••••••</div>
            </div>
            <div className="mt-3 text-[10px] uppercase tracking-wider text-slate-500">Démo : se connecter en tant que</div>
            <div className="mt-1.5 grid gap-1.5">
              {CREATABLE.map((r) => (
                <button type="button" key={r.id} onClick={() => setView({ mode: 'prive', role: r.id, module: 'dashboard' })} className="flex items-center justify-between rounded-lg bg-royal/80 px-3 py-1.5 text-left text-[11px] text-white transition hover:bg-sky">
                  <span>{r.title}</span><span className="text-[9.5px] text-sky-100/80">{r.detail}</span>
                </button>
              ))}
            </div>
            <div className="mt-2 text-[10px] text-slate-500">Mot de passe oublié ? Un e-mail de réinitialisation est envoyé. Session partagée avec les autres espaces du site.</div>
          </div>
        </div>{node}
      </div>
    )
  }

  /* ───────── ASCA privé ───────── */
  const role = view.role
  const ctx: Ctx = { isAmbassadrice: role === 'admin_classe' && amb }
  const mods = modulesFor(role, ctx)
  const mod = mods.find((m) => m.id === view.module) ?? mods[0]
  const c = (m: ModuleId, a: Action) => can(role, m, a, ctx)
  const goMod = (m: ModuleId) => setView({ mode: 'prive', role, module: m })
  const setRole = (r: AscaRole) => setView({ mode: 'prive', role: r, module: can(r, mod.id, 'read', { isAmbassadrice: r === 'admin_classe' && amb }) ? mod.id : 'dashboard' })

  function ranking() {
    return CLASSES.map((cl) => ({ c: cl, m: evals[cl].status === 'validee' ? avg(evals[cl].scores) : null }))
      .filter((r) => r.m !== null).sort((a, b) => (b.m as number) - (a.m as number))
  }

  const rights = (
    <div className="mb-3 flex flex-wrap items-center gap-1 rounded-lg border border-line bg-navy-950/40 px-2 py-1.5">
      <span className="mr-1 text-[9.5px] uppercase tracking-wider text-slate-500">Vos droits</span>
      {(MATRIX[role][mod.id]?.actions ?? []).map((a) => {
        const ok = can(role, mod.id, a, ctx)
        return <Chip key={a} tone={ok ? 'green' : 'slate'}>{ok ? '' : '⊘ '}{ACTION_FR[a]}{!ok && ' (si ambassadrice)'}</Chip>
      })}
    </div>
  )

  const body = () => {
    switch (mod.id) {
      case 'dashboard':
        return (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-copper/50 bg-copper/10 p-2.5"><div className="text-[10px] text-sand">🏅 Classe ambassadrice</div><div className="text-[12px] font-semibold">{ambCls.college} · {ambCls.lycee}</div><div className="text-[9.5px] text-slate-400">Collège · Lycée — semaine démo</div></div>
              {c('classes', 'read') && <div className="rounded-xl border border-line bg-surface p-2.5"><div className="text-[10px] text-slate-400">🏫 Classes enregistrées</div><div className="font-num text-lg">{CLASSES.length}</div></div>}
              {role === 'admin_asca' && <button type="button" onClick={() => goMod('evaluations')} className="rounded-xl border border-line bg-surface p-2.5 text-left hover:border-sky/60"><div className="text-[10px] text-slate-400">✓ Évaluations à valider</div><div className="font-num text-lg">{CLASSES.filter((x) => evals[x].status === 'soumise').length}</div></button>}
              <div className="rounded-xl border border-line bg-surface p-2.5"><div className="text-[10px] text-slate-400">▤ Modules accessibles</div><div className="font-num text-lg">{mods.length}</div></div>
            </div>
            <div className="mt-3 rounded-xl border border-line bg-surface p-3 text-[11px]">
              <div className="mb-1 font-semibold text-paper">Votre accès</div>
              <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-slate-300">
                <span className="text-slate-500">Rôle</span><span>{ROLES[role].label}</span>
                <span className="text-slate-500">Périmètre</span><span>{SCOPE_FR[ROLES[role].scope]}</span>
                {role === 'surveillant' && <><span className="text-slate-500">Cycle</span><span>Lycée (démo)</span></>}
                {role === 'admin_classe' && <><span className="text-slate-500">Classe</span><span>Classe démo A {amb && <Chip tone="copper">ambassadrice</Chip>}</span></>}
              </div>
            </div>
          </>
        )
      case 'evaluations': {
        const e = evals[evalCls], locked = e.status === 'validee', editable = c('evaluations', 'update') && !locked
        const setScore = (k: string, v: number) => setEvals((all) => ({ ...all, [evalCls]: { ...all[evalCls], scores: { ...all[evalCls].scores, [k]: v } } }))
        const setSt = (status: Eval['status']) => setEvals((all) => ({ ...all, [evalCls]: { ...all[evalCls], status } }))
        return (
          <>
            <div className="mb-2 rounded-lg border border-sky/30 bg-royal/10 px-3 py-1.5 text-[10.5px] text-sky-100">Cinq critères communs notés sur 20. Une journée doit être complète pour être validée. Une évaluation validée est verrouillée.{!c('evaluations', 'update') && ' Vous consultez en lecture seule.'}</div>
            <div className="mb-2 flex flex-wrap gap-1">{CLASSES.map((cl) => (
              <SBtn key={cl} small tone="ghost" active={cl === evalCls} onClick={() => setEvalCls(cl)}>{cl} {evals[cl].status === 'validee' ? '🔒' : evals[cl].status === 'soumise' ? '⏳' : ''}</SBtn>
            ))}</div>
            <div className="rounded-xl border border-line bg-surface p-3">
              {CRITERIA.map((cr) => (
                <label key={cr.key} className="mb-1.5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 text-[10.5px] sm:grid-cols-[minmax(0,1fr)_8rem_2.5rem]">
                  <span className="truncate text-slate-300">{cr.label}</span>
                  <input type="range" min={0} max={20} step={0.5} disabled={!editable} value={e.scores[cr.key] ?? 10} onChange={(ev) => setScore(cr.key, Number(ev.target.value))}
                    className="col-span-2 accent-[#c9841a] disabled:opacity-40 sm:col-span-1" aria-label={cr.label} />
                  <span className="row-start-1 text-right font-num text-paper sm:col-start-3">{e.scores[cr.key] ?? '—'}</span>
                </label>
              ))}
              <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-line pt-2">
                <span className="text-[11px]">Moyenne du jour : <strong className="font-num text-sand">{fmt(avg(e.scores))}</strong> / 20</span>
                <Chip tone={locked ? 'green' : e.status === 'soumise' ? 'copper' : 'slate'}>{locked ? 'Validée · verrouillée' : e.status === 'soumise' ? 'Soumise' : e.status === 'brouillon' ? 'Brouillon' : 'Non saisie'}</Chip>
                <span className="ml-auto flex gap-1">
                  {editable && <SBtn small tone="ghost" onClick={() => { setSt('brouillon'); show('Brouillon enregistré (simulation).') }}>Enregistrer le brouillon</SBtn>}
                  {editable && <SBtn small onClick={() => { setSt('soumise'); show('Évaluation soumise (simulation).') }}>Soumettre</SBtn>}
                  {c('evaluations', 'validate') && !locked && <SBtn small tone="green" onClick={() => {
                    if (!complete(e.scores)) return show('Une journée doit être complète (cinq notes) pour être validée.')
                    setSt('validee'); log(`evaluation.validate · ${evalCls}`); show('Validée et verrouillée (simulation).')
                  }}>✓ Valider</SBtn>}
                  {locked && c('evaluations', 'admin') && <SBtn small tone="ghost" onClick={() => show('Une justification est obligatoire pour corriger une évaluation validée.')}>Corriger…</SBtn>}
                </span>
              </div>
            </div>
          </>
        )
      }
      case 'rankings':
        return (
          <>
            <div className="mb-2 text-[10.5px] text-slate-400">Calcul à partir des évaluations <strong>validées</strong> uniquement.</div>
            {ranking().map((r, i) => (
              <div key={r.c} className="mb-1 flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2 text-[11px]">
                <span className="font-num text-lg text-sand">{i + 1}</span><span className="flex-1">{r.c}</span>
                <span className="h-1.5 w-24 overflow-hidden rounded bg-navy-950"><span className="block h-full bg-copper" style={{ width: `${((r.m as number) / 20) * 100}%` }} /></span>
                <span className="w-10 text-right font-num">{fmt(r.m)}</span>
              </div>
            ))}
            {CLASSES.filter((x) => evals[x].status !== 'validee').map((x) => <div key={x} className="mb-1 rounded-lg border border-dashed border-line px-3 py-1.5 text-[10.5px] text-slate-500">{x} : pas encore classée (aucune évaluation validée)</div>)}
            {c('rankings', 'validate') && <div className="mt-2"><SBtn small onClick={() => show('Classement publié dans la simulation.')}>Publier le classement</SBtn></div>}
          </>
        )
      case 'ambassador':
        return (
          <>
            {(['college', 'lycee'] as const).map((cy) => (
              <div key={cy} className="mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-[11px]">
                <span className="w-14 text-slate-400">{cy === 'lycee' ? 'Lycée' : 'Collège'}</span><strong className="text-sand">🏅 {ambCls[cy]}</strong>
                {c('ambassador', 'update') && <span className="ml-auto flex gap-1">{CLASSES.filter((x) => x !== ambCls[cy]).map((x) => (
                  <SBtn key={x} small tone="ghost" onClick={() => {
                    if (!just) return show('Un changement de classe ambassadrice exige une justification.')
                    setAmbCls((a) => ({ ...a, [cy]: x })); log(`ambassador.change · ${cy === 'lycee' ? 'Lycée' : 'Collège'} · ${x}`); setJust(false); show('Désignation modifiée (simulation).')
                  }}>→ {x}</SBtn>
                ))}</span>}
              </div>
            ))}
            {c('ambassador', 'update') && (
              <label className="flex items-center gap-2 text-[10.5px] text-slate-300"><input type="checkbox" checked={just} onChange={(e) => setJust(e.target.checked)} className="accent-[#c9841a]" /> Justification saisie (obligatoire pour changer)</label>
            )}
            <p className="mt-2 text-[10px] text-slate-500">Une classe par cycle et par semaine, sans désignation contradictoire.</p>
          </>
        )
      case 'reports':
        return (
          <>
            {role === 'admin_classe' && (
              <label className="mb-2 flex items-center gap-2 rounded-lg border border-copper/40 bg-copper/10 px-3 py-1.5 text-[10.5px] text-sand">
                <input type="checkbox" checked={amb} onChange={(e) => setAmb(e.target.checked)} className="accent-[#c9841a]" /> Démo : ma classe est la classe ambassadrice cette semaine
              </label>
            )}
            <div className="rounded-xl border border-line bg-surface p-3">
              <div className="flex items-center gap-2"><strong className="text-[11.5px] text-paper">Rapport hebdomadaire — Classe démo A</strong><span className="ml-auto"><Chip tone={report === 'valide' ? 'green' : report === 'a_corriger' ? 'red' : report === 'soumis' ? 'copper' : 'slate'}>{REPORT_STATUS[report]}</Chip></span></div>
              <div className="mt-1 text-[10.5px] text-slate-400">Semaine démo · activités réalisées, difficultés, propositions (texte de démonstration).</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {c('reports', 'update') && role === 'admin_classe' && (report === 'brouillon' || report === 'a_corriger') && <SBtn small onClick={() => { setReport('soumis'); log('report.submit · Classe démo A') }}>Soumettre</SBtn>}
                {c('reports', 'validate') && report === 'soumis' && <><SBtn small tone="green" onClick={() => { setReport('valide'); log('report.validate · Classe démo A') }}>✓ Valider</SBtn><SBtn small tone="red" onClick={() => { setReport('a_corriger'); log('report.correction · Classe démo A') }}>Demander une correction</SBtn></>}
                {c('reports', 'archive') && report === 'valide' && <SBtn small tone="ghost" onClick={() => { setReport('archive'); log('report.archive · Classe démo A') }}>🗄 Archiver</SBtn>}
                {role === 'admin_classe' && !c('reports', 'update') && <span className="text-[10.5px] text-slate-500">Lecture seule : votre classe n’est pas l’ambassadrice.</span>}
                <SBtn small tone="ghost" onClick={() => setReport('brouillon')}>↺ Réinitialiser la démo</SBtn>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-1 text-[9.5px] text-slate-500">Cycle : {Object.values(REPORT_STATUS).map((s) => <Chip key={s} tone="slate">{s}</Chip>)}</div>
          </>
        )
      case 'initiatives':
        return (
          <>
            {inis.map((ini, i) => (
              <div key={ini.t} className="mb-1.5 flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[11px]">
                💡 <span className="flex-1">{ini.t}</span><Chip tone={ini.s >= 6 ? 'red' : ini.s === 5 ? 'green' : 'violet'}>{INITIATIVE_STATUS[ini.s]}</Chip>
                {c('initiatives', 'update') && role !== 'admin_classe' && ini.s < 5 && <SBtn small tone="ghost" onClick={() => setInis((l) => l.map((x, j) => (j === i ? { ...x, s: x.s + 1 } : x)))}>→ {INITIATIVE_STATUS[ini.s + 1]}</SBtn>}
              </div>
            ))}
            {c('initiatives', 'create') && <SBtn small onClick={() => setInis((l) => [...l, { t: `Nouvelle initiative démo ${l.length + 1}`, s: 0 }])}>＋ Proposer une initiative</SBtn>}
            <div className="mt-2 flex flex-wrap gap-1">{INITIATIVE_STATUS.map((s) => <Chip key={s} tone="slate">{s}</Chip>)}</div>
          </>
        )
      case 'gallery':
        return (
          <div className="grid grid-cols-3 gap-2">
            {media.map((m, i) => (
              <div key={m.n} className="overflow-hidden rounded-lg border border-line bg-surface">
                <Img name={m.n} alt="" className="aspect-[4/3] w-full object-cover" sizes="200px" />
                <div className="space-y-1 p-1.5 text-[9.5px]">
                  <div className="flex gap-1"><Chip tone={m.v ? 'green' : 'slate'}>{m.v ? 'Validé' : 'À valider'}</Chip><Chip tone={m.p ? 'sky' : 'slate'}>{m.p ? 'Publié' : 'Non publié'}</Chip></div>
                  {c('gallery', 'validate') && !m.v && <SBtn small tone="green" onClick={() => setMedia((l) => l.map((x, j) => (j === i ? { ...x, v: true } : x)))}>Valider</SBtn>}
                  {c('gallery', 'publish') && !m.p && <SBtn small onClick={() => (m.v ? setMedia((l) => l.map((x, j) => (j === i ? { ...x, p: true } : x))) : show('Le média doit d’abord être validé par l’Administrateur ASCA.'))}>Publier</SBtn>}
                </div>
              </div>
            ))}
          </div>
        )
      case 'audit':
        return (
          <>
            <div className="mb-2"><Chip tone="slate">Lecture seule — y compris pour l’administrateur</Chip></div>
            <div className="divide-y divide-line rounded-xl border border-line bg-surface text-[10.5px]">
              {audit.map((a, i) => <div key={i} className="flex gap-3 px-3 py-1.5"><span className="font-num text-slate-500">JJ/MM HH:MM</span><span className="text-slate-300">{a}</span></div>)}
            </div>
          </>
        )
      case 'settings':
        return (
          <>
            <STitle right={<Chip tone="slate">Version des critères : 1</Chip>}>Critères d’évaluation</STitle>
            <div className="divide-y divide-line rounded-xl border border-line bg-surface text-[10.5px]">
              {CRITERIA.map((cr) => <div key={cr.key} className="flex px-3 py-1.5"><span className="w-8 font-num text-slate-500">{cr.key}</span><span className="flex-1">{cr.label}</span><span className="font-num">coef. {cr.coef}</span></div>)}
            </div>
            <div className="mt-2 text-[10.5px] text-slate-400">Formule de la note finale : moyenne pondérée.</div>
            <STitle>Matrice des permissions (extrait)</STitle>
            <div className="overflow-x-auto rounded-xl border border-line"><table className="w-full text-[9.5px]">
              <thead><tr className="bg-navy-950/60 text-left text-slate-400"><th className="px-2 py-1">Module</th>{CREATABLE.map((r) => <th key={r.id} className="px-2 py-1">{ROLES[r.id].label}</th>)}</tr></thead>
              <tbody>{(['evaluations', 'reports', 'gallery', 'audit'] as ModuleId[]).map((m) => (
                <tr key={m} className="border-t border-line/60"><td className="px-2 py-1 text-paper">{MODULES.find((x) => x.id === m)?.label}</td>
                  {CREATABLE.map((r) => <td key={r.id} className="px-2 py-1 text-slate-400">{(MATRIX[r.id][m]?.actions ?? []).map((a) => ACTION_FR[a]).join(', ') || '—'}</td>)}</tr>
              ))}</tbody>
            </table></div>
          </>
        )
      default:
        return (
          <div className="rounded-xl border border-dashed border-line p-4 text-[11px] text-slate-400">
            Module réel du site, présenté ici sans données. Les contenus (classes, comptes, messages, statistiques…) n’apparaissent jamais dans la présentation.
          </div>
        )
    }
  }

  return (
    <div className="relative bg-navy-900 text-[13px] text-slate-200">{top}
      <div className="flex flex-wrap items-center gap-1 border-b border-line bg-navy-950/50 px-3 py-1.5">
        <span className="mr-1 text-[9.5px] uppercase tracking-wider text-slate-500">Rôle (démo)</span>
        {CREATABLE.map((r) => <SBtn key={r.id} small tone="ghost" active={role === r.id} onClick={() => setRole(r.id)}>{r.title}</SBtn>)}
      </div>
      <div className={`grid h-[min(50vh,420px)] grid-cols-[auto_minmax(0,1fr)]`}>
        <nav aria-label="Navigation ASCA Privé" className="sim-scroll w-12 overflow-y-auto border-r border-line bg-navy-950/60 py-2 sm:w-44">
          {mods.map((m) => (
            <button type="button" key={m.id} onClick={() => goMod(m.id)} aria-current={m.id === mod.id ? 'page' : undefined} title={m.label}
              className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-[11px] transition-colors ${m.id === mod.id ? 'border-l-2 border-copper bg-copper/15 text-sand' : 'border-l-2 border-transparent text-slate-400 hover:bg-white/5 hover:text-sky-200'}`}>
              <span className="w-4 text-center">{m.ico}</span><span className="hidden truncate sm:inline">{m.label}</span>
            </button>
          ))}
          <button type="button" onClick={() => setView({ mode: 'login' })} className="mt-2 w-full px-3 py-1.5 text-left text-[10.5px] text-slate-500 hover:text-red-300">⏻<span className="hidden sm:inline"> Se déconnecter</span></button>
        </nav>
        <div key={role + mod.id} className="fade-in sim-scroll overflow-y-auto p-3.5 pb-10">
          <div className="font-display text-[15px] font-bold">{mod.label}</div>
          <div className="mb-2 text-[10.5px] text-slate-400">{mod.desc}</div>
          {rights}
          {body()}
        </div>
      </div>
      {node}
    </div>
  )
}
