// import React from 'react';
// export default function ChapitreMetaux() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100">
   
//       <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)]">
      

//         <main className="flex-1 p-8 overflow-y-auto scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-yellow-100 transition-all duration-300">
//           <div className="max-w-6xl mx-auto bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-xl p-10">
//             <header className="mb-16 text-center">
//               <h1 className="text-5xl font-extrabold text-yellow-900 mb-4 drop-shadow-md">
//                 Propriétés Chimiques des Métaux Usuels
//               </h1>
//               <p className="text-xl text-yellow-700 max-w-3xl mx-auto">
//                 Chapitre 3 - Chimie des matériaux
//               </p>
//             </header>

//             {/* Introduction */}
//             <section className="bg-yellow-100 rounded-xl border-l-8 border-yellow-400 p-8 shadow-inner mb-12">
//               <h2 className="text-2xl font-semibold text-yellow-800 mb-4">
//                 Introduction
//               </h2>
//               <p className="text-lg leading-relaxed text-yellow-900">
//                 Les métaux usuels comme le <strong>fer (Fe)</strong>,{" "}
//                 <strong>l'aluminium (Al)</strong>, <strong>le plomb (Pb)</strong>,{" "}
//                 <strong>le cuivre (Cu)</strong> et <strong>le zinc (Zn)</strong> sont
//                 largement utilisés en raison de leurs propriétés mécaniques et chimiques variées.
//                 Leur comportement chimique détermine leurs applications et leur durabilité.
//               </p>
//             </section>

//             {/* Caractère réducteur */}
//             <section className="mb-12">
//               <h2 className="text-3xl font-semibold text-yellow-800 mb-6 border-b-2 border-yellow-300 pb-2">
//                 1. Caractère réducteur des métaux
//               </h2>
//               <div className="bg-green-100 p-7 rounded-xl shadow-inner">
//                 <p className="text-lg mb-5 leading-relaxed text-green-900">
//                   Les métaux ont tendance à{" "}
//                   <strong>perdre des électrons</strong> pour former des cations (ions positifs).
//                   Cette propriété fait d'eux des <strong>agents réducteurs</strong>.
//                 </p>
//                 <div className="bg-white rounded-lg border-l-8 border-green-500 p-5 font-mono text-center text-lg select-text">
//                   M → M⁺ + e⁻
//                   <p className="text-sm mt-1 text-gray-600">
//                     Réaction générale d'oxydation d'un métal
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* Réactivité chimique */}
//             <section className="mb-12">
//               <h2 className="text-3xl font-semibold text-yellow-800 mb-6 border-b-2 border-yellow-300 pb-2">
//                 2. Réactivité chimique spécifique
//               </h2>
//               <div className="grid md:grid-cols-2 gap-8">
//                 {/* Métaux réactifs */}
//                 <div className="space-y-6">
//                   <div className="bg-red-100 p-6 rounded-xl border border-red-400 shadow-sm hover:shadow-md transition-shadow duration-300">
//                     <h3 className="font-bold text-red-700 mb-3 text-xl">🔴 Fer (Fe)</h3>
//                     <ul className="list-disc list-inside text-red-900 text-sm space-y-1">
//                       <li>Très réactif avec O₂ et H₂O</li>
//                       <li>Formation de rouille : 4Fe + 3O₂ + 6H₂O → 4Fe(OH)₃</li>
//                       <li>Réagit avec les acides : Fe + 2HCl → FeCl₂ + H₂</li>
//                     </ul>
//                   </div>

//                   <div className="bg-gray-100 p-6 rounded-xl border border-gray-400 shadow-sm hover:shadow-md transition-shadow duration-300">
//                     <h3 className="font-bold text-gray-700 mb-3 text-xl">⚪ Aluminium (Al)</h3>
//                     <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
//                       <li>Forme Al₂O₃ (couche protectrice)</li>
//                       <li>Passivation naturelle</li>
//                       <li>Résistant à la corrosion atmosphérique</li>
//                     </ul>
//                   </div>
//                 </div>

