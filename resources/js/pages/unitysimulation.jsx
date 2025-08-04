

// "use client"

// import { useState, useEffect } from "react"
// import AjouterFavorisButton from "../composants/boutonfavoris"
// import useTrackVisitor from "../pages/visiteur"
// import { ArrowLeft } from "lucide-react"

// export default function UnitySimulationPage() {
//   useTrackVisitor("/unitysimulation")

//   const [openPanel, setOpenPanel] = useState(null)
//   const [isConnected, setIsConnected] = useState(false)

//   useEffect(() => {
//     const token = localStorage.getItem("token")
//     setIsConnected(!!token) // true si token existe
//   }, [])

//   const togglePanel = (id) => {
//     setOpenPanel(openPanel === id ? null : id)
//   }

//   const consignes = [
//     "Les burettes au-dessus des béchers contiennent du Bleu de Bromothymol (BBT).",
//     "Les béchers contiennent respectivement : acide chlorhydrique (HCl), hydroxyde de sodium (NaOH) et eau distillée.",
//     "Utiliser le curseur pour régler les volumes des solutions.",
//     "cliquez sur les pipettes pour ajouter du BBT dans les bechers",
//     "Consultez le diagramme de pH pour déterminer le niveau d'acidité ou de basicité de chaque solution",
//   ]

//   const observations = [
//     { couleur: "jaune", substance: "HCl (acide chlorhydrique)" },
//     { couleur: "bleu", substance: "NaOH (hydroxyde de sodium)" },
//     { couleur: "verte", substance: "eau pure" },
//   ]

//   const interpretations = [
//     {
//       couleur: "Vert",
//       signification:
//         "L'eau distillée est neutre : elle contient autant d'ions H⁺ que OH⁻ → pH ≈ 7 → le BBT reste vert.",
//     },
//     {
//       couleur: "Bleu",
//       signification: "La solution de NaOH est basique : elle libère des ions OH⁻ → pH > 7 → le BBT devient bleu.",
//     },
//     {
//       couleur: "Jaune",
//       signification: "La solution de HCl est acide : elle libère des ions H⁺ → pH < 7 → le BBT devient jaune.",
//     },
//   ]

//   const conclusions = [
//     "Une solution est acide si elle devient jaune avec le BBT.",
//     "Elle est basique si elle devient bleue.",
//     "Elle est neutre si elle devient verte.",
//   ]

//   const panelConfigs = [
//     {
//       id: "consigne",
//       title: "📘 Consigne",
//       icon: "📋",
//       content: (
//         <ul className="space-y-3">
//           {consignes.map((c, i) => (
//             <li key={i} className="flex items-start space-x-3">
//               <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
//                 {i + 1}
//               </span>
//               <span className="text-gray-700 leading-relaxed">{c}</span>
//             </li>
//           ))}
//         </ul>
//       ),
//     },
//     {
//       id: "observation",
//       title: "👁️ Observation",
//       icon: "🔍",
//       content: (
//         <div className="space-y-3">
//           {observations.map((o, i) => (
//             <div
//               key={i}
//               className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
//             >
//               <div
//                 className={`w-4 h-4 rounded-full ${o.couleur === "jaune"
//                   ? "bg-yellow-400"
//                   : o.couleur === "bleu"
//                     ? "bg-blue-500"
//                     : "bg-green-500"
//                   } shadow-md`}
//               ></div>
//               <span className="font-medium text-gray-800">{o.substance}</span>
//               <span className="text-sm text-gray-600">→</span>
//               <span
//                 className={`font-semibold ${o.couleur === "jaune"
//                   ? "text-yellow-600"
//                   : o.couleur === "bleu"
//                     ? "text-blue-600"
//                     : "text-green-600"
//                   }`}
//               >
//                 {o.couleur}
//               </span>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//     {
//       id: "interpretation",
//       title: "🧠 Interprétation",
//       icon: "💡",
//       content: (
//         <div className="space-y-4">
//           {interpretations.map((interp, idx) => (
//             <div
//               key={idx}
//               className="p-4 bg-gray-50 rounded-lg border border-gray-200"
//             >
//               <div className="flex items-center space-x-2 mb-2">
//                 <div
//                   className={`w-3 h-3 rounded-full ${interp.couleur === "Vert"
//                     ? "bg-green-500"
//                     : interp.couleur === "Bleu"
//                       ? "bg-blue-500"
//                       : "bg-yellow-500"
//                     }`}
//                 ></div>
//                 <strong
//                   className={`${interp.couleur === "Vert"
//                     ? "text-green-700"
//                     : interp.couleur === "Bleu"
//                       ? "text-blue-700"
//                       : "text-yellow-700"
//                     }`}
//                 >
//                   {interp.couleur} :
//                 </strong>
//               </div>
//               <p className="text-gray-700 leading-relaxed text-sm">
//                 {interp.signification}
//               </p>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//     {
//       id: "conclusion",
//       title: "✅ Conclusion",
//       icon: "🎯",
//       content: (
//         <div className="space-y-3">
//           {conclusions.map((c, i) => (
//             <div
//               key={i}
//               className="flex items-start space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200"
//             >
//               <span className="flex-shrink-0 w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
//                 ✓
//               </span>
//               <span className="text-emerald-800 font-medium leading-relaxed">
//                 {c}
//               </span>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//   ]

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">
//             🧪 Simulation Acide-Base
//           </h1>
//           <p className="text-gray-600">
//             Expérimentez avec le Bleu de Bromothymol (BBT) et découvrez les
//             propriétés des solutions
//           </p>
//           <div className="mt-4 h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
//         </div>

