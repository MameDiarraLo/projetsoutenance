// import React from 'react';

// export default function ChapitreSolutionAqueuse() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 via-green-50 to-white">
 
//       <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)]">
      
//         <main className="flex-1 p-8 overflow-y-auto scrollbar-thin scrollbar-thumb-green-400 scrollbar-track-green-100 transition-all duration-300">
//           <div className="max-w-6xl mx-auto bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-xl p-10">
//             <header className="mb-12 text-center">
//               <h1 className="text-4xl font-bold text-gray-800 mb-4 drop-shadow-sm">
//                 Résumé : Les Solutions Aqueuses
//               </h1>
//               <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//                 Comprendre la dissolution, la solubilité, la concentration, la dilution et leur importance dans la vie courante.
//               </p>
//             </header>

//             {/* Notion de solution */}
//             <section className="mb-12">
//               <div className="bg-green-100 border-l-4 border-green-400 p-6 rounded-xl shadow">
//                 <h2 className="text-2xl font-semibold text-green-800 mb-4">1. Notion de solution</h2>
//                 <p className="text-gray-700 leading-relaxed">
//                   Une <strong>solution aqueuse</strong> est un mélange homogène obtenu en dissolvant un <strong>soluté</strong> (sel, sucre, alcool...) dans un <strong>solvant</strong> (souvent l’eau).
//                   La substance dissoute ne disparaît pas mais se disperse. Il existe une limite à la dissolution : on parle de <strong>solution saturée</strong> quand plus rien ne peut se dissoudre.
//                 </p>
//               </div>
//             </section>

//             {/* Concentration */}
//             <section className="mb-12">
//               <div className="bg-green-50 border border-green-300 p-6 rounded-xl shadow">
//                 <h2 className="text-2xl font-semibold text-green-800 mb-4">2. Concentration d’une solution</h2>
//                 <ul className="text-gray-700 list-disc pl-5 space-y-2">
//                   <li><strong>Concentration massique (Cm)</strong> : Cm = m / V (en g/L)</li>
//                   <li><strong>Concentration molaire (C)</strong> : C = n / V (en mol/L)</li>
//                   <li>Relation : Cm = C × M (M est la masse molaire du soluté)</li>
//                 </ul>
//               </div>
//             </section>

//             {/* Dilution */}
//             <section className="mb-12">
//               <div className="bg-white border border-green-200 p-6 rounded-xl shadow">
//                 <h2 className="text-2xl font-semibold text-green-800 mb-4">3. Dilution</h2>
//                 <p className="text-gray-700">
//                   La dilution est une opération qui consiste à <strong>diminuer la concentration</strong> d'une solution en y ajoutant du solvant (souvent de l'eau).
//                   La quantité de matière reste inchangée :
//                 </p>
//                 <p className="mt-2 font-mono bg-green-100 inline-block px-3 py-1 rounded">Ci × Vi = Cf × Vf</p>
//               </div>
//             </section>

//             {/* Préparation de solution */}
//             <section className="mb-12">
//               <div className="bg-green-100 border-l-4 border-green-400 p-6 rounded-xl shadow">
//                 <h2 className="text-2xl font-semibold text-green-800 mb-4">4. Préparation d’une solution</h2>
//                 <ul className="list-disc text-gray-700 pl-5 space-y-2">
//                   <li><strong>Par dissolution</strong> : on pèse la masse de soluté nécessaire, on la dissout dans une fiole jaugée avec de l’eau distillée.</li>
//                   <li><strong>Par dilution</strong> : on prélève un volume de solution mère pour le diluer jusqu’au volume final désiré.</li>
//                 </ul>
//               </div>
//             </section>

//             {/* Pollution de l’eau */}
//             <section className="mb-12">
//               <div className="bg-red-50 border border-red-200 p-6 rounded-xl shadow">
//                 <h2 className="text-2xl font-semibold text-red-700 mb-4">5. Pollution de l’eau</h2>
//                 <p className="text-gray-700 leading-relaxed">
//                   L’eau est un puissant solvant naturel. Elle peut aussi dissoudre des substances polluantes :
//                 </p>
//                 <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-700">
//                   <li>Déchets industriels : métaux lourds, solvants, hydrocarbures...</li>
//                   <li>Produits agricoles : engrais, pesticides</li>
//                   <li>Détergents et eaux usées domestiques</li>
//                 </ul>
//                 <p className="mt-4">
//                   Cette pollution impacte l’environnement : asphyxie des milieux aquatiques, maladies, contamination des nappes phréatiques.
//                 </p>
//               </div>
//             </section>