//                 {/* Métaux moins réactifs */}
//                 <div className="space-y-6">
//                   <div className="bg-orange-100 p-6 rounded-xl border border-orange-400 shadow-sm hover:shadow-md transition-shadow duration-300">
//                     <h3 className="font-bold text-orange-700 mb-3 text-xl">🟠 Cuivre (Cu)</h3>
//                     <ul className="list-disc list-inside text-orange-900 text-sm space-y-1">
//                       <li>Oxydation lente à l'air</li>
//                       <li>Formation de vert-de-gris (patine)</li>
//                       <li>Excellent conducteur électrique</li>
//                     </ul>
//                   </div>

//                   <div className="bg-yellow-100 p-6 rounded-xl border border-yellow-400 shadow-sm hover:shadow-md transition-shadow duration-300">
//                     <h3 className="font-bold text-yellow-700 mb-3 text-xl">🟡 Plomb (Pb)</h3>
//                     <ul className="list-disc list-inside text-yellow-900 text-sm space-y-1">
//                       <li>Très peu réactif</li>
//                       <li>Résiste aux acides dilués</li>
//                       <li>Toxique (usage limité)</li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }


"use client"

import { Link } from "react-router-dom"
import { FlaskConical, Target, Brain, BookOpen, Settings, ArrowLeft } from "lucide-react"

const navItems = [
  {
    title: "Résumé",
    icon: <FlaskConical size={24} />,
    path: "/chapitreMetaux",
  },
  {
    title: "Expérience interactive",
    icon: <Target size={24} />,
    path: "/chapitreMetaux/exeperiencemetuax",
  },
  {
    title: "Quiz",
    icon: <Brain size={24} />,
    path: "/chapitreMetaux/quizMeatauxusuel",
  },
  {
    title: "Exercices",
    icon: <BookOpen size={24} />,
    path: "/chapitreMetaux/courmetaux",
  },
  {
    title: "Paramètres",
    icon: <Settings size={24} />,
    path: "/parametres",
  },
]

