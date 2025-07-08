// import React from "react";

// export default function Exercices() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 flex justify-center">
//       <div className="max-w-4xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-lg p-8">
//         <h1 className="text-4xl font-bold mb-8 text-center text-blue-700">Exercices de Chimie</h1>

//         <section className="mb-8">
//           <h2 className="text-2xl font-semibold mb-4">Exercice 1</h2>
//           <p>Recopie le texte ci-dessous et complète les phrases avec les mots ou groupes de mots suivants :</p>
//           <p className="italic mb-4">
//             solvant, solution, se dissout, la masse, la concentration, le sucre, saturée, la quantité de matière, soluté, l’eau, la dilution.
//           </p>
//           <ol className="list-decimal ml-6 space-y-2">
//             <li>La concentration molaire d’une solution est …………de soluté par litre de solution.</li>
//             <li>La concentration massique d’une solution est …………de…………par litre de solution.</li>
//             <li>Une solution …………est une solution pour laquelle le solvant ne peut plus dissoudre le soluté à une température donnée.</li>
//             <li>Le soluté est le corps qui…………dans le solvant.</li>
//             <li>Dans une solution aqueuse de sucre, le soluté est ………… le solvant est…………</li>
//             <li>Augmenter le volume du solvant d’une solution, c’est faire ………… ; dans ce cas…………de la solution diminue.</li>
//           </ol>
//         </section>

//         <section className="mb-8">
//           <h2 className="text-2xl font-semibold mb-4">Exercice 2</h2>
//           <p>A partir des affirmations suivantes, réponds par vrai ou faux.</p>
//           <ol className="list-decimal ml-6 space-y-2">
//             <li>Seuls les composés ioniques se dissolvent dans l’eau.</li>
//             <li>La solution de sucre n’est pas une solution électrolytique.</li>
//             <li>Toutes les solutions aqueuses conduisent le courant électrique.</li>
//             <li>Lorsque le solvant ne peut plus dissoudre un soluté, la solution est dite non saturée.</li>
//             <li>Une solution décimolaire est de concentration C = 10 mol/L.</li>
//           </ol>
//         </section>

//         <section className="mb-8">
//           <h2 className="text-2xl font-semibold mb-4">Exercice 3</h2>
//           <p>Recopie et complète en choisissant le mot ou groupe de mots qui convient.</p>
//           <ol className="list-decimal ml-6 space-y-2">
//             <li>L’eau est le constituant de toutes les solutions (hydraulique / aqueuse).</li>
//             <li>La dilution d’une solution est l’opération consistant à (diminuer / augmenter sa concentration).</li>
//             <li>La concentration massique d’une solution est la masse de (soluté / solvant) par litre de solution.</li>
//             <li>La solubilité est la masse (maximale / minimale) de soluté que l’on peut dissoudre dans un solvant à une température donnée.</li>
//           </ol>
//         </section>

//         <section className="mb-8">
//           <h2 className="text-2xl font-semibold mb-4">Application</h2>

//           <h3 className="text-xl font-semibold mb-2">Exercice 4</h3>
//           <p>Données : M(H) = 1 g.mol⁻¹, M(O) = 16 g.mol⁻¹, M(Na) = 23 g.mol⁻¹, M(Cl) = 35,5 g.mol⁻¹.</p>
//           <p>Pour préparer une solution de soude, on dissout 20g de pastilles de soude (NaOH) dans 400 mL d’eau pure. Calcule :</p>
//           <ul className="list-disc ml-6 space-y-1">
//             <li>4.1 La concentration massique de la solution</li>
//             <li>4.2 La quantité de matière du soluté</li>
//             <li>4.3 La concentration molaire volumique</li>
//           </ul>

//           <h3 className="text-xl font-semibold mt-6 mb-2">Exercice 5</h3>
//           <p>Données : M(Na) = 23 g.mol⁻¹ ; M(S) = 32 g.mol⁻¹ ; M(O) = 16 g.mol⁻¹</p>
//           <p>Une solution a été obtenue en dissolvant une masse m = 14,2 g de sulfate de sodium (Na₂SO₄) dans de l’eau et en complétant le volume à 500 mL.</p>
//           <ul className="list-disc ml-6 space-y-1">
//             <li>5.1 Calcule la concentration massique Cm de cette solution.</li>
//             <li>5.2 Calcule de deux façons différentes la concentration molaire C de cette solution.</li>
//           </ul>

