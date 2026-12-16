import { StepsScene } from '../components/StepsScene'
import { SimAdmin } from '../sim/SimAdmin'
import { ADMIN_STEPS_A, ADMIN_STEPS_B, ADMIN_STEPS_C, type AdminStep } from '../data/content'

const renderOf = (steps: AdminStep[]) => (i: number) => <SimAdmin role={steps[i].role} panel={steps[i].panel} />

/**
 * SCÈNE 09 — L'ADMINISTRATION ET LA GESTION (simulation interactive, données fictives)
 * Trois temps : A) connexion universelle et comptes · B) les 25 panneaux du Super Admin · C) les autres espaces d'administration.
 */
export default function Scene08() {
  return (
    <>
      <StepsScene
        id="admin" n="09" label="Administration"
        title={<>Une plateforme pensée aussi pour ceux qui <span className="copper-text">font fonctionner l’école</span>.</>}
        intro="Une seule connexion pour tous, puis chacun dans son espace. Les cartes des comptes sont cliquables."
        steps={ADMIN_STEPS_A} frameTitle="espace d’administration" tint="from-navy-800 to-navy-900"
        render={renderOf(ADMIN_STEPS_A)}
      />
      <StepsScene
        id="admin-super" n="09" label="Espace Super Admin"
        title={<>Le Super Admin : <span className="copper-text">25 panneaux</span> pour tout le site.</>}
        intro="Chaque panneau du menu, reconstitué avec ses vrais champs, colonnes et boutons. Le menu latéral est cliquable."
        steps={ADMIN_STEPS_B} frameTitle="espace Super Admin" tint="from-navy-900 to-navy-800"
        compact vhPerStep={44} collapsible render={renderOf(ADMIN_STEPS_B)}
      />
      <StepsScene
        id="admin-autres" n="09" label="Les autres espaces"
        title={<>Quatre autres espaces, <span className="copper-text">chacun son périmètre</span>.</>}
        intro="Administration, Galerie, Leçon et GTD : chaque responsable ne voit que ses panneaux."
        steps={ADMIN_STEPS_C} frameTitle="espaces d’administration" tint="from-navy-800 to-navy-900"
        compact vhPerStep={44} collapsible render={renderOf(ADMIN_STEPS_C)}
      />
    </>
  )
}