//         {/* Simulation Unity */}
//         <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden mb-8">
//           <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4 flex justify-between items-center">
//             <h2 className="text-xl font-semibold text-white flex items-center gap-2">
//               🎮 Simulation Interactive
//             </h2>

//             {/* Bouton Favoris : seulement si connecté */}
//             {isConnected && <AjouterFavorisButton />}
//           </div>

//           <div className="p-6">
//             <div className="w-full border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg bg-gray-900">
//               <iframe
//                 src="/acidebase/index.html"
//                 title="Simulation Unity"
//                 className="w-full h-[600px]"
//                 allowFullScreen
//               />
//             </div>
//           </div>
//         </div>

//         {/* Panneaux */}
//         <div className="flex flex-wrap justify-center gap-4 mb-8">
//           {panelConfigs.map((panel) => (
//             <button
//               key={panel.id}
//               onClick={() => togglePanel(panel.id)}
//               className={`group relative px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${openPanel === panel.id
//                 ? `bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl scale-105`
//                 : `bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-100`
//                 }`}
//             >
//               <span className="flex items-center space-x-2">
//                 <span className="text-lg">{panel.icon}</span>
//                 <span>{panel.title}</span>
//               </span>
//               {openPanel === panel.id && (
//                 <div className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse"></div>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* Contenu panneau sélectionné */}
//         {openPanel && (
//           <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-indigo-500 p-8 mb-8 transition-all duration-500 animate-in slide-in-from-top-4">
//             {panelConfigs.find((p) => p.id === openPanel)?.content}
//           </div>
//         )}

//         {/* Footer Info */}
//         <div className="mt-8 text-center">
//           <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
//             <h3 className="text-lg font-bold text-gray-800 mb-2">💡 Astuce Pédagogique</h3>
//             <p className="text-gray-600">
//               Le Bleu de Bromothymol (BBT) est un indicateur coloré qui change de couleur selon le pH de la solution.
//               Cette expérience vous aide à comprendre visuellement les concepts d'acidité et de basicité !
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Bouton retour */}
//       <div className="fixed top-6 left-4 z-50">
//         <button
//           onClick={() => window.history.back()}
//           className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-purple-600 hover:bg-purple-100 transition-all duration-300 transform hover:scale-110 border border-gray-200"
//           aria-label="Retour"
//         >
//           <ArrowLeft size={24} />
//         </button>
//       </div>
//     </div>
//   )
// }

"use client"

import { useState, useEffect } from "react"
import AjouterFavorisButton from "../composants/boutonfavoris"
import useTrackVisitor from "../pages/visiteur"
import { ArrowLeft } from "lucide-react"

