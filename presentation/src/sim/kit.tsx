import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Briques communes aux simulations interactives.
 * Aucune simulation n'appelle Firebase ni un service réseau : tout est local, en mémoire, et disparaît au rechargement.
 */

/** État local qui suit la valeur imposée par le défilement (étape), mais que le visiteur peut changer en cliquant. */
export function useSynced<T>(value: T): [T, (v: T) => void] {
  const [v, setV] = useState(value)
  const key = JSON.stringify(value)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { setV(value) }, [key])
  return [v, setV]
}

/** Petite notification interne à la simulation (rappelle que rien n'est enregistré). */
export function useSimToast() {
  const [msg, setMsg] = useState<string | null>(null)
  const t = useRef(0)
  const show = useCallback((m = 'Simulation : aucune donnée n’est enregistrée.') => {
    setMsg(m)
    window.clearTimeout(t.current)
    t.current = window.setTimeout(() => setMsg(null), 2400)
  }, [])
  useEffect(() => () => window.clearTimeout(t.current), [])
  const node = msg ? (
    <div role="status" className="fade-in pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-copper/60 bg-navy-950/95 px-3.5 py-1.5 text-[10.5px] text-sand shadow-xl">
      {msg}
    </div>
  ) : null
  return { show, node }
}

/** Bouton de simulation : vrai bouton (clavier, lecteur d'écran), sans soumettre de formulaire. */
export function SBtn({ children, onClick, tone = 'blue', active = false, className = '', label, small = false }: {
  children: ReactNode; onClick?: () => void; tone?: 'blue' | 'ghost' | 'red' | 'green' | 'gold' | 'kaki'; active?: boolean; className?: string; label?: string; small?: boolean
}) {
  const tones = {
    blue: 'bg-royal text-white hover:bg-sky',
    ghost: 'border border-line bg-navy-950/50 text-slate-300 hover:border-sky/60 hover:text-sky-200',
    red: 'bg-red-500/20 text-red-300 hover:bg-red-500/30',
    green: 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30',
    gold: 'bg-gold text-navy-950 hover:bg-sand',
    kaki: 'bg-[#6b7a2a] text-white hover:bg-[#7d8f33]',
  }
  return (
    <button
      type="button" onClick={onClick} aria-label={label} aria-pressed={active || undefined}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md font-medium transition-colors ${small ? 'px-2 py-1 text-[10px]' : 'px-3 py-1.5 text-[10.5px]'} ${tones[tone]} ${active ? 'ring-1 ring-sand' : ''} ${className}`}
    >
      {children}
    </button>
  )
}

/** Indication discrète : la simulation est explorable. */
export function ExploreHint({ children = 'Cliquez dans les menus pour explorer' }: { children?: ReactNode }) {
  return (
    <span className="hidden items-center gap-1.5 rounded-full border border-sky/30 bg-royal/10 px-2.5 py-0.5 text-[9.5px] text-sky-200 sm:inline-flex">
      <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />{children}
    </span>
  )
}

/** Titre de section façon site (barre cuivrée). */
export const STitle = ({ children, right }: { children: ReactNode; right?: ReactNode }) => (
  <div className="mb-2.5 mt-1 flex items-center gap-2 text-[12.5px] font-semibold text-paper">
    <span className="h-4 w-1 rounded bg-copper" />{children}{right && <span className="ml-auto">{right}</span>}
  </div>
)

/** Champ de formulaire inerte (libellé + valeur fictive). */
export function SField({ label, value = '', select = false, area = false }: { label: string; value?: string; select?: boolean; area?: boolean }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-0.5 text-[9.5px] font-medium text-slate-400">{label}</div>
      <div className={`flex justify-between truncate rounded-md border border-line bg-navy-950/70 px-2 py-1 text-[10.5px] text-slate-500 ${area ? 'h-12 items-start' : 'items-center'}`}>
        <span className="truncate">{value || ' '}</span>{select && <span className="ml-1 text-slate-600">▾</span>}
      </div>
    </div>
  )
}

/** Pastille de statut. */
export function Chip({ children, tone = 'sky' }: { children: ReactNode; tone?: 'sky' | 'copper' | 'green' | 'red' | 'slate' | 'violet' }) {
  const t = {
    sky: 'bg-royal/25 text-sky-200', copper: 'bg-copper/20 text-sand', green: 'bg-emerald-500/15 text-emerald-300',
    red: 'bg-red-500/15 text-red-300', slate: 'bg-white/5 text-slate-400', violet: 'bg-violet-500/15 text-violet-300',
  }
  return <span className={`inline-block whitespace-nowrap rounded px-1.5 py-0.5 text-[9.5px] font-medium ${t[tone]}`}>{children}</span>
}

/** Hauteur standard du contenu des simulations. */
export const SIM_H = 'h-[min(56vh,470px)]'
