import { StepsScene } from '../components/StepsScene'
import { SimAsca } from '../sim/SimAsca'
import { ASCA_STEPS } from '../sim/ascaData'

/** SCÈNE 10 — L'ASCA (simulation interactive ; menus et droits calculés avec la matrice du site, données fictives) */
export default function SceneAsca() {
  return (
    <StepsScene
      id="asca" n="10" label="ASCA"
      title={<>La citoyenneté <span className="copper-text">s’organise</span>, l’excellence se construit.</>}
      intro="Classe Ambassadrice de la Semaine à la Citoyenneté Active : un espace public ouvert à tous et une plateforme privée dont le menu dépend du rôle."
      steps={ASCA_STEPS}
      frameTitle="espace ASCA"
      tint="from-navy-900 to-navy-800"
      compact vhPerStep={48} collapsible
      render={(s) => <SimAsca view={ASCA_STEPS[s].view} />}
    />
  )
}
