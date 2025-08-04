


// "use client"

// import { useState } from "react"
// import { Play, BookOpen, Star, Zap, Clock, CheckCircle } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// export default function PageExperiences() {
//   const [hoveredCard, setHoveredCard] = useState(null)
//   const navigate = useNavigate()

//   const simulations = [
//     {
//       id: 1,
//       title: "Acide Base",
//       thumbnail: "/images/p33.png",
//       path: "/unitysimulation",
//       status: "available",
//       description: "Découvrez les propriétés des acides et bases avec le BBT",

//     },
//     {
//       id: 2,
//       title: "Étude de pH",
//       thumbnail: "/images/ph.png",
//       path: "/titrage-simulation",
//       status: "available",

//       description: "Explorez les variations de pH dans différentes solutions",
//       duration: "20 min",
//     },
//     {
//       id: 3,
//       title: "Équilibres Chimiques",
//       thumbnail: "/images/equilibres.png",
//       path: "/equilibres-simulation",
//       status: "coming-soon",
//       rating: 4.7,
//       difficulty: "Débutant",
//       description: "Comprenez les équilibres chimiques dynamiques",
//       duration: "25 min",
//     },
//   ]

//   const getDifficultyColor = (difficulty) => {
//     switch (difficulty) {
//       case "Débutant":
//         return "bg-emerald-100 text-emerald-700 border-emerald-300"
//       case "Intermédiaire":
//         return "bg-amber-100 text-amber-700 border-amber-300"
//       case "Avancé":
//         return "bg-red-100 text-red-700 border-red-300"
//       default:
//         return "bg-gray-100 text-gray-700 border-gray-300"
//     }
//   }

//   const handleClick = (sim) => {
//     if (sim.status === "available") {
//       if (sim.id === 2) {
//         // Simulation externe : Étude de pH
//         window.open("http://localhost:3000", "_blank") // Ouvre dans un nouvel onglet
//       } else {
//         navigate(sim.path) // Simulation interne
//       }
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
//       {/* Étoiles scintillantes en arrière-plan */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {Array.from({ length: 30 }, (_, i) => (
//           <div
//             key={i}
//             className="absolute w-1 h-1 bg-white rounded-full animate-pulse opacity-60"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 2}s`,
//             }}
//           />
//         ))}
//       </div>

//       <main className="relative z-10 flex-1 p-6 lg:p-10 max-w-7xl mx-auto">
//         {/* Header avec design amélioré */}
//         <header className="text-center mb-16">
//           <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-6 shadow-xl">
//             <span className="text-3xl text-white">🧪</span>
//           </div>
//           <h1 className="text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-6">
//             Simulations Acide-Base
//           </h1>
//           <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
//             Explorez les concepts fondamentaux des acides et bases à travers nos simulations interactives et immersives
//           </p>
//           <div className="h-1 w-32 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
//         </header>

//         {/* Grille des simulations */}
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
//           {simulations.map((sim) => (
//             <article
//               key={sim.id}
//               className={`group relative rounded-3xl border-2 bg-white shadow-xl overflow-hidden cursor-pointer transition-all duration-500 ${sim.status === "available"
//                 ? "hover:scale-[1.05] hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200 border-gray-200 hover:border-indigo-300"
//                 : "opacity-70 cursor-not-allowed border-gray-300"
//                 }`}
//               onMouseEnter={() => setHoveredCard(sim.id)}
//               onMouseLeave={() => setHoveredCard(null)}
//               onClick={() => handleClick(sim)}
//             >
//               {/* Badge de statut */}
//               <div className="absolute top-4 right-4 z-20">
//                 {sim.status === "available" ? (
//                   <div className="flex items-center space-x-1 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                     <CheckCircle className="w-3 h-3" />
//                     <span>Disponible</span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center space-x-1 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                     <Clock className="w-3 h-3" />
//                     <span>Bientôt</span>
//                   </div>
//                 )}
//               </div>

