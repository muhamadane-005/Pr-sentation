import { StepsScene } from '../components/StepsScene'
import { SimProf } from '../sim/SimProf'
import { PROF_STEPS } from '../data/content'

/** SCÈNE 08 — L'ESPACE PROFESSEUR (simulation interactive, données fictives) */
export default function SceneProf() {
  return (
    <StepsScene
      id="professeur" n="08" label="L’espace professeur"
      title={<>Le professeur <span className="copper-text">publie</span>, l’élève consulte.</>}
      intro="Huit panneaux pour organiser le travail de ses classes et des séances GTD. Créez un exercice, archivez-le, remettez-le en ligne : tout reste dans la simulation."
      steps={PROF_STEPS}
      frameTitle="espace professeur"
      tint="from-navy-800 to-navy-900"
      compact vhPerStep={50} collapsible
      render={(s) => <SimProf view={PROF_STEPS[s].view} />}
    />
  )
}
