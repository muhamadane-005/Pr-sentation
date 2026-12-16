import { useRef } from 'react'
import { revealAll, useCinematic, useGsap, usePinnedSteps } from '../hooks/gsap'
import { Eyebrow } from '../components/ui'
import { SOLUTIONS, TEAM_DEMO, type Solution, type Where } from '../data/content'

const WHERE_TONE: Record<Where, string> = {
  'Public': 'border-sky/50 text-sky-200',
  'Espace élève': 'border-copper text-sand',
  'Espace professeur': 'border-sky-300 text-sky-200 bg-royal/15',
  'Administration': 'border-slate-400 text-slate-300',
  'Espace ASCA': 'border-gold text-gold',
}

/** Portrait de démonstration (silhouette neutre) : aucune photo réelle n'est utilisée. */
function DemoPortrait({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="h-9 w-9 shrink-0 rounded-full">
      <rect width="64" height="64" fill={`hsl(${hue} 45% 22%)`} />
      <circle cx="32" cy="25" r="11" fill={`hsl(${hue} 35% 62%)`} />
      <path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill={`hsl(${hue} 35% 62%)`} />
    </svg>
  )
}

/** « L'équipe du LYNAQE » : le site affiche deux carrousels ; ici, des personnes de DÉMONSTRATION uniquement. */
function TeamDemo() {
  const rows = [
    { title: 'Personnel administratif', people: TEAM_DEMO.admin, hue: 215 },
    { title: 'Équipe pédagogique', people: TEAM_DEMO.ped, hue: 35 },
  ]
  return (
    <div className="mt-5 rounded-2xl border border-dashed border-copper/50 bg-navy-950/40 px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-num text-[11px] font-semibold uppercase tracking-[.2em] text-sand">L’équipe du LYNAQE</span>
        <span className="rounded-full bg-copper/20 px-2 py-0.5 text-[10px] text-sand">Aperçu fictif · portraits de démonstration</span>
      </div>
      {rows.map((r) => (
        <div key={r.title} className="mt-2">
          <div className="mb-1 text-[11px] text-slate-400">{r.title}</div>
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className="marquee flex w-max gap-2.5">
              {[...r.people, ...r.people].map((p, i) => (
                <li key={i} aria-hidden={i >= r.people.length || undefined} className="flex w-44 items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 py-1.5">
                  <DemoPortrait hue={r.hue + (i % r.people.length) * 12} />
                  <div className="min-w-0 leading-tight"><div className="truncate text-[12px] font-medium text-paper">{p.nom}</div><div className="truncate text-[10.5px] text-slate-400">{p.role}</div></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      <p className="mt-2 text-[10.5px] text-slate-500">La liste réelle, affichée sur le site officiel, n’est volontairement pas reprise ici.</p>
    </div>
  )
}

const ROWS: { key: keyof Pick<Solution, 'probleme' | 'solution' | 'fonction' | 'benefice'>; label: string; tone: string }[] = [
  { key: 'probleme', label: 'Problématique', tone: 'border-slate-500 text-slate-400' },
  { key: 'solution', label: 'Solution', tone: 'border-sky text-sky-300' },
  { key: 'fonction', label: 'Fonctionnalité', tone: 'border-gold text-sand' },
  { key: 'benefice', label: 'Bénéfice', tone: 'border-emerald-400 text-emerald-300' },
]

function SolutionCard({ s }: { s: Solution }) {
  return (
    <article aria-label={`${s.letter}. ${s.title}`} className={`min-w-0 rounded-3xl border border-line bg-surface/80 p-6 shadow-2xl backdrop-blur ${s.demo ? 'sm:p-7' : 'sm:p-8'}`}>
      <div className="step-in">
        <header className="flex flex-wrap items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-copper font-num text-lg font-semibold text-white">{s.letter}</span>
          <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-bold leading-tight">{s.title}</h3>
          <span className={`ml-auto rounded-full border px-3 py-1 font-num text-[11px] uppercase tracking-[.18em] ${WHERE_TONE[s.where]}`}>{s.where}</span>
        </header>
        <div className={`grid ${s.demo ? 'mt-4 gap-2.5' : 'mt-6 gap-4'}`}>
          {ROWS.map((r, i) => (
            <div key={r.key} className="grid gap-x-5 gap-y-1 sm:grid-cols-[11.5rem_1fr]">
              <div className={`border-l-2 pl-3 font-num text-xs font-semibold uppercase tracking-[.2em] ${r.tone}`}>
                <span aria-hidden className="mr-2 opacity-60">{i + 1}</span>{r.label}
              </div>
              <p className={`text-[15px] leading-relaxed ${r.key === 'probleme' ? 'text-slate-400' : 'text-paper/95'}`}>{s[r.key]}</p>
            </div>
          ))}
        </div>
        {s.demo === 'team' && <TeamDemo />}
      </div>
    </article>
  )
}

/** SCÈNE 06 — LES SOLUTIONS EN ACTION : Problématique → Solution → Fonctionnalité → Bénéfice */
export default function Scene06() {
  const ref = useRef<HTMLElement>(null)
  const cinematic = useCinematic()
  const active = usePinnedSteps(ref, SOLUTIONS.length, 58)

  useGsap(ref, ({ lite }) => { if (lite && ref.current) revealAll(ref.current, 28) })

  const title = (
    <>
      <Eyebrow n="06">Les solutions en action</Eyebrow>
      <h2 id="t-solutions" className="mt-5 font-display text-[clamp(1.75rem,min(3.8vw,5.4vh),3.4rem)] font-bold leading-[1.1]">
        Du simple accès à l’information à une véritable <span className="copper-text">expérience scolaire</span>.
      </h2>
    </>
  )

  return (
    <section ref={ref} aria-labelledby="t-solutions" className="relative overflow-hidden bg-gradient-to-b from-navy-900 to-navy-800">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-royal/15 blur-3xl" />

      {cinematic ? (
        <div className="relative mx-auto grid h-screen max-w-7xl items-center gap-12 px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {title}
            <ol className="mt-6 grid grid-cols-1 gap-1 [@media(min-height:860px)]:mt-8 [@media(min-height:860px)]:gap-1.5" aria-label="Fonctionnalités">
              {SOLUTIONS.map((s, i) => (
                <li key={s.id} aria-current={i === active ? 'step' : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-1 transition-all [@media(min-height:860px)]:py-1.5 duration-300 ${i === active ? 'bg-copper/15 text-sand' : 'text-slate-500'}`}>
                  <span className={`font-num text-sm font-semibold ${i === active ? 'text-copper' : ''}`}>{s.letter}</span>
                  <span className={`text-sm ${i === active ? 'font-medium' : ''}`}>{s.title}</span>
                  <span aria-hidden className={`ml-auto h-px transition-all duration-500 ${i === active ? 'w-12 bg-copper' : 'w-0'}`} />
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 lg:col-span-7"><SolutionCard key={active} s={SOLUTIONS[active]} /></div>
        </div>
      ) : (
        <div className="relative mx-auto max-w-4xl px-6 py-24 sm:px-10">
          {title}
          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-8">
            {SOLUTIONS.map((s) => <div key={s.id} data-reveal><SolutionCard s={s} /></div>)}
          </div>
        </div>
      )}
    </section>
  )
}