//               {/* Image avec overlay amélioré */}
//               <div className="relative h-64 bg-gradient-to-br from-indigo-50 to-purple-50 flex justify-center items-center overflow-hidden">
//                 <img
//                   src={sim.thumbnail || "/placeholder.svg"}
//                   alt={sim.title}
//                   onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x300?text=No+Image")}
//                   className="w-11/12 max-w-[280px] h-full object-contain transition-all duration-700 group-hover:scale-110"
//                 />

//                 {/* Overlay avec animation */}
//                 <div
//                   className={`absolute inset-0 bg-gradient-to-t from-indigo-900/80 via-purple-900/40 to-transparent transition-all duration-500 ${hoveredCard === sim.id ? "opacity-100" : "opacity-0"
//                     } flex items-center justify-center`}
//                 >
//                   {sim.status === "available" ? (
//                     <div className="text-center text-white transform transition-all duration-500 scale-90 group-hover:scale-100">
//                       <div className="relative">
//                         <Play className="w-20 h-20 mx-auto mb-3 drop-shadow-lg animate-pulse" />
//                         <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full bg-white/20 animate-ping"></div>
//                       </div>
//                       <p className="font-bold text-lg">Lancer la simulation</p>
//                       <p className="text-sm opacity-90 mt-1">Cliquez pour commencer</p>
//                     </div>
//                   ) : (
//                     <div className="text-white text-center">
//                       <BookOpen className="w-16 h-16 mx-auto mb-3 opacity-70" />
//                       <span className="text-lg font-medium">Bientôt disponible</span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Contenu de la carte */}
//               <section className="p-6 bg-gradient-to-br from-white to-gray-50">
//                 <div className="flex items-start justify-between mb-3">
//                   <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
//                     {sim.title}
//                   </h3>
//                   {sim.rating && (
//                     <div className="flex items-center space-x-1 bg-amber-100 px-2 py-1 rounded-full">
//                       <Star className="w-3 h-3 text-amber-500 fill-current" />
//                       <span className="text-xs font-bold text-amber-700">{sim.rating}</span>
//                     </div>
//                   )}
//                 </div>

//                 <p className="text-gray-600 text-sm mb-4 leading-relaxed">{sim.description}</p>

//                 {/* Informations supplémentaires */}
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-4 text-xs text-gray-500">
//                     {sim.duration && (
//                       <div className="flex items-center space-x-1">
//                         <Clock className="w-3 h-3" />
//                         <span>{sim.duration}</span>
//                       </div>
//                     )}
//                     <div className="flex items-center space-x-1">
//                       <Zap className="w-3 h-3" />
//                       <span>Interactif</span>
//                     </div>
//                   </div>

//                   {/* Badge de difficulté */}
//                   {sim.difficulty && (
//                     <span
//                       className={`inline-block border px-3 py-1 rounded-full font-bold text-xs ${getDifficultyColor(
//                         sim.difficulty,
//                       )}`}
//                     >
//                       {sim.difficulty}
//                     </span>
//                   )}
//                 </div>
//               </section>

//               {/* Effet de lueur au hover */}
//               <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-400/0 via-purple-400/0 to-pink-400/0 group-hover:from-indigo-400/10 group-hover:via-purple-400/10 group-hover:to-pink-400/10 transition-all duration-500 pointer-events-none"></div>
//             </article>
//           ))}
//         </div>

//         {/* Footer amélioré */}
//         <footer className="relative bg-white/80 backdrop-blur-lg rounded-3xl border border-white/50 shadow-2xl p-8 text-center max-w-4xl mx-auto overflow-hidden">
//           {/* Décoration d'arrière-plan */}
//           <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full -translate-y-16 translate-x-16 opacity-60"></div>
//           <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-100 to-purple-100 rounded-full translate-y-12 -translate-x-12 opacity-60"></div>

//           <div className="relative z-10">
//             <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6 shadow-lg">
//               <span className="text-2xl text-white">🚀</span>
//             </div>
//             <h3 className="text-3xl font-bold text-gray-900 mb-4">Prêt à explorer la chimie ?</h3>
//             <p className="text-gray-700 mb-8 leading-relaxed text-lg">
//               Chaque simulation vous permettra de comprendre les concepts fondamentaux des acides et bases de manière
//               interactive et ludique.
//             </p>

