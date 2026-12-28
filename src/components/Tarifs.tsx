import type { ReactNode } from "react";
import {
  WashingMachine,
  Truck,
  BedDouble,
  Bath,
  Shirt,
  ShoppingBasket,
  type LucideIcon,
} from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import Bulles from "./Bulles";

type ArticleDouble = { label: string; plie: string; repasse: string | null };

function TarifRow({ label, price }: { label: string; price: string }) {
  return (
    <li className="flex justify-between items-center gap-4 py-3 border-b border-secondary-dark last:border-0">
      <span className="text-text-dark">{label}</span>
      <span className="font-semibold text-primary whitespace-nowrap">{price}</span>
    </li>
  );
}

function TitreBloc({ icon: Icon, titre, sousTitre }: { icon: LucideIcon; titre: string; sousTitre: string }) {
  return (
    <div className="text-center">
      <h3 className="font-titre text-3xl md:text-4xl font-semibold text-text-dark flex items-center justify-center gap-3">
        <Icon className="text-primary shrink-0" size={30} aria-hidden="true" />
        {titre}
      </h3>
      <p className="mt-2 text-text-light">{sousTitre}</p>
    </div>
  );
}

// Un hublot par machine, comme sur le logo : plus la machine est grande, plus le hublot l'est.
// Les trois largeurs (9, 11, 13) gardent les mêmes proportions sur téléphone et sur ordinateur.
// Chaque machine occupe deux rangées partagées : les cercles sont posés sur la même ligne,
// les libellés sur la suivante, même si l'un d'eux passe sur deux lignes.
const GRILLE_HUBLOTS =
  "grid grid-cols-[minmax(0,9fr)_minmax(0,11fr)_minmax(0,13fr)] gap-x-2 min-[375px]:gap-x-3 gap-y-3 max-w-[22rem] " +
  "md:grid-cols-[9rem_11rem_13rem] md:gap-x-10 md:max-w-none md:justify-center";

function Hublot({ label, price }: { label: string; price: string }) {
  return (
    <li className="row-span-2 grid grid-cols-1 grid-rows-subgrid justify-items-center text-center">
      <span className="row-start-2 text-text-dark font-medium text-sm md:text-lg">{label}</span>
      <span className="@container relative row-start-1 self-end aspect-square w-full rounded-full border-4 border-primary bg-white">
        {/* Position absolue, pas h-full : Safari calcule mal une hauteur en % dans un aspect-square à bordure */}
        <span className="absolute inset-1 md:inset-1.5 flex items-center justify-center overflow-hidden rounded-full border-2 border-primary/30">
          <svg
            className="absolute inset-x-0 bottom-0 h-[38%] w-full text-primary"
            viewBox="0 0 200 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 22 C35 2 65 2 100 20 S165 38 200 16 V80 H0 Z" fill="currentColor" opacity="0.12" />
            <path d="M0 40 C40 24 70 52 105 38 S165 24 200 40 V80 H0 Z" fill="currentColor" opacity="0.14" />
          </svg>
          <strong className="relative font-titre text-[35cqw] font-semibold leading-none text-primary-dark whitespace-nowrap">
            {price}
          </strong>
        </span>
      </span>
    </li>
  );
}

/* Une colonne de la feuille de tarifs blanchisserie. */
function ColonneTarif({
  icon: Icon,
  titre,
  note,
  children,
}: {
  icon: LucideIcon;
  titre: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="p-6 lg:px-7">
      <div className="flex items-center gap-3 mb-2">
        <Icon className="text-primary" size={26} aria-hidden="true" />
        <h4 className="font-titre text-2xl font-semibold text-text-dark">{titre}</h4>
      </div>
      {children}
      {note && <p className="mt-4 text-sm text-text-light italic">{note}</p>}
    </div>
  );
}

