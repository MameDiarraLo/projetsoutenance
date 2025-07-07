

// "use client"

// import { useState } from "react"
// import { Link } from "react-router-dom"
// import { ArrowLeft } from "lucide-react"

// const navItems = [
//   { title: "Résumé", icon: "⚗️", path: "/chapitreacidebase" },
//   { title: "Expérience interactive", icon: "🎯", path: "/chapitreacidebase/experience" },
//   { title: "Quiz", icon: "🧠", path: "/chapitreacidebase/quiz" },
//   { title: "Exercices", icon: "📖", path: "/chapitreacidebase/coursacidebase" },
//   { title: "Paramètres", icon: "⚙️", path: "/parametres" },
// ]

// export default function ChapitreAcideBase() {
//   const [activeTab, setActiveTab] = useState("acidebase")

//   const acides = [
//     { label: "Citron", desc: "Acide citrique" },
//     { label: "Vinaigre", desc: "Acide acétique" },
//     { label: "Batterie", desc: "Acide sulfurique" },
//     { label: "Estomac", desc: "Acide chlorhydrique" },
//   ]

//   const bases = [
//     { label: "Savon", desc: "Hydroxyde de sodium" },
//     { label: "Bicarbonate", desc: "Bicarbonate de sodium" },
//     { label: "Ammoniaque", desc: "Hydroxyde d'ammonium" },
//     { label: "Lait de magnésie", desc: "Hydroxyde de magnésium" },
//   ]

//   const phColors = [
//     "bg-red-600",
//     "bg-red-500",
//     "bg-red-400",
//     "bg-orange-400",
//     "bg-orange-300",
//     "bg-yellow-300",
//     "bg-yellow-200",
//     "bg-green-200",
//     "bg-green-300",
//     "bg-green-400",
//     "bg-blue-400",
//     "bg-blue-500",
//     "bg-blue-600",
//     "bg-purple-600",
//     "bg-purple-700",
//   ]

//   return (
//     <>
//       {/* Flèche retour */}
//       <div className="max-w-7xl mx-auto px-6 pt-6">
//         <button
//           onClick={() => window.history.back()}
//           className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
//         >
//           <ArrowLeft size={24} />
//         </button>
//       </div>

