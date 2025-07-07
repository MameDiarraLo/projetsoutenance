
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { quizAcideBase } from './quiaacidebase'

export default function QuizAcideBase() {
  const navigate = useNavigate()

  const niveaux = [
    { key: 'facile', label: 'Facile', color: 'bg-green-500' },
    { key: 'moyen', label: 'Moyen', color: 'bg-yellow-500' },
    { key: 'complique', label: 'Difficile', color: 'bg-red-500' },
  ]

  const [niveau, setNiveau] = useState('facile')
  const [reponses, setReponses] = useState({})
  const [score, setScore] = useState(0)
  const [termine, setTermine] = useState(false)

  const questions = quizAcideBase[niveau]
  const progress = (Object.keys(reponses).length / questions.length) * 100

  useEffect(() => {
    let total = 0
    questions.forEach((q) => {
      if (reponses[q.id] === q.correctOptionId) total++
    })
    setScore(total)
  }, [reponses, questions])

  const changerNiveau = (niv) => {
    setNiveau(niv)
    setReponses({})
    setScore(0)
    setTermine(false)
  }

  const handleTerminer = () => {
    setTermine(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative px-4">
    
{/* Flèche retour simple */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 text-blue-600 hover:text-blue-800"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>
      <main className="max-w-4xl mx-auto pt-28 pb-10">
        {/* Header */}
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">📘 Quiz Acide-Base</h1>
          <p className="text-gray-600">Testez vos connaissances en chimie</p>
          {termine && (
            <p className="mt-4 text-lg font-semibold text-blue-700">
              Score : {score} / {questions.length}
            </p>
          )}
        </header>

        {/* Boutons de niveau */}
        <div className="flex justify-center gap-4 mb-6">
          {niveaux.map((niv, i) => (
            <button
              key={niv.key}
              onClick={() => changerNiveau(niv.key)}
              className={`w-16 h-16 rounded-full flex flex-col justify-center items-center font-bold text-sm shadow-md transition-all duration-300
                ${niveau === niv.key ? `${niv.color} text-white scale-110` : 'bg-gray-100 text-gray-800 hover:bg-gray-200 hover:scale-105'}`}
            >
              <span className="text-xl">{i + 1}</span>
              <span className="text-xs">{niv.label}</span>
            </button>
          ))}
        </div>

        {/* Barre de progression */}
        <div className="bg-white p-4 rounded shadow mb-6">
          <div className="flex justify-between text-sm text-gray-700 mb-2">
            <span>Progression</span>
            <span>{Object.keys(reponses).length} / {questions.length}</span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full">
            <div
              className="h-2 rounded-full bg-blue-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {questions.map((q) => {
            const bonneReponse = q.correctOptionId
            const reponseUtilisateur = reponses[q.id]
            const estCorrect = reponseUtilisateur === bonneReponse

            return (
              <div key={q.id} className="bg-white p-4 rounded shadow-sm hover:shadow transition">
                <p className="font-semibold mb-3 text-center">{q.id}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isSelected = reponses[q.id] === opt.id
                    const isCorrect = opt.id === bonneReponse
                    const isWrong = termine && isSelected && !isCorrect

                    return (
                      <label
                        key={opt.id}
                        className={`flex items-center p-2 rounded-lg border-2 cursor-pointer transition
                          ${
                            termine
                              ? isCorrect
                                ? 'border-green-500 bg-green-50 text-green-800'
                                : isWrong
                                ? 'border-red-500 bg-red-50 text-red-700 line-through'
                                : 'border-gray-200'
                              : isSelected
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:bg-gray-100'
                          }
                        `}
                      >
                        <input
                          type="radio"
                          className="sr-only"
                          name={`question-${q.id}`}
                          value={opt.id}
                          checked={isSelected}
                          onChange={() => {
                            setReponses((prev) => ({ ...prev, [q.id]: opt.id }))
                            setTermine(false)
                          }}
                          disabled={termine}
                        />
                        <div className="w-4 h-4 mr-3 border rounded-full flex items-center justify-center">
                          {isSelected && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                        </div>
                        <span>{opt.text}</span>
                      </label>
                    )
                  })}
                </div>

                {termine && !estCorrect && reponseUtilisateur && (
                  <div className="mt-3 text-sm text-yellow-800 bg-yellow-50 p-3 border-l-4 border-yellow-400 rounded">
                    ✅ Réponse correcte :{' '}
                    <span className="font-semibold text-green-700">
                      {q.options.find((o) => o.id === bonneReponse)?.text}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bouton Terminer */}
        {!termine && Object.keys(reponses).length === questions.length && (
          <div className="text-center mt-8">
            <button
              onClick={handleTerminer}
              className="px-8 py-3 text-lg font-semibold bg-gradient-to-r from-green-500 to-green-600 text-white rounded hover:from-green-600 hover:to-green-700"
            >
              Terminer le Quiz
            </button>
          </div>
        )}

        {/* Résultat final */}
        {termine && (
          <div className="mt-10 text-center">
            <button
              onClick={() => {
                setReponses({})
                setScore(0)
                setTermine(false)
              }}
              className="px-6 py-3 border rounded-lg text-gray-800 hover:bg-gray-100 transition"
            >
              Recommencer ce niveau
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