//             {/* Sécurité et utilisation */}
//             <section className="mb-8">
//               <div className="bg-yellow-50 border-l-4 border-yellow-300 p-6 rounded-xl shadow">
//                 <h2 className="text-2xl font-semibold text-yellow-800 mb-4">6. Sécurité et bonnes pratiques</h2>
//                 <ul className="list-disc pl-5 text-gray-700 space-y-2">
//                   <li>Port de lunettes lors du chauffage</li>
//                   <li>Utiliser de petites quantités</li>
//                   <li>Manipuler la verrerie avec précaution</li>
//                 </ul>
//               </div>
//             </section>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }



"use client"

import { FlaskConical, Target, Brain, BookOpen, Settings, ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"

const navItems = [
  { title: "Résumé", icon: <FlaskConical size={24} />, path: "/chapitreAqueuse" },
  { title: "Expérience interactive", icon: <Target size={24} />, path: "/chapitreacidebase/experience" },
  { title: "Quiz", icon: <Brain size={24} />, path: "/chapitreAqueuse/quizAqueuse" },
  { title: "Exercices", icon: <BookOpen size={24} />, path: "/chapitreacidebase/coursacidebase" },
  { title: "Paramètres", icon: <Settings size={24} />, path: "/parametres" },
]

export default function ChapitreSolutionAqueuse() {
  return (
    <>
      {/* Flèche retour */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => window.history.back()}
          className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-cyan-600 hover:bg-cyan-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {/* Onglets intégrés */}
      <div className="max-w-7xl mx-auto px-6 pt-4">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {navItems.map(({ title, icon, path }) => (
            <Link
              key={title}
              to={path}
              className="flex items-center gap-3 py-4 px-8 bg-white text-gray-700 font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:text-cyan-600 hover:bg-cyan-50 transition-all duration-300 transform hover:scale-105 border border-gray-200"
            >
              {icon}
              <span>{title}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Contenu principal */}
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 py-8">
        <div className="max-w-7xl mx-auto px-6 pb-8">
          <header className="mb-16 text-center">
            <h1 className="text-6xl font-extrabold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-6 drop-shadow-lg">
              Résumé : Les Solutions Aqueuses
            </h1>
            <p className="text-xl text-cyan-700 max-w-4xl mx-auto leading-relaxed">
              Comprendre la dissolution, la solubilité, la concentration, la dilution et leur importance dans la vie
              courante.
            </p>
          </header>

          {/* 1. Notion de solution */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-cyan-200">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
                <span className="text-4xl">💧</span>
                1. Notion de solution
              </h2>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-xl border border-cyan-200">
                <p className="text-lg leading-relaxed text-cyan-900 mb-6">
                  Une solution aqueuse est un <strong className="text-cyan-700">mélange homogène</strong> obtenu en
                  dissolvant un soluté (sel, sucre, alcool...) dans un solvant (souvent l'eau).
                </p>
                <p className="text-lg leading-relaxed text-cyan-900">
                  La substance dissoute ne disparaît pas mais se disperse. Il existe une limite à la dissolution : on
                  parle de <strong className="text-cyan-700">solution saturée</strong> quand plus rien ne peut se
                  dissoudre.
                </p>
              </div>
            </div>
          </section>

          {/* 2. Concentration */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-green-200">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
                <span className="text-4xl">⚗️</span>
                2. Concentration d'une solution
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl border border-green-200">
                  <h3 className="text-2xl font-bold text-green-700 mb-4">Concentration massique</h3>
                  <div className="bg-white rounded-lg p-6 font-mono text-center text-xl shadow-lg border border-green-300">
                    <div className="text-green-700 font-bold">Cm = m / V</div>
                    <p className="text-sm mt-2 text-gray-600 font-sans">(en g/L)</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl border border-green-200">
                  <h3 className="text-2xl font-bold text-green-700 mb-4">Concentration molaire</h3>
                  <div className="bg-white rounded-lg p-6 font-mono text-center text-xl shadow-lg border border-green-300">
                    <div className="text-green-700 font-bold">C = n / V</div>
                    <p className="text-sm mt-2 text-gray-600 font-sans">(en mol/L)</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 bg-gradient-to-r from-emerald-100 to-green-100 p-6 rounded-xl border border-emerald-300">
                <h3 className="text-xl font-bold text-emerald-700 mb-3">Relation importante :</h3>
                <div className="bg-white rounded-lg p-4 font-mono text-center text-lg shadow-md">
                  <span className="text-emerald-700 font-bold">Cm = C × M</span>
                  <p className="text-sm mt-2 text-gray-600 font-sans">(M est la masse molaire du soluté)</p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Dilution */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-purple-200">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
                <span className="text-4xl">🧪</span>
                3. Dilution
              </h2>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl border border-purple-200">
                <p className="text-lg leading-relaxed text-purple-900 mb-6">
                  La dilution est une opération qui consiste à{" "}
                  <strong className="text-purple-700">diminuer la concentration</strong>
                  d'une solution en y ajoutant du solvant (souvent de l'eau).
                </p>
                <p className="text-lg leading-relaxed text-purple-900 mb-6">La quantité de matière reste inchangée :</p>
                <div className="bg-white rounded-xl p-8 font-mono text-center text-3xl shadow-lg border-2 border-purple-300">
                  <div className="text-purple-700 font-bold">Ci × Vi = Cf × Vf</div>
                  <p className="text-sm mt-3 text-gray-600 font-sans">Formule de dilution</p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Préparation de solution */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-orange-200">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
                <span className="text-4xl">🔬</span>
                4. Préparation d'une solution
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-xl border border-orange-200">
                  <h3 className="text-2xl font-bold text-orange-700 mb-4 flex items-center gap-2">
                    <span className="text-2xl">⚖️</span>
                    Par dissolution
                  </h3>
                  <p className="text-lg text-orange-900 leading-relaxed">
                    On pèse la masse de soluté nécessaire, on la dissout dans une fiole jaugée avec de l'eau distillée.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-xl border border-red-200">
                  <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
                    <span className="text-2xl">💉</span>
                    Par dilution
                  </h3>
                  <p className="text-lg text-red-900 leading-relaxed">
                    On prélève un volume de solution mère pour le diluer jusqu'au volume final désiré.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Pollution de l'eau */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-red-300">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
                <span className="text-4xl">⚠️</span>
                5. Pollution de l'eau
              </h2>
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-xl border border-red-200">
                <p className="text-lg leading-relaxed text-red-900 mb-6">
                  L'eau est un puissant solvant naturel. Elle peut aussi dissoudre des substances polluantes :
                </p>
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-white p-6 rounded-xl shadow-md border border-red-200">
                    <h4 className="font-bold text-red-700 mb-3 text-lg">🏭 Déchets industriels</h4>
                    <p className="text-red-800 text-sm">Métaux lourds, solvants, hydrocarbures...</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border border-red-200">
                    <h4 className="font-bold text-red-700 mb-3 text-lg">🌾 Produits agricoles</h4>
                    <p className="text-red-800 text-sm">Engrais, pesticides</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border border-red-200">
                    <h4 className="font-bold text-red-700 mb-3 text-lg">🏠 Eaux usées domestiques</h4>
                    <p className="text-red-800 text-sm">Détergents et autres produits</p>
                  </div>
                </div>
                <div className="bg-red-100 p-6 rounded-xl border-l-4 border-red-500">
                  <p className="text-lg text-red-900 font-semibold">
                    Cette pollution impacte l'environnement : asphyxie des milieux aquatiques, maladies, contamination
                    des nappes phréatiques.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Sécurité et bonnes pratiques */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-yellow-200">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
                <span className="text-4xl">🛡️</span>
                6. Sécurité et bonnes pratiques
              </h2>
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-xl border border-yellow-200">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-300 text-center">
                    <div className="text-4xl mb-4">🥽</div>
                    <h4 className="font-bold text-yellow-700 mb-2">Protection oculaire</h4>
                    <p className="text-yellow-800 text-sm">Port de lunettes lors du chauffage</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-300 text-center">
                    <div className="text-4xl mb-4">⚗️</div>
                    <h4 className="font-bold text-yellow-700 mb-2">Quantités</h4>
                    <p className="text-yellow-800 text-sm">Utiliser de petites quantités</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-300 text-center">
                    <div className="text-4xl mb-4">🧪</div>
                    <h4 className="font-bold text-yellow-700 mb-2">Verrerie</h4>
                    <p className="text-yellow-800 text-sm">Manipuler avec précaution</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
