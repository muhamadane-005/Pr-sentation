import { useEffect, type ComponentType } from 'react'
import { ScrollTrigger } from './hooks/gsap'
import { ErrorBoundary, Presenter, ProgressBar, SceneNav, useCurrentScene } from './components/chrome'
import { SCENES } from './data/content'
import Scene01 from './scenes/Scene01'
import Scene02 from './scenes/Scene02'
import Scene03 from './scenes/Scene03'
import Scene04 from './scenes/Scene04'
import Scene05 from './scenes/Scene05'
import Scene06 from './scenes/Scene06'
import Scene07 from './scenes/Scene07'
import SceneProf from './scenes/SceneProf'
import Scene08 from './scenes/Scene08'
import SceneAsca from './scenes/SceneAsca'
import Scene09 from './scenes/Scene09'
import Scene10 from './scenes/Scene10'

/** Composants dans l'ordre de SCENES : Ouverture → Identité → Constat → Réponse → Écosystème → Solutions → Élève → Professeur → Administration → ASCA → Communauté et perspectives → Vision finale. */
const COMPONENTS: Record<string, ComponentType> = {
  ouverture: Scene01, identite: Scene02, constat: Scene03, reponse: Scene04, univers: Scene05, solutions: Scene06,
  eleve: Scene07, professeur: SceneProf, admin: Scene08, asca: SceneAsca, communaute: Scene09, vision: Scene10,
}

export default function App() {
  const current = useCurrentScene()

  // Les images et les polices modifient la hauteur de la page : on recalcule les points de déclenchement.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    void document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <ErrorBoundary>
      <a href="#ouverture" className="skip-link">Aller au contenu</a>
      <ProgressBar />
      <SceneNav current={current} />
      <Presenter current={current} />
      <main>
        {SCENES.map((s) => {
          const Scene = COMPONENTS[s.id]
          // Le conteneur (non épinglé) garde une position stable pour la navigation, même si la scène est épinglée.
          return <div key={s.id} id={s.id} data-scene><Scene /></div>
        })}
      </main>
    </ErrorBoundary>
  )
}
