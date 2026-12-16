import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Medallion } from '../components/ui'
import { goToScene } from '../components/chrome'
import { ADMIN_ROLES, OTHER_SPACES, SCENES, type AdminRole, type RoleId } from '../data/content'
import { PANELS, type Block, type Cell } from './adminPanels'
import { ExploreHint, SBtn, SIM_H, useSimToast, useSynced } from './kit'

/**
 * Reconstitution interactive de l'espace d'administration : menus et panneaux repris de assets/js/admin/*.
 * Le visiteur peut changer de compte et de panneau ; le défilement de la scène impose l'étape courante.
 * Toutes les valeurs sont FICTIVES ; aucune connexion à Firebase, rien n'est enregistré.
 */

type View = { role: RoleId | 'login' | 'comptes'; panel?: string }
const panelOf = (role: RoleId, id: string) => PANELS[`${role}:${id}`] ?? PANELS[id]

/* ───────── Briques d'interface ───────── */
function Field({ spec }: { spec: string }) {
  if (spec.startsWith('☑') || spec.startsWith('☐')) {
    return <div className="flex items-center gap-2 text-[10px] text-slate-300"><span className="text-sky-300">{spec[0]}</span>{spec.slice(1).trim()}</div>
  }
  const [label, value = ''] = spec.split('|')
  const select = value.endsWith('▾')
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-0.5 truncate text-[9.5px] font-medium text-slate-400">{label}</div>
      <div className="flex items-center justify-between truncate rounded-md border border-line bg-navy-950/70 px-2 py-1 text-[10.5px] text-slate-500">
        <span className="truncate">{value.replace(' ▾', '') || ' '}</span>{select && <span className="ml-1 text-slate-600">▾</span>}
      </div>
    </div>
  )
}

function CellView({ c, onAct }: { c: Cell; onAct: (m: string) => void }) {
  if (c.startsWith('●')) return <span className="text-emerald-300">{c}</span>
  if (c.startsWith('○')) return <span className="text-red-300">{c}</span>
  if (/^[✎⏻🗑↑↓👁🔑 ]+$/u.test(c)) {
    const label: Record<string, string> = { '✎': 'Modifier', '⏻': 'Activer / désactiver', '🗑': 'Supprimer', '↑': 'Monter', '↓': 'Descendre', '👁': 'Consulter', '🔑': 'E-mail de réinitialisation' }
    return (
      <span className="flex gap-1">
        {[...c.replace(/\s/g, '')].map((ic, i) => (
          <button key={i} type="button" onClick={() => onAct(`Simulation : « ${label[ic] ?? ic} » — rien n’est enregistré.`)} aria-label={label[ic]} title={label[ic]}
            className="rounded px-1 text-slate-400 transition hover:bg-royal/30 hover:text-sky-200">{ic}</button>
        ))}
      </span>
    )
  }
  if (c === 'PDF') return <span className="text-red-300">PDF</span>
  const m = c.match(/^(.*?)\{(.+?)\}(.*)$/)
  if (m) return <>{m[1]}<span className="rounded bg-royal/25 px-1.5 py-0.5 text-[9.5px] text-sky-200">{m[2]}</span>{m[3]}</>
  return <>{c}</>
}