//           <h3 className="text-xl font-semibold mt-6 mb-2">Exercice 6</h3>
//           <p>Données : M(Na) = 23 g.mol⁻¹, M(Cl) = 35,5 g.mol⁻¹ et M(O) = 16 g.mol⁻¹</p>
//           <ul className="list-disc ml-6 space-y-1">
//             <li>6.1 On prépare une solution de chlorure de sodium (NaCl) en dissolvant 58,5 g de ce composé dans l’eau pour obtenir 250 mL de solution. Calcule la concentration molaire de la solution obtenue.</li>
//             <li>6.2 Calcule la masse de cristaux d'hydroxyde de sodium NaOH nécessaire à la préparation de 250 mL de soude 0,5 molaire.</li>
//           </ul>

//           <h3 className="text-xl font-semibold mt-6 mb-2">Exercice 7</h3>
//           <p>Dans un volume V = 500 mL d’eau distillée, on dissout un volume V = 0,12 L de chlorure d’hydrogène (HCl). Le volume molaire est égal à 24 L.mol⁻¹.</p>
//           <ul className="list-disc ml-6 space-y-1">
//             <li>7.1 Calcule la concentration molaire de la solution obtenue.</li>
//             <li>7.2 Quelle est la quantité de matière de chlorure d’hydrogène contenue dans un prélèvement de 20 cm³ de cette solution.</li>
//           </ul>

//           <h3 className="text-xl font-semibold mt-6 mb-2">Exercice 8</h3>
//           <p>Une solution est obtenue par dissolution de 24 g d’un soluté dans 1,2 L d’eau pure. La dissolution se fait sans changement de volume.</p>
//           <ul className="list-disc ml-6 space-y-1">
//             <li>8.1 Calcule la concentration massique de la solution.</li>
//             <li>8.2 En déduire la masse molaire moléculaire M du soluté sachant que la concentration …</li>
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// }
import React from "react";