//             {/* Statistiques */}
//             <div className="flex justify-center gap-8 text-sm">
//               <div className="flex items-center gap-3 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-200">
//                 <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
//                 <span className="font-bold text-emerald-700">
//                   {simulations.filter((s) => s.status === "available").length} Disponibles
//                 </span>
//               </div>
//               <div className="flex items-center gap-3 bg-amber-50 px-4 py-2 rounded-full border border-amber-200">
//                 <span className="w-3 h-3 bg-amber-500 rounded-full animate-pulse"></span>
//                 <span className="font-bold text-amber-700">
//                   {simulations.filter((s) => s.status === "coming-soon").length} À venir
//                 </span>
//               </div>
//             </div>
//           </div>
//         </footer>
//       </main>
//     </div>
//   )
// }


// "use client"

// import { useState } from "react"
// import { Play, BookOpen, Star, Zap, Clock, CheckCircle } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// export default function PageExperiences() {
//   const [hoveredCard, setHoveredCard] = useState(null)
//   const navigate = useNavigate()

//   const simulations = [
//     {
//       id: 1,
//       title: "Acide Base",
//       thumbnail: "/images/p33.png",
//       path: "/unitysimulation",
//       status: "available",
//       description: "Découvrez les propriétés des acides et bases avec le BBT",
//     },
//     {
//       id: 2,
//       title: "Étude de pH",
//       thumbnail: "/images/ph.png",
//       path: "/titrage-simulation",
//       status: "available",
//       description: "Explorez les variations de pH dans différentes solutions",
//       duration: "20 min",
//     }
//   ]

//   const getDifficultyColor = (difficulty) => {
//     switch (difficulty) {
//       case "Débutant":
//         return "bg-emerald-100 text-emerald-700 border-emerald-300"
//       case "Intermédiaire":
//         return "bg-amber-100 text-amber-700 border-amber-300"
//       case "Avancé":
//         return "bg-red-100 text-red-700 border-red-300"
//       default:
//         return "bg-gray-100 text-gray-700 border-gray-300"
//     }
//   }

//   const handleClick = (sim) => {
//     if (sim.status === "available") {
//       if (sim.id === 2) {
//         // Simulation externe : Étude de pH
//         window.open("http://localhost:3000", "_blank") // Ouvre dans un nouvel onglet
//       } else {
//         navigate(sim.path) // Simulation interne
//       }
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
//       {/* Étoiles scintillantes en arrière-plan */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {Array.from({ length: 30 }, (_, i) => (
//           <div
//             key={i}
//             className="absolute w-1 h-1 bg-white rounded-full animate-pulse opacity-60"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 2}s`,
//             }}
//           />
//         ))}
//       </div>

//       <main className="relative z-10 flex-1 p-6 lg:p-10 max-w-7xl mx-auto">
//         {/* Header avec design amélioré */}
//         <header className="text-center mb-16">
//           <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-6 shadow-xl">
//             <span className="text-3xl text-white">🧪</span>
//           </div>
//           <h1 className="text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-6">
//             Simulations Acide-Base
//           </h1>
//           <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
//             Explorez les concepts fondamentaux des acides et bases à travers nos simulations interactives et immersives
//           </p>
//           <div className="h-1 w-32 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
//         </header>

//         {/* Grille des simulations */}
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16 mb-16">

