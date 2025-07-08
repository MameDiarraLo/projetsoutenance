

"use client"

import { Link } from "react-router-dom"
import { FlaskConical, Target, Brain, BookOpen, Settings, ArrowLeft } from "lucide-react"

const navItems = [
  {
    title: "Résumé",
    icon: <FlaskConical size={24} />,
    path: "/chapitrecarbure",
  },
  {
    title: "Expérience interactive",
    icon: <Target size={24} />,
    path: "/chapitrecarbure/experienceHydro",
  },
  {
    title: "Quiz",
    icon: <Brain size={24} />,
    path: "/chapitrecarbure/quizCarbure",
  },
  {
    title: "Exercices",
    icon: <BookOpen size={24} />,
    path: "/chapitrecarbure/courscarbure",
  },
  {
    title: "Paramètres",
    icon: <Settings size={24} />,
    path: "/parametres",
  },
]

export default function ChapitreHydrocarbures() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => window.history.back()}
          className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-cyan-600 hover:bg-cyan-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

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

      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-sky-50 py-8">
        <div className="max-w-7xl mx-auto px-6 pb-8">
          <header className="mb-16 text-center">
            <h1 className="text-6xl font-extrabold bg-gradient-to-r from-cyan-600 to-sky-600 bg-clip-text text-transparent mb-6 drop-shadow-lg">
              Les Hydrocarbures
            </h1>
            <p className="text-xl text-cyan-700 max-w-4xl mx-auto leading-relaxed">
              Chapitre 4 - Chimie organique
            </p>
          </header>

          <section className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl border-l-8 border-cyan-400 p-10 shadow-xl mb-16">
            <h2 className="text-3xl font-bold text-cyan-800 mb-6 flex items-center gap-3">
              <span className="text-4xl">📖</span>
              Introduction
            </h2>
            <p className="text-lg leading-relaxed text-cyan-900">
              Les hydrocarbures sont des composés organiques constitués exclusivement de carbone (C) et d'hydrogène (H). Ils sont classés en deux grandes familles : <strong className="text-blue-600">les alcanes</strong> (saturés), <strong className="text-indigo-600">les alcènes</strong> et <strong className="text-purple-600">les alcynes</strong> (insaturés). Ces composés forment la base de nombreuses molécules organiques et ont une importance capitale dans l'industrie pétrochimique.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent mb-12 text-center">
              Classification des Hydrocarbures
            </h2>
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="bg-gradient-to-br from-green-100 to-green-200 p-8 rounded-2xl border-2 border-green-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <h3 className="font-bold text-green-800 mb-4 text-2xl">Alcanes</h3>
                <p className="text-green-900 text-lg leading-relaxed">
                  Les alcanes sont des hydrocarbures saturés : ils ne possèdent que des liaisons simples entre les atomes de carbone. Exemple : <strong>CH₄ (méthane)</strong>, <strong>C₂H₆ (éthane)</strong>.
                </p>
              </div>

              <div className="bg-gradient-to-br from-indigo-100 to-indigo-200 p-8 rounded-2xl border-2 border-indigo-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <h3 className="font-bold text-indigo-800 mb-4 text-2xl">Alcènes</h3>
                <p className="text-indigo-900 text-lg leading-relaxed">
                  Les alcènes contiennent au moins une double liaison entre deux atomes de carbone. Exemple : <strong>C₂H₄ (éthène)</strong>, <strong>C₃H₆ (propène)</strong>.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-8 rounded-2xl border-2 border-purple-300 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <h3 className="font-bold text-purple-800 mb-4 text-2xl">Alcynes</h3>
                <p className="text-purple-900 text-lg leading-relaxed">
                  Les alcynes possèdent au moins une triple liaison carbone-carbone. Exemple : <strong>C₂H₂ (éthyne)</strong>, <strong>C₃H₄ (propyne)</strong>.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