export default function Exercices() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6 flex justify-center">
      <div className="max-w-5xl w-full bg-white bg-opacity-95 backdrop-blur-md rounded-xl shadow-xl p-10">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-12">
          Exercices de Chimie
        </h1>

        {/* Exercice 1 */}
        <section className="mb-10 p-6 border-l-8 border-indigo-500 bg-indigo-50 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-4">Exercice 1</h2>
          <p className="mb-3 font-medium">Complète les phrases avec les mots suivants :</p>
          <p className="italic mb-4 text-indigo-600">
            solvant, solution, se dissout, la masse, la concentration, le sucre, saturée, la quantité de matière, soluté, l’eau, la dilution.
          </p>
          <ol className="list-decimal list-inside space-y-2 text-indigo-900 font-medium">
            <li>La concentration molaire d’une solution est …………de soluté par litre de solution.</li>
            <li>La concentration massique d’une solution est …………de…………par litre de solution.</li>
            <li>Une solution …………est une solution pour laquelle le solvant ne peut plus dissoudre le soluté à une température donnée.</li>
            <li>Le soluté est le corps qui…………dans le solvant.</li>
            <li>Dans une solution aqueuse de sucre, le soluté est ………… le solvant est…………</li>
            <li>Augmenter le volume du solvant d’une solution, c’est faire ………… ; dans ce cas…………de la solution diminue.</li>
          </ol>
        </section>

        {/* Exercice 2 */}
        <section className="mb-10 p-6 border-l-8 border-purple-500 bg-purple-50 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-purple-700 mb-4">Exercice 2</h2>
          <p className="mb-3 font-medium">Réponds par vrai ou faux aux affirmations suivantes :</p>
          <ol className="list-decimal list-inside space-y-2 text-purple-900 font-medium">
            <li>Seuls les composés ioniques se dissolvent dans l’eau.</li>
            <li>La solution de sucre n’est pas une solution électrolytique.</li>
            <li>Toutes les solutions aqueuses conduisent le courant électrique.</li>
            <li>Lorsque le solvant ne peut plus dissoudre un soluté, la solution est dite non saturée.</li>
            <li>Une solution décimolaire est de concentration C = 10 mol/L.</li>
          </ol>
        </section>

        {/* Exercice 3 */}
        <section className="mb-10 p-6 border-l-8 border-pink-500 bg-pink-50 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-pink-700 mb-4">Exercice 3</h2>
          <p className="mb-3 font-medium">Choisis le mot ou groupe de mots qui convient :</p>
          <ol className="list-decimal list-inside space-y-2 text-pink-900 font-medium">
            <li>L’eau est le constituant de toutes les solutions (hydraulique / aqueuse).</li>
            <li>La dilution d’une solution est l’opération consistant à (diminuer / augmenter sa concentration).</li>
            <li>La concentration massique d’une solution est la masse de (soluté / solvant) par litre de solution.</li>
            <li>La solubilité est la masse (maximale / minimale) de soluté que l’on peut dissoudre dans un solvant à une température donnée.</li>
          </ol>
        </section>

        {/* Application - Exercice 4 à 8 */}
        <section className="mb-10 p-6 border-l-8 border-green-500 bg-green-50 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-green-700 mb-6">Application</h2>

          <article className="mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-800">Exercice 4</h3>
            <p className="mb-2 font-medium">Données : M(H) = 1 g.mol⁻¹, M(O) = 16 g.mol⁻¹, M(Na) = 23 g.mol⁻¹, M(Cl) = 35,5 g.mol⁻¹.</p>
            <p className="mb-2">Pour préparer une solution de soude, on dissout 20g de pastilles de soude (NaOH) dans 400 mL d’eau pure. Calcule :</p>
            <ul className="list-disc ml-6 space-y-1 text-green-900 font-medium">
              <li>4.1 La concentration massique de la solution</li>
              <li>4.2 La quantité de matière du soluté</li>
              <li>4.3 La concentration molaire volumique</li>
            </ul>
          </article>

          <article className="mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-800">Exercice 5</h3>
            <p className="mb-2 font-medium">Données : M(Na) = 23 g.mol⁻¹ ; M(S) = 32 g.mol⁻¹ ; M(O) = 16 g.mol⁻¹</p>
            <p className="mb-2">Une solution a été obtenue en dissolvant une masse m = 14,2 g de sulfate de sodium (Na₂SO₄) dans de l’eau et en complétant le volume à 500 mL.</p>
            <ul className="list-disc ml-6 space-y-1 text-green-900 font-medium">
              <li>5.1 Calcule la concentration massique Cm de cette solution.</li>
              <li>5.2 Calcule de deux façons différentes la concentration molaire C de cette solution.</li>
            </ul>
          </article>

          <article className="mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-800">Exercice 6</h3>
            <p className="mb-2 font-medium">Données : M(Na) = 23 g.mol⁻¹, M(Cl) = 35,5 g.mol⁻¹ et M(O) = 16 g.mol⁻¹</p>
            <ul className="list-disc ml-6 space-y-1 text-green-900 font-medium">
              <li>6.1 On prépare une solution de chlorure de sodium (NaCl) en dissolvant 58,5 g de ce composé dans l’eau pour obtenir 250 mL de solution. Calcule la concentration molaire de la solution obtenue.</li>
              <li>6.2 Calcule la masse de cristaux d'hydroxyde de sodium NaOH nécessaire à la préparation de 250 mL de soude 0,5 molaire.</li>
            </ul>
          </article>

          <article className="mb-6">
            <h3 className="text-xl font-semibold mb-2 text-green-800">Exercice 7</h3>
            <p className="mb-2 font-medium">Dans un volume V = 500 mL d’eau distillée, on dissout un volume V = 0,12 L de chlorure d’hydrogène (HCl). Le volume molaire est égal à 24 L.mol⁻¹.</p>
            <ul className="list-disc ml-6 space-y-1 text-green-900 font-medium">
              <li>7.1 Calcule la concentration molaire de la solution obtenue.</li>
              <li>7.2 Quelle est la quantité de matière de chlorure d’hydrogène contenue dans un prélèvement de 20 cm³ de cette solution.</li>
            </ul>
          </article>

          <article>
            <h3 className="text-xl font-semibold mb-2 text-green-800">Exercice 8</h3>
            <p className="mb-2 font-medium">Une solution est obtenue par dissolution de 24 g d’un soluté dans 1,2 L d’eau pure. La dissolution se fait sans changement de volume.</p>
            <ul className="list-disc ml-6 space-y-1 text-green-900 font-medium">
              <li>8.1 Calcule la concentration massique de la solution.</li>
              <li>8.2 En déduire la masse molaire moléculaire M du soluté sachant que la concentration …</li>
            </ul>
          </article>
        </section>
      </div>
    </div>
  );
}
