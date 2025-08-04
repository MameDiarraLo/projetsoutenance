"use client"

import { useState } from "react"
import niveaux from "./ficherentrine"

function Exercice({ exercice }) {
  const [reponses, setReponses] = useState({})
  const [showCorrection, setShowCorrection] = useState(false)

  const handleChange = (id, value) => {
    setReponses((prev) => ({ ...prev, [id]: value }))
  }

  const isCorrect = (id, correct) => reponses[id]?.trim().toLowerCase() === correct.trim().toLowerCase()

  return (
    <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-gray-200 max-w-3xl mx-auto hover:shadow-lg transition-shadow duration-300">
      {/* Header simplifié */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
        <h3 className="text-xl font-semibold text-blue-700">{exercice.chapitre}</h3>
      </div>

      {/* Mots à utiliser */}
      <div className="mb-5 p-3 bg-blue-50 rounded-lg border-l-3 border-blue-500">
        <div className="text-sm font-medium text-gray-700 mb-2">Mots à utiliser :</div>
        <div className="flex flex-wrap gap-2">
          {exercice.pieces.map((piece, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-white rounded text-sm text-gray-700 border border-gray-200 shadow-sm"
            >
              {piece}
            </span>
          ))}
        </div>
      </div>

      {/* Texte à compléter */}
      <div className="mb-5">
        <p className="text-base leading-relaxed text-gray-800">
          {exercice.phrase.map((part, idx) => {
            if (typeof part === "string") {
              return <span key={idx}>{part}</span>
            }

            const userValue = reponses[part.id] || ""
            const isUserCorrect = isCorrect(part.id, part.correct)

            return (
              <span key={part.id} className="inline-block mx-1">
                {showCorrection ? (
                  isUserCorrect ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 font-medium rounded border border-green-300">
                      {userValue}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <span className="px-2 py-1 bg-red-100 text-red-800 font-medium rounded border border-red-300 line-through">
                        {userValue || "____"}
                      </span>
                      <span className="text-gray-400">→</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 font-medium rounded border border-blue-300">
                        {part.correct}
                      </span>
                    </span>
                  )
                ) : (
                  <input
                    type="text"
                    placeholder="..."
                    value={userValue}
                    onChange={(e) => handleChange(part.id, e.target.value)}
                    className="border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none px-2 py-1 w-20 text-center bg-gray-50 rounded-t"
                  />
                )}
              </span>
            )
          })}
        </p>
      </div>

      {/* Bouton corriger */}
      {!showCorrection && (
        <div className="flex justify-center">
          <button
            onClick={() => setShowCorrection(true)}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm"
          >
            Corriger
          </button>
        </div>
      )}
    </div>
  )
}

export default function SimulationExercices() {
  const [niveauActuel, setNiveauActuel] = useState("niveau1")
  const [resetKey, setResetKey] = useState(0) // utilisé pour forcer le reset
  const exercices = niveaux[niveauActuel]

  const niveauLabels = {
    niveau1: { label: "Niveau 1", icon: "1" },
    niveau2: { label: "Niveau 2", icon: "2" },
    niveau3: { label: "Niveau 3", icon: "3" },
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Exercices de Chimie</h1>
        <p className="text-gray-600">Complétez les phrases avec les mots proposés</p>
      </div>

      {/* Sélecteur de niveau */}
      <div className="flex justify-center items-center gap-6 mb-8">
        {Object.entries(niveauLabels).map(([niv, config], idx) => {
          const isActive = niveauActuel === niv

          const baseStyle = `w-16 h-16 flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200`
          const activeColor = {
            niveau1: "bg-blue-600 text-white border-blue-600",
            niveau2: "bg-orange-600 text-white border-orange-600",
            niveau3: "bg-purple-600 text-white border-purple-600",
          }[niv]
          const inactiveColor = {
            niveau1: "bg-white text-blue-600 border-2 border-blue-600",
            niveau2: "bg-white text-orange-600 border-2 border-orange-600",
            niveau3: "bg-white text-purple-600 border-2 border-purple-600",
          }[niv]

          const classShape =
            idx === 0
              ? "clip-hexagon"
              : idx === 1
                ? "rounded-lg"
                : "rounded-full"

          return (
            <button
              key={niv}
              onClick={() => setNiveauActuel(niv)}
              className={`relative transition-all duration-200 transform hover:scale-105`}
            >
              <div className={`${baseStyle} ${isActive ? activeColor : inactiveColor} ${classShape}`}>
                <span className="font-bold text-lg">{config.icon}</span>
              </div>
              <div className="text-xs text-center mt-1 text-gray-600">{config.label}</div>
            </button>
          )
        })}
      </div>

      {/* Titre du niveau actuel */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-700">
          {niveauLabels[niveauActuel].label}
        </h2>
      </div>

      {/* Bouton Recommencer */}
      <div className="text-center mb-6">
        <button
          onClick={() => setResetKey((prev) => prev + 1)}
          className="px-4 py-2 bg-yellow-500 text-white font-medium rounded hover:bg-yellow-600 transition-colors"
        >
          🔁 Recommencer
        </button>
      </div>

      {/* Exercices */}
      <div className="px-4">
        {exercices.map((ex, i) => (
          <Exercice key={`${resetKey}-${i}`} exercice={ex} />
        ))}
      </div>
    </div>
  )
}