//           {simulations.map((sim) => (
//             <article
//               key={sim.id}
//               className={`group relative rounded-3xl border-2 bg-white shadow-xl overflow-hidden cursor-pointer transition-all duration-500 ${sim.status === "available"
//                 ? "hover:scale-[1.05] hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200 border-gray-200 hover:border-indigo-300"
//                 : "opacity-70 cursor-not-allowed border-gray-300"
//                 }`}
//               onMouseEnter={() => setHoveredCard(sim.id)}
//               onMouseLeave={() => setHoveredCard(null)}
//               onClick={() => handleClick(sim)}
//             >
//               {/* Badge de statut */}
//               <div className="absolute top-4 right-4 z-20">
//                 {sim.status === "available" ? (
//                   <div className="flex items-center space-x-1 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                     <CheckCircle className="w-3 h-3" />
//                     <span>Disponible</span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center space-x-1 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                     <Clock className="w-3 h-3" />
//                     <span>Bientôt</span>
//                   </div>
//                 )}
//               </div>

//               {/* Image avec overlay amélioré */}
//               <div className="relative h-64 bg-gradient-to-br from-indigo-50 to-purple-50 flex justify-center items-center overflow-hidden">
//                 <img
//                   src={sim.thumbnail || "/placeholder.svg"}
//                   alt={sim.title}
//                   onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x300?text=No+Image")}
//                   className="w-11/12 max-w-[280px] h-full object-contain transition-all duration-700 group-hover:scale-110"
//                 />

//                 {/* Overlay avec animation */}
//                 <div
//                   className={`absolute inset-0 bg-gradient-to-t from-indigo-900/80 via-purple-900/40 to-transparent transition-all duration-500 ${hoveredCard === sim.id ? "opacity-100" : "opacity-0"
//                     } flex items-center justify-center`}
//                 >
//                   {sim.status === "available" ? (
//                     <div className="text-center text-white transform transition-all duration-500 scale-90 group-hover:scale-100">
//                       <div className="relative">
//                         <Play className="w-20 h-20 mx-auto mb-3 drop-shadow-lg animate-pulse" />
//                         <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full bg-white/20 animate-ping"></div>
//                       </div>
//                       <p className="font-bold text-lg">Lancer la simulation</p>
//                       <p className="text-sm opacity-90 mt-1">Cliquez pour commencer</p>
//                     </div>
//                   ) : (
//                     <div className="text-white text-center">
//                       <BookOpen className="w-16 h-16 mx-auto mb-3 opacity-70" />
//                       <span className="text-lg font-medium">Bientôt disponible</span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Contenu de la carte */}
//               <section className="p-6 bg-gradient-to-br from-white to-gray-50">
//                 <div className="flex items-start justify-between mb-3">
//                   <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
//                     {sim.title}
//                   </h3>
//                   {sim.rating && (
//                     <div className="flex items-center space-x-1 bg-amber-100 px-2 py-1 rounded-full">
//                       <Star className="w-3 h-3 text-amber-500 fill-current" />
//                       <span className="text-xs font-bold text-amber-700">{sim.rating}</span>
//                     </div>
//                   )}
//                 </div>

//                 <p className="text-gray-600 text-sm mb-4 leading-relaxed">{sim.description}</p>

//                 {/* Informations supplémentaires */}
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-4 text-xs text-gray-500">
//                     {sim.duration && (
//                       <div className="flex items-center space-x-1">
//                         <Clock className="w-3 h-3" />
//                         <span>{sim.duration}</span>
//                       </div>
//                     )}
//                     <div className="flex items-center space-x-1">
//                       <Zap className="w-3 h-3" />
//                       <span>Interactif</span>
//                     </div>
//                   </div>

//                   {/* Badge de difficulté */}
//                   {sim.difficulty && (
//                     <span
//                       className={`inline-block border px-3 py-1 rounded-full font-bold text-xs ${getDifficultyColor(
//                         sim.difficulty,
//                       )}`}
//                     >
//                       {sim.difficulty}
//                     </span>
//                   )}
//                 </div>
//               </section>

//               {/* Effet de lueur au hover */}
//               <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-400/0 via-purple-400/0 to-pink-400/0 group-hover:from-indigo-400/10 group-hover:via-purple-400/10 group-hover:to-pink-400/10 transition-all duration-500 pointer-events-none"></div>
//             </article>
//           ))}
//         </div>