//       {/* Onglets intégrés */}
//       <div className="max-w-7xl mx-auto px-6 pt-4">
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {navItems.map(({ title, icon, path }) => (
//             <Link
//               key={title}
//               to={path}
//               className="flex items-center gap-3 py-4 px-8 bg-white text-gray-700 font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 border border-gray-200"
//             >
//               <span className="text-2xl">{icon}</span>
//               <span>{title}</span>
//             </Link>
//           ))}
//         </div>
//       </div>

//       {/* Contenu principal */}
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8">
//         <div className="max-w-7xl mx-auto px-6 pb-8">
//           {activeTab === "acidebase" && (
//             <>
//               <header className="mb-16 text-center">
//                 <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 drop-shadow-lg">
//                   Résumé : Acides et Bases
//                 </h1>
//                 <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
//                   Comprendre les propriétés des acides et des bases, le pH et les indicateurs colorés
//                 </p>
//               </header>

//               <section className="grid lg:grid-cols-2 gap-12 mb-20">
//                 <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
//                   <h2 className="text-red-700 flex items-center gap-4 text-3xl font-bold mb-8">
//                     <span className="text-4xl">🔴</span> Les Acides
//                   </h2>
//                   <p className="text-gray-800 mb-8 leading-relaxed text-lg">
//                     Les acides sont des substances qui libèrent des ions H⁺ (protons) en solution aqueuse.
//                   </p>
//                   <h3 className="font-bold text-red-600 mb-4 text-xl">Propriétés :</h3>
//                   <ul className="list-disc list-inside text-lg space-y-3 text-gray-700">
//                     <li>Goût aigre (attention : ne jamais goûter !)</li>
//                     <li>Conduisent l'électricité</li>
//                     <li>Réagissent avec les métaux</li>
//                     <li>pH {"<"} 7</li>
//                   </ul>
//                 </div>

//                 <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
//                   <h2 className="text-blue-700 flex items-center gap-4 text-3xl font-bold mb-8">
//                     <span className="text-4xl">🔵</span> Les Bases
//                   </h2>
//                   <p className="text-gray-800 mb-8 leading-relaxed text-lg">
//                     Les bases sont des substances qui libèrent des ions OH⁻ (hydroxyde) en solution aqueuse.
//                   </p>
//                   <h3 className="font-bold text-blue-600 mb-4 text-xl">Propriétés :</h3>
//                   <ul className="list-disc list-inside text-lg space-y-3 text-gray-700">
//                     <li>Goût amer et texture savonneuse</li>
//                     <li>Conduisent l'électricité</li>
//                     <li>Neutralisent les acides</li>
//                     <li>pH {">"} 7</li>
//                   </ul>
//                 </div>
//               </section>

//               <section className="mb-20">
//                 <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-12">
//                   Exemples d'Acides et de Bases
//                 </h2>
//                 <div className="grid lg:grid-cols-2 gap-16">
//                   {/* Acides */}
//                   <div className="bg-white rounded-2xl shadow-xl p-8">
//                     <h3 className="text-3xl font-bold text-red-600 mb-10 text-center">Acides Courants</h3>
//                     <div className="grid grid-cols-2 gap-8">
//                       {acides.map(({ label, desc }) => (
//                         <div
//                           key={label}
//                           className="text-center rounded-xl bg-gradient-to-br from-red-100 to-red-200 p-8 shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer border border-red-200"
//                           aria-label={`${label} - ${desc}`}
//                         >
//                           <img
//                             src="/placeholder.svg?height=120&width=120"
//                             alt={`${label}`}
//                             className="mx-auto rounded-xl mb-6 w-32 h-32 object-contain shadow-md"
//                             loading="lazy"
//                           />
//                           <p className="text-xl font-bold text-red-700 mb-2">{label}</p>
//                           <p className="text-sm text-red-800 font-medium">{desc}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Bases */}
//                   <div className="bg-white rounded-2xl shadow-xl p-8">
//                     <h3 className="text-3xl font-bold text-blue-600 mb-10 text-center">Bases Courantes</h3>
//                     <div className="grid grid-cols-2 gap-8">
//                       {bases.map(({ label, desc }) => (
//                         <div
//                           key={label}
//                           className="text-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 p-8 shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer border border-blue-200"
//                           aria-label={`${label} - ${desc}`}
//                         >
//                           <img
//                             src="/placeholder.svg?height=120&width=120"
//                             alt={`${label}`}
//                             className="mx-auto rounded-xl mb-6 w-32 h-32 object-contain shadow-md"
//                             loading="lazy"
//                           />
//                           <p className="text-xl font-bold text-blue-700 mb-2">{label}</p>
//                           <p className="text-sm text-blue-800 font-medium">{desc}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               <section className="bg-white rounded-2xl shadow-2xl p-12 max-w-5xl mx-auto border border-gray-200">
//                 <h2 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
//                   L'Échelle de pH
//                 </h2>
//                 <p className="text-center mb-12 text-gray-700 max-w-2xl mx-auto text-xl leading-relaxed">
//                   Le pH mesure l'acidité ou la basicité d'une solution sur une échelle de 0 à 14.
//                 </p>
//                 <div className="flex h-20 rounded-xl overflow-hidden mb-8 shadow-lg border-2 border-gray-300">
//                   {phColors.map((color, i) => (
//                     <div
//                       key={i}
//                       className={`${color} flex-1 flex items-center justify-center text-white font-bold text-lg select-none hover:scale-105 transition-transform duration-200 cursor-pointer`}
//                       aria-label={`pH ${i}`}
//                     >
//                       {i}
//                     </div>
//                   ))}
//                 </div>
//                 <div className="flex justify-between text-lg font-bold max-w-lg mx-auto">
//                   <span className="text-red-600 bg-red-100 px-4 py-2 rounded-lg">ACIDE</span>
//                   <span className="text-green-600 bg-green-100 px-4 py-2 rounded-lg">NEUTRE</span>
//                   <span className="text-blue-600 bg-blue-100 px-4 py-2 rounded-lg">BASIQUE</span>
//                 </div>
//               </section>
//             </>
//           )}

//           {activeTab === "experience" && (
//             <div className="text-center text-gray-700 text-2xl py-32 bg-white rounded-2xl shadow-xl">
//               ⚡ Ici viendra l'Expérience interactive (à développer) ⚡
//             </div>
//           )}

//           {activeTab === "quiz" && (
//             <div className="text-center text-gray-700 text-2xl py-32 bg-white rounded-2xl shadow-xl">
//               🧩 Ici viendra le Quiz (à développer) 🧩
//             </div>
//           )}

//           {activeTab === "entrainement" && (
//             <div className="text-center text-gray-700 text-2xl py-32 bg-white rounded-2xl shadow-xl">
//               📚 Ici viendront les Exercices (à développer) 📚
//             </div>
//           )}

//           {activeTab === "parametres" && (
//             <div className="text-center text-gray-700 text-2xl py-32 bg-white rounded-2xl shadow-xl">
//               ⚙️ Ici viendront les Paramètres (à développer) ⚙️
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   )
// }

"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const navItems = [
  { title: "Résumé", icon: "⚗️", path: "/chapitreacidebase" },
  { title: "Expérience interactive", icon: "🎯", path: "/chapitreacidebase/experience" },
  { title: "Quiz", icon: "🧠", path: "/chapitreacidebase/quiz" },
  { title: "Exercices", icon: "📖", path: "/chapitreacidebase/coursacidebase" },
  { title: "Paramètres", icon: "⚙️", path: "/parametres" },
]

export default function ChapitreAcideBase() {
  const [activeTab, setActiveTab] = useState("acidebase")

  const acides = [
    { label: "Citron", desc: "Acide citrique", icon: "🍋" },
    { label: "Vinaigre", desc: "Acide acétique", icon: "🧴" },
    { label: "Batterie", desc: "Acide sulfurique", icon: "🔋" },
    { label: "Estomac", desc: "Acide chlorhydrique", icon: "🫃" },
  ]

  const bases = [
    { label: "Savon", desc: "Hydroxyde de sodium", icon: "🧼" },
    { label: "Bicarbonate", desc: "Bicarbonate de sodium", icon: "🥤" },
    { label: "Ammoniaque", desc: "Hydroxyde d'ammonium", icon: "🧽" },
    { label: "Lait de magnésie", desc: "Hydroxyde de magnésium", icon: "🥛" },
  ]

  const phColors = [
    "bg-red-600",
    "bg-red-500",
    "bg-red-400",
    "bg-orange-400",
    "bg-orange-300",
    "bg-yellow-300",
    "bg-yellow-200",
    "bg-green-200",
    "bg-green-300",
    "bg-green-400",
    "bg-blue-400",
    "bg-blue-500",
    "bg-blue-600",
    "bg-purple-600",
    "bg-purple-700",
  ]

  return (
    <>
      {/* Flèche retour */}
      <div className="max-w-6xl mx-auto px-4 pt-4">
        <button
          onClick={() => window.history.back()}
          className="p-2 bg-white text-gray-700 rounded-full shadow-md hover:shadow-lg hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Onglets intégrés */}
      <div className="max-w-6xl mx-auto px-4 pt-3">
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {navItems.map(({ title, icon, path }) => (
            <Link
              key={title}
              to={path}
              className="flex items-center gap-2 py-2 px-4 bg-white text-gray-700 font-semibold rounded-xl shadow-md hover:shadow-lg hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 border border-gray-200"
            >
              <span className="text-lg">{icon}</span>
              <span className="text-sm">{title}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Contenu principal */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-6">
        <div className="max-w-6xl mx-auto px-4 pb-6">
          {activeTab === "acidebase" && (
            <>
              <header className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 drop-shadow-lg">
                  Résumé : Acides et Bases
                </h1>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  Comprendre les propriétés des acides et des bases, le pH et les indicateurs colorés
                </p>
              </header>

              <section className="grid lg:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-red-700 flex items-center gap-3 text-2xl font-bold mb-6">
                    <span className="text-3xl">🔴</span> Les Acides
                  </h2>
                  <p className="text-gray-800 mb-6 leading-relaxed">
                    Les acides sont des substances qui libèrent des ions H⁺ (protons) en solution aqueuse.
                  </p>
                  <h3 className="font-bold text-red-600 mb-3 text-lg">Propriétés :</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Goût aigre (attention : ne jamais goûter !)</li>
                    <li>Conduisent l'électricité</li>
                    <li>Réagissent avec les métaux</li>
                    <li>pH {"<"} 7</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <h2 className="text-blue-700 flex items-center gap-3 text-2xl font-bold mb-6">
                    <span className="text-3xl">🔵</span> Les Bases
                  </h2>
                  <p className="text-gray-800 mb-6 leading-relaxed">
                    Les bases sont des substances qui libèrent des ions OH⁻ (hydroxyde) en solution aqueuse.
                  </p>
                  <h3 className="font-bold text-blue-600 mb-3 text-lg">Propriétés :</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Goût amer et texture savonneuse</li>
                    <li>Conduisent l'électricité</li>
                    <li>Neutralisent les acides</li>
                    <li>pH {">"} 7</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-8">
                  Exemples d'Acides et de Bases
                </h2>
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Acides */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-red-600 mb-6 text-center">Acides Courants</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {acides.map(({ label, desc, icon }) => (
                        <div
                          key={label}
                          className="text-center rounded-lg bg-gradient-to-br from-red-100 to-red-200 p-4 shadow-md hover:scale-105 transition-all duration-300 cursor-pointer border border-red-200"
                          aria-label={`${label} - ${desc}`}
                        >
                          <div className="text-4xl mb-3">{icon}</div>
                          <p className="text-lg font-bold text-red-700 mb-1">{label}</p>
                          <p className="text-xs text-red-800 font-medium">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bases */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">Bases Courantes</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {bases.map(({ label, desc, icon }) => (
                        <div
                          key={label}
                          className="text-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 p-4 shadow-md hover:scale-105 transition-all duration-300 cursor-pointer border border-blue-200"
                          aria-label={`${label} - ${desc}`}
                        >
                          <div className="text-4xl mb-3">{icon}</div>
                          <p className="text-lg font-bold text-blue-700 mb-1">{label}</p>
                          <p className="text-xs text-blue-800 font-medium">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-xl shadow-xl p-8 max-w-4xl mx-auto border border-gray-200">
                <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  L'Échelle de pH
                </h2>
                <p className="text-center mb-8 text-gray-700 max-w-2xl mx-auto text-lg leading-relaxed">
                  Le pH mesure l'acidité ou la basicité d'une solution sur une échelle de 0 à 14.
                </p>
                <div className="flex h-16 rounded-lg overflow-hidden mb-6 shadow-md border-2 border-gray-300">
                  {phColors.map((color, i) => (
                    <div
                      key={i}
                      className={`${color} flex-1 flex items-center justify-center text-white font-bold select-none hover:scale-105 transition-transform duration-200 cursor-pointer`}
                      aria-label={`pH ${i}`}
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-base font-bold max-w-md mx-auto">
                  <span className="text-red-600 bg-red-100 px-3 py-1 rounded-lg">ACIDE</span>
                  <span className="text-green-600 bg-green-100 px-3 py-1 rounded-lg">NEUTRE</span>
                  <span className="text-blue-600 bg-blue-100 px-3 py-1 rounded-lg">BASIQUE</span>
                </div>
              </section>
            </>
          )}

          {activeTab === "experience" && (
            <div className="text-center text-gray-700 text-xl py-20 bg-white rounded-xl shadow-lg">
              ⚡ Ici viendra l'Expérience interactive (à développer) ⚡
            </div>
          )}

          {activeTab === "quiz" && (
            <div className="text-center text-gray-700 text-xl py-20 bg-white rounded-xl shadow-lg">
              🧩 Ici viendra le Quiz (à développer) 🧩
            </div>
          )}

          {activeTab === "entrainement" && (
            <div className="text-center text-gray-700 text-xl py-20 bg-white rounded-xl shadow-lg">
              📚 Ici viendront les Exercices (à développer) 📚
            </div>
          )}

          {activeTab === "parametres" && (
            <div className="text-center text-gray-700 text-xl py-20 bg-white rounded-xl shadow-lg">
              ⚙️ Ici viendront les Paramètres (à développer) ⚙️
            </div>
          )}
        </div>
      </div>
    </>
  )
}
