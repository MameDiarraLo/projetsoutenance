

import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ExercicesPage() {
  const navigate = useNavigate();

  return (
        <div className="min-h-screen bg-gray-50 relative flex justify-center px-4">
      {/* Bouton Retour */}
            <button
        onClick={() => navigate('/chapitreacidebase')}
        className="fixed top-20 left-6 z-50 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
      >
        ← Retour
      </button>


      {/* Contenu principal */}
      <div className="max-w-4xl w-full mt-28 mb-10 bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-900">
          Exercices Acide-Base
        </h1>

        {/* Exercice 8 */}
        <section className="mb-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-700">
            Exercice 8 : (Exercice 1 du BFEM 2007)
          </h2>
          <p className="mb-3">
            On dispose au laboratoire de quatre flacons notés A, B, C et D contenant des solutions aqueuses différentes. Ces solutions sont, dans un ordre quelconque, une solution d’acide chlorhydrique, une solution d’hydroxyde de sodium, une solution de chlorure de sodium et une solution de nitrate de potassium.
          </p>
          <p className="mb-3">
            Les étiquettes des flacons étant perdues. Le laborantin se propose de réaliser des tests afin d’identifier la solution contenue dans chaque flacon. Il fait un prélèvement de chaque solution, y ajoute quelques gouttes de bleu de bromothymol (BBT) et note la couleur obtenue. Les résultats sont consignés dans le tableau ci-dessous :
          </p>
          <table className="w-full text-left border-collapse mb-4">
            <thead>
              <tr className="bg-indigo-100">
                <th className="border p-2">Solution</th>
                <th className="border p-2">Solution du flacon A</th>
                <th className="border p-2">Solution du flacon B</th>
                <th className="border p-2">Solution du flacon C</th>
                <th className="border p-2">Solution du flacon D</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2 font-semibold">Couleur en présence de BBT</td>
                <td className="border p-2">Verte</td>
                <td className="border p-2">Jaune</td>
                <td className="border p-2">Bleue</td>
                <td className="border p-2">Verte</td>
              </tr>
            </tbody>
          </table>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Précise les solutions contenues dans les flacons B et C.</li>
            <li>Le test au BBT est-il suffisant pour identifier la solution contenue dans chaque flacon ?</li>
            <li>
              On mélange 50 mL de la solution d’acide chlorhydrique de concentration molaire 0,05 mol.L-1 avec 10 mL de la solution d’hydroxyde de sodium de concentration molaire 0,25 mol.L-1 et quelques gouttes de BBT. Compare les quantités de matière (nombre de moles) d’acide et de base mises en jeu. En déduire la teinte prise par le BBT dans ce mélange.
            </li>
          </ol>
        </section>

        {/* Exercice 9 */}
        <section className="mb-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-700">
            Exercice 9 : (Exercice 1 du BFEM 2008)
          </h2>
          <p>
            Pour préparer une solution S d’hydroxyde de sodium (Na⁺ + OH⁻) de concentration molaire Cb = 5.10⁻² mol.L⁻¹, on pèse une masse m d’hydroxyde de sodium que l’on fait dissoudre dans un volume V = 1200 mL d’eau pure. On considère que la dissolution a lieu sans variation de volume.
          </p>
          <ol className="list-decimal list-inside space-y-2 mt-4 text-gray-700">
            <li>
              Calcule la concentration massique de la solution S. En déduire la valeur de la masse m.
            </li>
            <li>
              On divise la solution S en trois parties A, B et C de volumes V<sub>A</sub> = 400 mL, V<sub>B</sub> = 300 mL et V<sub>C</sub> = 500 mL.
              <ol className="list-decimal list-inside ml-6 mt-2 space-y-2">
                <li>Détermine la quantité de matière d’hydroxyde de sodium présente dans chaque partie.</li>
                <li>
                  Dans chaque partie on ajoute 0,02 mol de la solution d’acide chlorhydrique.
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>Précise, avec justification à l’appui, le caractère acide, basique ou neutre de chacun des mélanges obtenus.</li>
                    <li>Propose un test simple permettant de vérifier le caractère acide, basique ou neutre de ces mélanges.</li>
                  </ul>
                </li>
              </ol>
            </li>
          </ol>
        </section>

        {/* Exercice 10 */}
        <section className="mb-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-700">
            Exercice 10
          </h2>
          <p>
            Données : M (Na) = 23 g/mol ; M (O) = 16 g/mol ; M (H) = 1 g/mol
          </p>
          <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-700">
            <li>
              On dissout 20 g d’hydroxyde de sodium (NaOH) dans de l’eau pure pour obtenir 400 mL de solution (S1). Calcule la concentration molaire volumique (molarité) de la solution S1.
            </li>
            <li>
              On neutralise la solution S1 par une solution décimolaire d’acide chlorhydrique (S2). Calcule le volume d’acide qu’il faut ajouter pour avoir l’équivalence.
            </li>
          </ol>
        </section>

        {/* Exercice 11 */}
        <section className="mb-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-700">
            Exercice 11
          </h2>
          <p>
            On donne : M (Na) = 23 g/mol ; M (O) = 16 g/mol ; M (H) = 1 g/mol et V<sub>m</sub> = 22,4 L/mol.
          </p>
          <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-700">
            <li>
              Au cours d’une séance de TP au laboratoire, on dissout 5,6 L de gaz chlorhydrique HCl (volume mesuré dans les CNTP) dans 500 mL d’eau pure. La dissolution se fait sans variation de volume. Calcule la concentration de la solution.
            </li>
            <li>
              On prélève ensuite 20 mL de cette solution que l’on verse dans un bécher et on y ajoute quelques gouttes de BBT. Quelle couleur obtient-on ?
            </li>
            <li>
              A l’aide d’une burette, on dose cette solution par une solution d’hydroxyde de sodium (Na⁺ + OH⁻) et on constate que le mélange change de couleur lorsqu’on verse 10 mL de la solution basique dans le bécher.
              <ol className="list-decimal list-inside ml-6 mt-2 space-y-2">
                <li>Quelle est cette nouvelle couleur ?</li>
                <li>Fais le schéma du dispositif expérimental.</li>
                <li>Ecris l’équation bilan de la réaction chimique produite.</li>
                <li>Détermine la molarité de la solution d’hydroxyde de sodium utilisée.</li>
              </ol>
            </li>
          </ol>
        </section>

        {/* Exercice 12 */}
        <section className="mb-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-700">
            Exercice 12
          </h2>
          <p>
            On dose 15 mL d’une solution d’acide chlorhydrique par une solution d’hydroxyde de sodium de concentration molaire volumique Cb=1,5 mol.L⁻¹ en présence de BBT.
          </p>
          <ol className="list-decimal list-inside mt-4 space-y-2 text-gray-700">
            <li>Quelle solution met-on d’habitude dans la burette ?</li>
            <li>Comment appelle-t-on ce dosage ? Justifie votre réponse.</li>
            <li>Donne la couleur de la solution contenue dans le bécher au début et à la fin du dosage.</li>
            <li>
              Le volume de base nécessaire pour atteindre le point d’équivalence est de 21 mL.
              <ol className="list-decimal list-inside ml-6 mt-2 space-y-2">
                <li>Calcule la concentration molaire 𝐶𝑎 de la solution acide puis en déduire sa concentration massique.</li>
                <li>Calcule la masse de sel formé.</li>
              </ol>
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