/* Tableau à deux prix (plié / repassé), lignes identiques aux TarifRow. */
function TableauPlieRepasse({
  premiereColonne = "Article",
  lignes,
}: {
  premiereColonne?: string;
  lignes: readonly { key: string; label: ReactNode; plie: string; repasse: string | null }[];
}) {
  return (
    <table className="w-full">
      <thead>
        <tr className="text-sm text-text-light">
          <th scope="col" className="pb-2 text-left font-normal">
            <span className="sr-only">{premiereColonne}</span>
          </th>
          <th scope="col" className="pb-2 pl-3 text-right font-normal">Plié</th>
          <th scope="col" className="pb-2 pl-3 text-right font-normal">Repassé</th>
        </tr>
      </thead>
      <tbody>
        {lignes.map((l) => (
          <tr key={l.key} className="border-t border-secondary-dark">
            <th scope="row" className="py-3 text-left font-normal text-text-dark">
              {l.label}
            </th>
            <td className="py-3 pl-3 text-right font-semibold text-primary whitespace-nowrap">
              {l.plie}
            </td>
            <td className="py-3 pl-3 text-right font-semibold text-primary whitespace-nowrap">
              {l.repasse ?? (
                <span className="font-normal text-text-light" aria-label="Non proposé">
                  —
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const versLignes = (articles: readonly ArticleDouble[]) =>
  articles.map((a) => ({ key: a.label, label: a.label, plie: a.plie, repasse: a.repasse }));

export default function Tarifs() {
  const { laverie, literie, lingeMaison, vetements, forfaits } = BUSINESS.pricing;
  const lavages = laverie.filter((item) => item.label.startsWith("Lavage"));
  const autres = laverie.filter((item) => !item.label.startsWith("Lavage"));

  return (
    <section id="tarifs" className="py-16 md:py-20 bg-secondary relative">
      <Bulles variante={0} />
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <h2 className="font-titre text-4xl md:text-5xl font-semibold text-text-dark text-center mb-10">
          Nos tarifs
        </h2>

        {/* Laverie automatique : pas de carte, les hublots suffisent */}
        <TitreBloc
          icon={WashingMachine}
          titre="Laverie automatique"
          sousTitre="Machines grande capacité · Lessive incluse"
        />
        <ul className={`mt-8 mx-auto ${GRILLE_HUBLOTS}`}>
          {lavages.map((item) => (
            <Hublot key={item.label} label={item.label} price={item.price} />
          ))}
        </ul>
        <ul className="mt-8 text-center text-lg md:text-xl text-text-dark">
          {autres.map((item) => (
            <li key={item.label}>
              {item.label} : <strong className="font-semibold text-primary-dark">{item.price}</strong>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-sm text-text-light italic">
          Rapide et facile d&apos;utilisation · Linge propre et qui sent bon
        </p>

        {/* Blanchisserie : une seule feuille de tarifs, trois colonnes */}
        <div className="mt-16 md:mt-20">
          <TitreBloc
            icon={Truck}
            titre="Blanchisserie & Livraison"
            sousTitre="Tarifs à la pièce · Ramassage et livraison inclus dans un rayon de 10 km"
          />

          <div className="mt-8 bg-white rounded-xl shadow-sm grid max-w-xl mx-auto divide-y divide-secondary-dark lg:max-w-none lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
            <ColonneTarif icon={BedDouble} titre="Literie">
              <ul>
                {literie.map((item) => (
                  <TarifRow key={item.label} label={item.label} price={item.price} />
                ))}
              </ul>
            </ColonneTarif>

            <ColonneTarif icon={Bath} titre="Linge de maison">
              <TableauPlieRepasse lignes={versLignes(lingeMaison)} />
            </ColonneTarif>

            <ColonneTarif
              icon={Shirt}
              titre="Vêtements"
              note={
                <>
                  * Lavable en machine uniquement
                  <br />
                  Pour toute autre demande, sur devis.
                </>
              }
            >
              <TableauPlieRepasse lignes={versLignes(vetements)} />
            </ColonneTarif>
          </div>
        </div>

        {/* Forfaits panières — une seule mise en page, ordinateur et téléphone */}
        <div className="mt-16 md:mt-20">
          <TitreBloc
            icon={ShoppingBasket}
            titre="Forfaits panières"
            sousTitre="Votre linge du quotidien, pris en charge de A à Z · Lavage, séchage, pliage ou repassage"
          />
          <div className="mt-8 bg-white rounded-xl shadow-sm p-6 max-w-xl mx-auto">
            <TableauPlieRepasse
              premiereColonne="Formule"
              lignes={forfaits.map((f) => ({
                key: f.name,
                label: (
                  <>
                    {f.name}
                    <span className="block text-sm text-text-light">{f.poids}</span>
                  </>
                ),
                plie: f.plie,
                repasse: f.repasse,
              }))}
            />
            <p className="mt-4 text-sm text-text-light italic">
              Le linge est pesé à la prise en charge. Les forfaits concernent le linge courant.
              Articles délicats ou particuliers : sur devis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