function BlockView({ b, ctx }: { b: Block; ctx: { act: (m?: string) => void; boite: boolean; setBoite: (v: boolean) => void; done: Set<string>; markDone: (k: string) => void; pid: string } }) {
  switch (b.k) {
    case 'stats':
      return <div className={`mb-3 grid gap-2 ${b.items.length > 3 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-3'}`}>{b.items.map(([n, l]) => (
        <div key={l} className="rounded-lg border border-line bg-surface p-2 text-center"><div className="font-num text-lg font-semibold text-sand">{n}</div><div className="text-[9px] uppercase tracking-wide text-slate-400">{l}</div></div>
      ))}</div>
    case 'quick':
      return <div className="mb-3 grid grid-cols-2 gap-2">{b.items.map(([i, t, s]) => (
        <button type="button" key={t} onClick={() => ctx.act(`Accès rapide vers « ${t} »`)} className="rounded-lg border border-line bg-surface p-2.5 text-left transition hover:border-sky/50"><div className="text-base">{i}</div><div className="text-[11px] font-semibold text-paper">{t}</div><div className="text-[10px] text-slate-400">{s}</div></button>
      ))}</div>
    case 'sec':
      return <div className="mb-2 mt-3 flex items-center gap-2 text-[11px] font-semibold text-paper"><span className="h-3.5 w-1 rounded bg-copper" />{b.text}</div>
    case 'alert': {
      const tone = b.tone === 'ok' ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : b.tone === 'warn' ? 'border-gold/40 bg-gold/10 text-sand' : 'border-sky/30 bg-royal/10 text-sky-200'
      return <div className={`mb-3 rounded-lg border px-3 py-2 text-[10.5px] leading-snug ${tone}`}>{b.tone === 'ok' ? '✔ ' : b.tone === 'warn' ? '⚠ ' : 'ⓘ '}{b.text}</div>
    }
    case 'search':
      return <div className="mb-2 rounded-md border border-line bg-navy-950/70 px-2.5 py-1 text-[10.5px] text-slate-500">🔍 {b.ph}</div>
    case 'chips':
      return (
        <div className="mb-3">
          {b.label && <div className="mb-1 text-[9.5px] font-medium text-slate-400">{b.label}</div>}
          <div className="flex flex-wrap gap-1.5">{b.items.map((c) => <span key={c} className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] text-slate-300">{c}</span>)}</div>
        </div>
      )
    case 'editor':
      return (
        <div className="mb-3 overflow-hidden rounded-lg border border-line">
          <div className="flex gap-2 border-b border-line bg-navy-800 px-2 py-1 text-[10px] text-slate-400">{['¶', 'H', 'B', 'I', 'U', '• —', '1.', '❝', '⌫'].map((t) => <span key={t}>{t}</span>)}</div>
          <div className="bg-navy-950/60 px-3 py-2 text-[10.5px] italic text-slate-500">Contenu intégral de la leçon * — rédigez ici le texte complet de la leçon…</div>
        </div>
      )
    case 'table':
      return (
        <div className="mb-3 overflow-hidden rounded-lg border border-line">
          <div className="grid gap-2 bg-navy-800 px-2.5 py-1.5 text-[9px] uppercase tracking-wide text-slate-400" style={{ gridTemplateColumns: `repeat(${b.head.length}, minmax(0,1fr))` }}>{b.head.map((h, i) => <span key={i} className="truncate">{h}</span>)}</div>
          {b.rows.map((r, i) => (
            <div key={i} className="grid items-center gap-2 border-t border-line px-2.5 py-1.5 text-[10.5px] text-slate-300" style={{ gridTemplateColumns: `repeat(${b.head.length}, minmax(0,1fr))` }}>
              {r.map((c, j) => <span key={j} className="truncate"><CellView c={c} onAct={ctx.act} /></span>)}
            </div>
          ))}
        </div>
      )
    case 'rows':
      return <div className="mb-3 space-y-1.5">{b.items.map(([t, s, a], i) => (
        <div key={i} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3 py-2">
          <div className="min-w-0"><div className="truncate text-[11px] font-semibold text-paper">{t}</div><div className="truncate text-[10px] text-slate-400">{s}</div></div>
          {a && <SBtn small tone={/Supprimer|Retirer|🗑/.test(a) ? 'red' : 'ghost'} onClick={() => ctx.act()}>{a}</SBtn>}
        </div>
      ))}</div>
    case 'cards':
      return <div className="mb-3 space-y-2">{b.items.map((c, i) => {
        const key = `${ctx.pid}-${i}`
        if (ctx.done.has(key)) return <div key={i} className="fade-in rounded-lg border border-dashed border-emerald-500/40 px-3 py-2 text-[10.5px] text-emerald-300">✔ Traité dans la simulation (rien n’est enregistré).</div>
        return (
          <div key={i} className={`rounded-lg border border-line bg-surface p-2.5 ${c.unread ? 'border-l-2 border-l-red-400' : ''}`}>
            <div className="flex gap-4 text-[9.5px] text-slate-400"><span>📅 {c.meta[0]}</span><span>👤 {c.meta[1]}</span></div>
            {c.cat && <span className="mt-1 inline-block rounded bg-copper/20 px-1.5 py-0.5 text-[9.5px] text-sand">{c.cat}</span>}
            <div className="mt-1 text-[10.5px] text-slate-200">{c.txt}</div>
            {c.actions && <div className="mt-2 flex gap-1.5">{c.actions.map((a) => (
              <SBtn key={a} small tone={/Supprimer|Refuser/.test(a) ? 'red' : /Approuver|Marquer lu/.test(a) ? 'green' : 'ghost'} onClick={() => { ctx.markDone(key); ctx.act(`Simulation : « ${a} »`) }}>{a}</SBtn>
            ))}</div>}
          </div>
        )
      })}</div>
    case 'form': {
      const tone = b.tone === 'gold' ? 'gold' : b.tone === 'kaki' ? 'kaki' : 'blue'
      return (
        <div className="mb-3 space-y-2 rounded-lg border border-line bg-surface/60 p-2.5">
          {b.rows.map((r, i) => <div key={i} className="flex gap-2">{r.map((f) => <Field key={f} spec={f} />)}</div>)}
          {b.btn && <SBtn tone={tone} onClick={() => ctx.act()}>{b.btn}</SBtn>}
        </div>
      )
    }
    case 'toggle':
      return (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3">
          <div><div className="text-xs font-semibold text-paper">Statut actuel</div><div className="mt-0.5 text-[11px] text-slate-300">La boîte est <strong className={ctx.boite ? 'text-emerald-300' : 'text-red-300'}>{ctx.boite ? 'ouverte' : 'fermée'}</strong>.</div></div>
          <SBtn tone={ctx.boite ? 'red' : 'green'} onClick={() => ctx.setBoite(!ctx.boite)}>{ctx.boite ? '🔒 Fermer' : '🔓 Ouvrir'}</SBtn>
        </div>
      )
    case 'upload':
      return (
        <button type="button" onClick={() => ctx.act('Simulation : aucun fichier n’est envoyé.')} className="mb-3 w-full rounded-lg border-2 border-dashed border-line bg-surface/50 px-4 py-5 text-center transition hover:border-sky/50">
          <div className="text-2xl">☁️</div>
          <div className="text-[11px] font-semibold text-paper">Cliquez ou glissez vos images ici</div>
          <div className="text-[9.5px] text-slate-400">JPG, PNG, WebP · Plusieurs fichiers acceptés</div>
        </button>
      )
  }
}

const RoleChip = ({ r }: { r: AdminRole }) => (
  <span className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold" style={{ background: `${r.color}26`, color: r.color }}>{r.badge}</span>
)
const Avatar = ({ r, size = 30 }: { r: AdminRole; size?: number }) => (
  <span className="grid shrink-0 place-items-center rounded-lg font-num text-[11px] font-bold" style={{ width: size, height: size, background: `${r.color}26`, color: r.color }}>{r.init}</span>
)

const TopBar = ({ right, onBack }: { right?: ReactNode; onBack?: () => void }) => (
  <div className="flex items-center gap-3 border-b border-line bg-navy-800/90 px-4 py-2">
    <Medallion size={26} glow={false} />
    <div className="text-xs font-semibold text-paper">Administration — LYNAQE Kaffrine</div>
    {onBack && <button type="button" onClick={onBack} className="rounded-md border border-line px-2 py-0.5 text-[10px] text-slate-300 transition hover:border-sky/60 hover:text-sky-200">← Comptes</button>}
    <div className="ml-auto flex items-center gap-2">{right}</div>
  </div>
)

/* ───────── Vues ───────── */
function Login({ go }: { go: (v: View) => void }) {
  const [lock, setLock] = useState(0)
  useEffect(() => {
    if (!lock) return
    const t = window.setTimeout(() => setLock((l) => Math.max(0, l - 1)), 1000)
    return () => window.clearTimeout(t)
  }, [lock])
  return (
    <>
      <TopBar right={<ExploreHint>Essayez les boutons</ExploreHint>} />
      <div className={`fade-in ${SIM_H} overflow-hidden p-4`}>
        <div className="mx-auto max-w-sm rounded-2xl border border-line bg-surface p-5 text-center">
          <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-royal/20">🔒</div>
          <div className="font-display text-lg font-bold">Connexion sécurisée</div>
          <div className="mt-0.5 text-[10.5px] text-slate-400">Saisissez votre adresse e-mail et votre code (PIN de 4 chiffres pour le Super Administrateur, mot de passe pour les autres) : vous serez dirigé automatiquement vers votre espace.</div>
          {lock > 0 && <div role="alert" className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-[10.5px] text-red-300">Trop d’essais erronés. Réessayez dans {lock} s.</div>}
          <div className="mt-3 space-y-1.5 text-left">
            <div className="text-[9.5px] text-slate-400">✉ Adresse e-mail</div>
            <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-1.5 text-[11px] text-slate-500">adresse@exemple.com</div>
            <div className="text-[9.5px] text-slate-400">🔑 Code PIN ou mot de passe</div>
            <div className="rounded-lg border border-line bg-navy-950/70 px-3 py-1.5 text-[11px] tracking-widest text-slate-500">••••</div>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button type="button" disabled={lock > 0} onClick={() => go({ role: 'comptes' })} className="relative inline-flex rounded-lg bg-royal px-4 py-1.5 text-[11px] font-medium text-white shadow-[0_0_0_4px_rgba(59,130,246,.25)] transition enabled:hover:bg-sky disabled:opacity-40">
              {lock === 0 && <span className="pulse-ring absolute inset-0 rounded-lg border border-sky" />}Se connecter
            </button>
            <SBtn tone="ghost" onClick={() => setLock(60)}>Simuler 3 essais erronés</SBtn>
          </div>
          <div className="mt-3 text-[10px] text-sky-300 underline">Code ou mot de passe oublié ?</div>
          <div className="text-[9.5px] text-slate-500">Un e-mail de réinitialisation vous sera envoyé.</div>
        </div>
      </div>
    </>
  )
}

function Accounts({ go }: { go: (v: View) => void }) {
  const list = Object.values(ADMIN_ROLES)
  return (
    <>
      <TopBar right={<ExploreHint>Cliquez sur un compte</ExploreHint>} />
      <div className={`fade-in ${SIM_H} sim-scroll overflow-y-auto p-4`}>
        <div className="mb-2 text-sm font-semibold text-paper">Comptes d’administration</div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {list.map((r) => (
            <button type="button" key={r.id} onClick={() => go({ role: r.id })} className="rounded-xl border border-line bg-surface p-3 text-left transition hover:-translate-y-0.5 hover:border-sky/60">
              <div className="flex items-center gap-2"><Avatar r={r} size={34} /><div className="min-w-0 leading-tight"><div className="truncate text-[11px] font-semibold text-paper">{r.name}</div><div className="truncate text-[9.5px] text-slate-400">{r.role}</div></div></div>
              <div className="mt-2 flex items-center justify-between"><RoleChip r={r} /><span className="font-num text-[10px] text-slate-300">{r.menu.length} panneaux</span></div>
              {r.note && <div className="mt-1.5 text-[9.5px] italic text-slate-500">{r.note}</div>}
            </button>
          ))}
        </div>
        <div className="mb-2 mt-4 text-sm font-semibold text-paper">Les autres entrées du menu « Espace »</div>
        <div className="grid grid-cols-3 gap-2">
          {OTHER_SPACES.map((s) => (
            <button type="button" key={s.id} onClick={() => goToScene(SCENES.findIndex((x) => x.id === s.scene))}
              className="rounded-xl border border-dashed border-copper/50 bg-copper/5 p-3 text-left transition hover:border-copper">
              <div className="text-[11px] font-semibold" style={{ color: s.color }}>{s.name}</div>
              <div className="text-[9.5px] text-slate-400">{s.detail}</div>
              <div className="mt-1 text-[9.5px] text-sand">Voir la scène →</div>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

function Workspace({ roleId, panel, go }: { roleId: RoleId; panel?: string; go: (v: View) => void }) {
  const r = ADMIN_ROLES[roleId]
  const active = panel && r.menu.some((m) => m.id === panel) ? panel : r.menu[0].id
  const def = panelOf(roleId, active)
  const listRef = useRef<HTMLUListElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const { show, node } = useSimToast()
  const [boite, setBoite] = useState(true)
  const [done, setDone] = useState<Set<string>>(new Set())

  // Garde l'entrée de menu active visible quand la liste est longue (25 entrées pour le Super Admin)
  useEffect(() => {
    const ul = listRef.current
    const el = ul?.querySelector<HTMLElement>('[data-active="true"]')
    if (ul && el) ul.scrollTo({ top: Math.max(0, el.offsetTop - 70), behavior: 'smooth' })
    bodyRef.current?.scrollTo({ top: 0 })
  }, [active, roleId])

  return (
    <>
      <TopBar onBack={() => go({ role: 'comptes' })} right={<><ExploreHint /><RoleChip r={r} /></>} />
      <div className={`grid ${SIM_H} grid-cols-[8.8rem_1fr]`}>
        <aside className="flex min-h-0 flex-col border-r border-line bg-navy-800/40">
          <div className="flex items-center gap-2 border-b border-line p-2"><Avatar r={r} size={28} /><div className="min-w-0 leading-tight"><div className="truncate text-[10px] font-semibold text-paper">{r.name}</div><div className="truncate text-[8.5px] text-slate-400">{r.role}</div></div></div>
          <ul ref={listRef} aria-label={`Menu ${r.name}`} className="sim-scroll relative min-h-0 flex-1 overflow-y-auto p-1.5 text-[10px]">
            {r.menu.map((m) => (
              <li key={m.id}>
                <button type="button" data-active={m.id === active} aria-current={m.id === active ? 'page' : undefined} onClick={() => go({ role: roleId, panel: m.id })}
                  className={`mb-0.5 w-full truncate rounded-md px-2 py-1.5 text-left transition-colors ${m.id === active ? 'bg-royal text-white' : 'text-slate-400 hover:bg-white/5 hover:text-sky-200'}`}>{m.lbl}</button>
              </li>
            ))}
          </ul>
          <div className="border-t border-line px-2.5 py-1.5 text-[9.5px] text-slate-500">⎋ Déconnexion</div>
        </aside>

        <div className="relative min-w-0 overflow-hidden">
          <div ref={bodyRef} key={roleId + active} className="fade-in sim-scroll h-full overflow-y-auto p-3.5 pb-10">
            <div className="font-display text-base font-bold leading-tight text-paper">{def.title}</div>
            {(def.sub || def.subBtn) && (
              <div className="mb-2.5 mt-0.5 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">{def.sub}{def.subBtn && <SBtn small onClick={() => show('Simulation : le PDF n’est pas généré.')}>📄 {def.subBtn}</SBtn>}</div>
            )}
            {!def.sub && !def.subBtn && <div className="mb-2.5" />}
            {def.blocks.map((b, i) => <BlockView key={i} b={b} ctx={{ act: (m?: string) => show(m), boite, setBoite, done, markDone: (k) => setDone((s) => new Set(s).add(k)), pid: roleId + active }} />)}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-navy-900 to-transparent" />
          {node}
        </div>
      </div>
    </>
  )
}

export function SimAdmin({ role, panel }: View) {
  const [view, setView] = useSynced<View>({ role, panel })
  return (
    <div className="select-none bg-navy-900 text-[13px] text-slate-200">
      {view.role === 'login' ? <Login go={setView} /> : view.role === 'comptes' ? <Accounts go={setView} /> : <Workspace roleId={view.role} panel={view.panel} go={setView} />}
    </div>
  )
}