export default function UnitySimulationPage() {
  useTrackVisitor("/unitysimulation")

  const [openPanel, setOpenPanel] = useState(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    setIsConnected(!!token) // true si token existe
  }, [])

  const togglePanel = (id) => {
    setOpenPanel(openPanel === id ? null : id)
  }

  const consignes = [
    "Les burettes au-dessus des béchers contiennent du Bleu de Bromothymol (BBT).",
    "Les béchers contiennent respectivement : acide chlorhydrique (HCl), hydroxyde de sodium (NaOH) et eau pure.",
    "Utiliser le curseur pour régler les volumes des solutions.",
    "cliquez sur les pipettes pour ajouter du BBT dans les bechers",
    "Consultez le diagramme de pH pour déterminer le niveau d'acidité ou de basicité de chaque solution",
  ]

  const observations = [
    { couleur: "jaune", substance: "HCl (acide chlorhydrique)" },
    { couleur: "bleu", substance: "NaOH (hydroxyde de sodium)" },
    { couleur: "verte", substance: "eau pure" },
  ]

  const interpretations = [
    {
      couleur: "Vert",
      signification:
        "L'eau distillée est neutre : elle contient autant d'ions H⁺ que OH⁻ → pH ≈ 7 → le BBT reste vert.",
    },
    {
      couleur: "Bleu",
      signification: "La solution de NaOH est basique : elle libère des ions OH⁻ → pH > 7 → le BBT devient bleu.",
    },
    {
      couleur: "Jaune",
      signification: "La solution de HCl est acide : elle libère des ions H⁺ → pH < 7 → le BBT devient jaune.",
    },
  ]

  const conclusions = [
    "Une solution est acide si elle devient jaune avec le BBT.",
    "Elle est basique si elle devient bleue.",
    "Elle est neutre si elle devient verte.",
  ]

  const panelConfigs = [
    {
      id: "consigne",
      title: "📘 Consigne",
      icon: "📋",
      content: (
        <ul className="space-y-3">
          {consignes.map((c, i) => (
            <li key={i} className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-gray-700 leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "observation",
      title: "👁️ Observation",
      icon: "🔍",
      content: (
        <div className="space-y-3">
          {observations.map((o, i) => (
            <div
              key={i}
              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div
                className={`w-4 h-4 rounded-full ${o.couleur === "jaune"
                  ? "bg-yellow-400"
                  : o.couleur === "bleu"
                    ? "bg-blue-500"
                    : "bg-green-500"
                  } shadow-md`}
              ></div>
              <span className="font-medium text-gray-800">{o.substance}</span>
              <span className="text-sm text-gray-600">→</span>
              <span
                className={`font-semibold ${o.couleur === "jaune"
                  ? "text-yellow-600"
                  : o.couleur === "bleu"
                    ? "text-blue-600"
                    : "text-green-600"
                  }`}
              >
                {o.couleur}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "interpretation",
      title: "🧠 Interprétation",
      icon: "💡",
      content: (
        <div className="space-y-4">
          {interpretations.map((interp, idx) => (
            <div
              key={idx}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className="flex items-center space-x-2 mb-2">
                <div
                  className={`w-3 h-3 rounded-full ${interp.couleur === "Vert"
                    ? "bg-green-500"
                    : interp.couleur === "Bleu"
                      ? "bg-blue-500"
                      : "bg-yellow-500"
                    }`}
                ></div>
                <strong
                  className={`${interp.couleur === "Vert"
                    ? "text-green-700"
                    : interp.couleur === "Bleu"
                      ? "text-blue-700"
                      : "text-yellow-700"
                    }`}
                >
                  {interp.couleur} :
                </strong>
              </div>
              <p className="text-gray-700 leading-relaxed text-sm">
                {interp.signification}
              </p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "conclusion",
      title: "✅ Conclusion",
      icon: "🎯",
      content: (
        <div className="space-y-3">
          {conclusions.map((c, i) => (
            <div
              key={i}
              className="flex items-start space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200"
            >
              <span className="flex-shrink-0 w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                ✓
              </span>
              <span className="text-emerald-800 font-medium leading-relaxed">
                {c}
              </span>
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🧪 Simulation Acide-Base
          </h1>
          <p className="text-gray-600">
            Expérimentez avec le Bleu de Bromothymol (BBT) et découvrez les
            propriétés des solutions
          </p>
          <div className="mt-4 h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Conteneur principal avec simulation à gauche + boutons à droite */}
        <div className="flex gap-8 mb-8">
          {/* Simulation large à gauche */}
          <div className="flex-[3] bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                Simulation Interactive sur les Acides et les Bases
              </h2>

              {isConnected && <AjouterFavorisButton />}
            </div>

            <div className="p-6">
              <div className="w-full border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg bg-gray-900">
                <iframe
                  src="/storage/simulations/sumulation_acide_base/BASEBASE/index.html"
                  title="Simulation Unity"
                  className="w-full h-[700px]"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Boutons panneaux à droite */}
          <div className="flex-[1] flex flex-col">
            <div className="flex flex-col gap-4 mb-6">
              {panelConfigs.map((panel) => (
                <button
                  key={panel.id}
                  onClick={() => togglePanel(panel.id)}
                  className={`group relative px-6 py-4 rounded-2xl font-semibold text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${openPanel === panel.id
                    ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl scale-105"
                    : "bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-100"
                    }`}
                >
                  <span className="flex items-center space-x-3">
                    <span className="text-xl">{panel.icon}</span>
                    <span>{panel.title}</span>
                  </span>
                  {openPanel === panel.id && (
                    <div className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Contenu du panneau sélectionné en dessous des boutons */}
            {openPanel && (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-indigo-500 p-8 overflow-auto max-h-[600px] transition-all duration-500 animate-in slide-in-from-top-4">
                {panelConfigs.find((p) => p.id === openPanel)?.content}
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">💡 Astuce Pédagogique</h3>
            <p className="text-gray-600">
              Le Bleu de Bromothymol (BBT) est un indicateur coloré qui change de couleur selon le pH de la solution.
              Cette expérience vous aide à comprendre visuellement les concepts d'acidité et de basicité !
            </p>
          </div>
        </div>
      </div>

      {/* Bouton retour */}
      <div className="fixed top-6 left-4 z-50">
        <button
          onClick={() => window.history.back()}
          className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-purple-600 hover:bg-purple-100 transition-all duration-300 transform hover:scale-110 border border-gray-200"
          aria-label="Retour"
        >
          <ArrowLeft size={24} />
        </button>
      </div>
    </div>
  )
}