//         {/* Footer amélioré */}
//         <footer className="relative bg-white/80 backdrop-blur-lg rounded-3xl border border-white/50 shadow-2xl p-8 text-center max-w-4xl mx-auto overflow-hidden">
//           {/* Décoration d'arrière-plan */}
//           <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full -translate-y-16 translate-x-16 opacity-60"></div>
//           <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-100 to-purple-100 rounded-full translate-y-12 -translate-x-12 opacity-60"></div>

//           <div className="relative z-10">
//             <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6 shadow-lg">
//               <span className="text-2xl text-white">🚀</span>
//             </div>
//             <h3 className="text-3xl font-bold text-gray-900 mb-4">Prêt à explorer la chimie ?</h3>
//             <p className="text-gray-700 mb-8 leading-relaxed text-lg">
//               Chaque simulation vous permettra de comprendre les concepts fondamentaux des acides et bases de manière
//               interactive et ludique.
//             </p>

//             {/* Statistiques */}
//             <div className="flex justify-center gap-8 text-sm">
//               <div className="flex items-center gap-3 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-200">
//                 <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
//                 <span className="font-bold text-emerald-700">
//                   {simulations.filter((s) => s.status === "available").length} Disponibles
//                 </span>
//               </div>
//               <div className="flex items-center gap-3 bg-amber-50 px-4 py-2 rounded-full border border-amber-200">
//                 <span className="w-3 h-3 bg-amber-500 rounded-full animate-pulse"></span>
//                 <span className="font-bold text-amber-700">
//                   {simulations.filter((s) => s.status === "coming-soon").length} À venir
//                 </span>
//               </div>
//             </div>
//           </div>
//         </footer>
//       </main>
//     </div>
//   )
// }


"use client"

import { useState } from "react"
import { Play, BookOpen, Star, Zap, Clock, CheckCircle } from "lucide-react"
import { useNavigate } from "react-router-dom" // Utilisation de useNavigate de react-router-dom

