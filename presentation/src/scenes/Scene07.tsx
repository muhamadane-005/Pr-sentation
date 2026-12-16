import { StepsScene } from '../components/StepsScene'
import { SimStudent } from '../sim/SimStudent'
import { ELEVE_STEPS } from '../data/content'

/** SCÈNE 07 — L'ESPACE ÉLÈVE (simulation interactive, données fictives) */
export default function Scene07() {
  return (
    <StepsScene
      id="eleve" n="07" label="L’espace élève"
      title={<>L’élève devient <span className="copper-text">acteur</span> de son environnement numérique.</>}
      intro="Simulation interactive : de la connexion aux exercices de la semaine, jusqu’à la messagerie du GOSCO. Cliquez dans le menu de l’élève pour explorer."
      steps={ELEVE_STEPS}
      frameTitle="espace élève"
      compact vhPerStep={50} collapsible
      render={(s) => <SimStudent view={ELEVE_STEPS[s].view} />}
    />
  )
}
