
import React, { useState } from "react"
import { Play, BookOpen, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"


export default function PageExperiences() {
  const [hoveredCard, setHoveredCard] = useState(null)
  const navigate = useNavigate()

  const simulations = [
    {
      id: 1,
      title: "Acide Base",
      thumbnail: "/images/logo.png",
      path: "/unitysimulation",
      status: "available",
      rating: 4.8,
      // difficulty: "Intermédiaire",
    },
    {
      id: 2,
      title: "Étude de pH",
      thumbnail: "/images/ph.png",
      path: "/titrage-simulation",
      status: "available",
      rating: 4.9,
      // difficulty: "Avancé",
    },
    {
      id: 3,
      title: "Équilibres Chimiques",
      thumbnail: "/images/equilibres.png",
      path: "/equilibres-simulation",
      status: "coming-soon",
      rating: 4.7,
      difficulty: "Débutant",
    },
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Débutant":
        return "bg-green-100 text-green-800 border-green-300"
      case "Intermédiaire":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "Avancé":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  // const handleClick = (sim) => {
  //   if (sim.status === "available") navigate(sim.path)
  // }
  const handleClick = (sim) => {
  if (sim.status === "available") {
    if (sim.id === 2) {
      // Simulation externe : Étude de pH
      window.open("http://localhost:3000", "_blank") // Ouvre dans un nouvel onglet
    } else {
      navigate(sim.path) // Simulation interne
    }
  }
}


  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">


      <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto mt-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Simulations Acide-Base</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explorez les concepts fondamentaux des acides et bases à travers nos simulations interactives et immersives
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {simulations.map((sim) => (
            <article
              key={sim.id}
              className={`relative rounded-2xl border border-gray-200 bg-gradient-to-br from-white via-gray-50 to-blue-50 shadow-md overflow-hidden cursor-pointer transition transform ${
                sim.status === "available" ? "hover:scale-[1.03] hover:-translate-y-1.5" : "opacity-70 cursor-not-allowed"
              }`}
              onMouseEnter={() => setHoveredCard(sim.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleClick(sim)}
            >
              {/* IMAGE CENTRÉE ET ADAPTÉE */}
              <div className="relative py-4 px-4 flex justify-center items-center h-56 bg-white rounded-t-2xl">
                <img
                  src={sim.thumbnail}
                  alt={sim.title}
                  onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x300?text=No+Image")}
                  className="w-11/12 max-w-[280px] h-full object-contain transition-transform duration-500"
                />

                {/* OVERLAY */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${
                    hoveredCard === sim.id ? "opacity-100" : "opacity-0"
                  } flex items-center justify-center`}
                >
                  {sim.status === "available" ? (
                    <div className="text-center text-white">
                      <Play className="w-20 h-20 opacity-90 mx-auto mb-2" />
                      <p className="font-medium">Lancer la simulation</p>
                    </div>
                  ) : (
                    <div className="text-white text-center">
                      <BookOpen className="w-16 h-16 mx-auto mb-3 opacity-70" />
                      <span className="text-lg font-medium">Bientôt disponible</span>
                    </div>
                  )}
                </div>
              </div>

              {/* CONTENU */}
              <section className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{sim.title}</h3>

                {/* DIFFICULTÉ */}
                {sim.difficulty && (
                  <div className="mt-4">
                    <span
                      className={`inline-block border px-3 py-1 rounded-full font-semibold text-xs ${getDifficultyColor(
                        sim.difficulty
                      )}`}
                    >
                      {sim.difficulty}
                    </span>
                  </div>
                )}
              </section>
            </article>
          ))}
        </div>

        <footer className="mt-16 p-8 bg-white/50 backdrop-blur-sm rounded-2xl text-center max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Prêt à explorer la chimie ?</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Chaque simulation vous permettra de comprendre les concepts fondamentaux des acides et bases de manière
            interactive et ludique.
          </p>
          <div className="flex justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              {simulations.filter((s) => s.status === "available").length} Disponibles
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
              {simulations.filter((s) => s.status === "coming-soon").length} À venir
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