export default function PageExperiences() {
  const [hoveredCard, setHoveredCard] = useState(null)
  const navigate = useNavigate() // Initialisation du hook useNavigate

  const simulations = [
    {
      id: 1,
      title: "Acide Base",
      thumbnail: "/images/p33.png",
      path: "/unitysimulation",
      status: "available",
      description: "Découvrez les propriétés des acides et bases avec le BBT",

    },
    {
      id: 2,
      title: "Étude de pH",
      thumbnail: "/images/ph.png",
      path: "/titrage-simulation",
      status: "available",
      description: "Explorez les variations de pH dans différentes solutions",

    },
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Débutant":
        return "bg-emerald-100 text-emerald-700 border-emerald-300"
      case "Intermédiaire":
        return "bg-amber-100 text-amber-700 border-amber-300"
      case "Avancé":
        return "bg-red-100 text-red-700 border-red-300"
      default:
        return "bg-gray-100 text-gray-700 border-gray-300"
    }
  }

  const handleClick = (sim) => {
    if (sim.status === "available") {
      if (sim.id === 2) {
        // Simulation externe : Étude de pH
        window.open("http://localhost:3000", "_blank") // Ouvre dans un nouvel onglet
      } else {
        navigate(sim.path) // Simulation interne avec react-router-dom
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Étoiles scintillantes en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      <main className="relative z-10 flex-1 p-6 lg:p-10 max-w-7xl mx-auto">
        {/* Header avec design amélioré */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-6 shadow-xl">
            <span className="text-3xl text-white">🧪</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-6">
            Simulations Acide-Base
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
            Explorez les concepts fondamentaux des acides et bases à travers nos simulations interactives et immersives
          </p>
          <div className="h-1 w-32 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
        </header>
        {/* Grille des simulations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 mb-16">
          {simulations.map((sim) => (
            <article
              key={sim.id}
              className={`group relative rounded-3xl border-2 bg-white shadow-xl overflow-hidden cursor-pointer transition-all duration-500 ${sim.status === "available"
                ? "hover:scale-[1.05] hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200 border-gray-200 hover:border-indigo-300"
                : "opacity-70 cursor-not-allowed border-gray-300"
                }`}
              onMouseEnter={() => setHoveredCard(sim.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleClick(sim)}
            >
              {/* Badge de statut */}
              <div className="absolute top-4 right-4 z-20">
                {sim.status === "available" ? (
                  <div className="flex items-center space-x-1 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    <CheckCircle className="w-3 h-3" />
                    <span>Disponible</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    <Clock className="w-3 h-3" />
                    <span>Bientôt</span>
                  </div>
                )}
              </div>
              {/* Image avec overlay amélioré */}
              <div className="relative h-64 bg-gradient-to-br from-indigo-50 to-purple-50 flex justify-center items-center overflow-hidden">
                <img
                  src={sim.thumbnail || "/placeholder.svg"}
                  alt={sim.title}
                  onError={(e) => (e.currentTarget.src = "/placeholder.svg?height=400&width=300")}
                  className="w-11/12 max-w-[280px] h-full object-contain transition-all duration-700 group-hover:scale-110"
                />
                {/* Overlay avec animation */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-indigo-900/80 via-purple-900/40 to-transparent transition-all duration-500 ${hoveredCard === sim.id ? "opacity-100" : "opacity-0"
                    } flex items-center justify-center`}
                >
                  {sim.status === "available" ? (
                    <div className="text-center text-white transform transition-all duration-500 scale-90 group-hover:scale-100">
                      <div className="relative">
                        <Play className="w-20 h-20 mx-auto mb-3 drop-shadow-lg animate-pulse" />
                        <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full bg-white/20 animate-ping"></div>
                      </div>
                      <p className="font-bold text-lg">Lancer la simulation</p>
                      <p className="text-sm opacity-90 mt-1">Cliquez pour commencer</p>
                    </div>
                  ) : (
                    <div className="text-white text-center">
                      <BookOpen className="w-16 h-16 mx-auto mb-3 opacity-70" />
                      <span className="text-lg font-medium">Bientôt disponible</span>
                    </div>
                  )}
                </div>
              </div>
              {/* Contenu de la carte */}
              <section className="p-6 bg-gradient-to-br from-white to-gray-50">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
                    {sim.title}
                  </h3>
                  {sim.rating && (
                    <div className="flex items-center space-x-1 bg-amber-100 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 text-amber-500 fill-current" />
                      <span className="text-xs font-bold text-amber-700">{sim.rating}</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{sim.description}</p>
                {/* Informations supplémentaires */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    {sim.duration && (
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{sim.duration}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Zap className="w-3 h-3" />
                      <span>Interactif</span>
                    </div>
                  </div>
                  {/* Badge de difficulté */}
                  {sim.difficulty && (
                    <span
                      className={`inline-block border px-3 py-1 rounded-full font-bold text-xs ${getDifficultyColor(
                        sim.difficulty,
                      )}`}
                    >
                      {sim.difficulty}
                    </span>
                  )}
                </div>
              </section>
              {/* Effet de lueur au hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-400/0 via-purple-400/0 to-pink-400/0 group-hover:from-indigo-400/10 group-hover:via-purple-400/10 group-hover:to-pink-400/10 transition-all duration-500 pointer-events-none"></div>
            </article>
          ))}
        </div>
        {/* Footer amélioré */}
        <footer className="relative bg-white/80 backdrop-blur-lg rounded-3xl border border-white/50 shadow-2xl p-8 text-center max-w-4xl mx-auto overflow-hidden">
          {/* Décoration d'arrière-plan */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full -translate-y-16 translate-x-16 opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-100 to-purple-100 rounded-full translate-y-12 -translate-x-12 opacity-60"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6 shadow-lg">
              <span className="text-2xl text-white">🚀</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Prêt à explorer la chimie ?</h3>
            <p className="text-gray-700 mb-8 leading-relaxed text-lg">
              Chaque simulation vous permettra de comprendre les concepts fondamentaux des acides et bases de manière
              interactive et ludique.
            </p>

          </div>
        </footer>
      </main>
    </div>
  )
}