export default function ChapitreMetaux() {
  return (
    <>
      {/* Flèche retour */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => window.history.back()}
          className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-yellow-600 hover:bg-yellow-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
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
              className="flex items-center gap-3 py-4 px-8 bg-white text-gray-700 font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:text-yellow-600 hover:bg-yellow-50 transition-all duration-300 transform hover:scale-105 border border-gray-200"
            >
              {icon}
              <span>{title}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Contenu principal */}
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 py-8">
        <div className="max-w-7xl mx-auto px-6 pb-8">
          <header className="mb-16 text-center">
            <h1 className="text-6xl font-extrabold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-6 drop-shadow-lg">
              Propriétés Chimiques des Métaux Usuels
            </h1>
            <p className="text-xl text-yellow-700 max-w-4xl mx-auto leading-relaxed">
              Chapitre 3 - Chimie des matériaux
            </p>
          </header>

          {/* Introduction */}
          <section className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl border-l-8 border-yellow-400 p-10 shadow-xl mb-16">
            <h2 className="text-3xl font-bold text-yellow-800 mb-6 flex items-center gap-3">
              <span className="text-4xl">📖</span>
              Introduction
            </h2>
            <p className="text-lg leading-relaxed text-yellow-900">
              Les métaux usuels comme le <strong className="text-red-600">fer (Fe)</strong>,{" "}
              <strong className="text-gray-600">l'aluminium (Al)</strong>,{" "}
              <strong className="text-yellow-600">le plomb (Pb)</strong>,{" "}
              <strong className="text-orange-600">le cuivre (Cu)</strong> et{" "}
              <strong className="text-blue-600">le zinc (Zn)</strong> sont largement utilisés en raison de leurs
              propriétés mécaniques et chimiques variées. Leur comportement chimique détermine leurs applications et
              leur durabilité.
            </p>
          </section>

          {/* Caractère réducteur */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-8 text-center">
              1. Caractère réducteur des métaux
            </h2>
            <div className="bg-white rounded-2xl shadow-2xl p-10 border border-green-200">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl border border-green-200">
                <p className="text-lg mb-8 leading-relaxed text-green-900">
                  Les métaux ont tendance à <strong className="text-green-700">perdre des électrons</strong> pour former
                  des cations (ions positifs). Cette propriété fait d'eux des{" "}
                  <strong className="text-green-700">agents réducteurs</strong>.
                </p>
                <div className="bg-white rounded-xl border-l-8 border-green-500 p-8 font-mono text-center text-2xl shadow-lg">
                  <div className="text-green-700 font-bold">M → M⁺ + e⁻</div>
                  <p className="text-sm mt-3 text-gray-600 font-sans">Réaction générale d'oxydation d'un métal</p>
                </div>
              </div>
            </div>
          </section>

          {/* Réactivité chimique */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-12 text-center">
              2. Réactivité chimique spécifique
            </h2>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Métaux réactifs */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-red-600 text-center mb-6">Métaux Réactifs</h3>

                <div className="bg-gradient-to-br from-red-100 to-red-200 p-8 rounded-2xl border-2 border-red-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <h4 className="font-bold text-red-700 mb-4 text-2xl flex items-center gap-3">
                    <span className="text-3xl">🔴</span> Fer (Fe)
                  </h4>
                  <ul className="list-disc list-inside text-red-900 text-lg space-y-3">
                    <li>Très réactif avec O₂ et H₂O</li>
                    <li>Formation de rouille : 4Fe + 3O₂ + 6H₂O → 4Fe(OH)₃</li>
                    <li>Réagit avec les acides : Fe + 2HCl → FeCl₂ + H₂</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-8 rounded-2xl border-2 border-gray-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <h4 className="font-bold text-gray-700 mb-4 text-2xl flex items-center gap-3">
                    <span className="text-3xl">⚪</span> Aluminium (Al)
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 text-lg space-y-3">
                    <li>Forme Al₂O₃ (couche protectrice)</li>
                    <li>Passivation naturelle</li>
                    <li>Résistant à la corrosion atmosphérique</li>
                  </ul>
                </div>
              </div>

              {/* Métaux moins réactifs */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-orange-600 text-center mb-6">Métaux Moins Réactifs</h3>

                <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-8 rounded-2xl border-2 border-orange-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <h4 className="font-bold text-orange-700 mb-4 text-2xl flex items-center gap-3">
                    <span className="text-3xl">🟠</span> Cuivre (Cu)
                  </h4>
                  <ul className="list-disc list-inside text-orange-900 text-lg space-y-3">
                    <li>Oxydation lente à l'air</li>
                    <li>Formation de vert-de-gris (patine)</li>
                    <li>Excellent conducteur électrique</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-8 rounded-2xl border-2 border-yellow-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <h4 className="font-bold text-yellow-700 mb-4 text-2xl flex items-center gap-3">
                    <span className="text-3xl">🟡</span> Plomb (Pb)
                  </h4>
                  <ul className="list-disc list-inside text-yellow-900 text-lg space-y-3">
                    <li>Très peu réactif</li>
                    <li>Résiste aux acides dilués</li>
                    <li>Toxique (usage limité)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section bonus - Tableau de réactivité */}
          <section className="bg-white rounded-2xl shadow-2xl p-12 border border-gray-200">
            <h2 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Échelle de Réactivité des Métaux
            </h2>
            <div className="flex flex-col gap-4 max-w-3xl mx-auto">
              <div className="flex items-center justify-between bg-gradient-to-r from-red-100 to-red-200 p-4 rounded-xl border border-red-300">
                <span className="font-bold text-red-700 text-lg">Plus réactif</span>
                <span className="text-2xl">⬆️</span>
              </div>
              {["Zinc (Zn)", "Fer (Fe)", "Plomb (Pb)", "Cuivre (Cu)", "Argent (Ag)"].map((metal, index) => (
                <div
                  key={metal}
                  className={`flex items-center justify-center p-4 rounded-xl border-2 font-semibold text-lg transition-all duration-300 hover:scale-105 ${
                    index === 0
                      ? "bg-red-50 border-red-300 text-red-700"
                      : index === 1
                        ? "bg-orange-50 border-orange-300 text-orange-700"
                        : index === 2
                          ? "bg-yellow-50 border-yellow-300 text-yellow-700"
                          : index === 3
                            ? "bg-green-50 border-green-300 text-green-700"
                            : "bg-blue-50 border-blue-300 text-blue-700"
                  }`}
                >
                  {metal}
                </div>
              ))}
              <div className="flex items-center justify-between bg-gradient-to-r from-blue-100 to-blue-200 p-4 rounded-xl border border-blue-300">
                <span className="font-bold text-blue-700 text-lg">Moins réactif</span>
                <span className="text-2xl">⬇️</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
