
// import React, { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { quizHydrocarbures } from './quiscarburedata'

// export default function QuizAcarbure() {
//   const navigate = useNavigate()

//   const niveaux = [
//     { key: 'facile', label: 'Facile', color: 'bg-green-500' },
//     { key: 'moyen', label: 'Moyen', color: 'bg-yellow-500' },
//     { key: 'complique', label: 'Difficile', color: 'bg-red-500' },
//   ]

//   const [niveau, setNiveau] = useState('facile')
//   const [reponses, setReponses] = useState({})
//   const [score, setScore] = useState(0)
//   const [termine, setTermine] = useState(false)

//   const questions = quizHydrocarbures[niveau]
//   const progress = (Object.keys(reponses).length / questions.length) * 100

//   useEffect(() => {
//     let total = 0
//     questions.forEach((q) => {
//       if (reponses[q.id] === q.correctOptionId) total++
//     })
//     setScore(total)
//   }, [reponses, questions])

//   const changerNiveau = (niv) => {
//     setNiveau(niv)
//     setReponses({})
//     setScore(0)
//     setTermine(false)
//   }

//   const handleTerminer = () => {
//     setTermine(true)
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative px-4">

//       <main className="max-w-4xl mx-auto pt-28 pb-10">
//         {/* Header */}
//         <header className="text-center mb-6">
//           <h1 className="text-3xl font-bold text-gray-800 mb-1">📘 </h1>
//           <p className="text-gray-600">Testez vos connaissances</p>
//           {termine && (
//             <p className="mt-4 text-lg font-semibold text-blue-700">
//               Score : {score} / {questions.length}
//             </p>
//           )}
//         </header>

//         {/* Boutons de niveau */}
//         <div className="flex justify-center gap-4 mb-6">
//           {niveaux.map((niv, i) => (
//             <button
//               key={niv.key}
//               onClick={() => changerNiveau(niv.key)}
//               className={`w-16 h-16 rounded-full flex flex-col justify-center items-center font-bold text-sm shadow-md transition-all duration-300
//                 ${niveau === niv.key ? `${niv.color} text-white scale-110` : 'bg-gray-100 text-gray-800 hover:bg-gray-200 hover:scale-105'}`}
//             >
//               <span className="text-xl">{i + 1}</span>
//               <span className="text-xs">{niv.label}</span>
//             </button>
//           ))}
//         </div>

//         {/* Barre de progression */}
//         <div className="bg-white p-4 rounded shadow mb-6">
//           <div className="flex justify-between text-sm text-gray-700 mb-2">
//             <span>Progression</span>
//             <span>{Object.keys(reponses).length} / {questions.length}</span>
//           </div>
//           <div className="w-full bg-gray-200 h-2 rounded-full">
//             <div
//               className="h-2 rounded-full bg-blue-600 transition-all"
//               style={{ width: `${progress}%` }}
//             />
//           </div>
//         </div>

//         {/* Questions */}
//         <div className="space-y-4">
//           {questions.map((q) => {
//             const bonneReponse = q.correctOptionId
//             const reponseUtilisateur = reponses[q.id]
//             const estCorrect = reponseUtilisateur === bonneReponse

//             return (
//               <div key={q.id} className="bg-white p-4 rounded shadow-sm hover:shadow transition">
//                 <p className="font-semibold mb-3 text-center">{q.id}. {q.question}</p>
//                 <div className="space-y-2">
//                   {q.options.map((opt) => {
//                     const isSelected = reponses[q.id] === opt.id
//                     const isCorrect = opt.id === bonneReponse
//                     const isWrong = termine && isSelected && !isCorrect

//                     return (
//                       <label
//                         key={opt.id}
//                         className={`flex items-center p-2 rounded-lg border-2 cursor-pointer transition
//                           ${
//                             termine
//                               ? isCorrect
//                                 ? 'border-green-500 bg-green-50 text-green-800'
//                                 : isWrong
//                                 ? 'border-red-500 bg-red-50 text-red-700 line-through'
//                                 : 'border-gray-200'
//                               : isSelected
//                               ? 'border-blue-500 bg-blue-50'
//                               : 'border-gray-200 hover:bg-gray-100'
//                           }
//                         `}
//                       >
//                         <input
//                           type="radio"
//                           className="sr-only"
//                           name={`question-${q.id}`}
//                           value={opt.id}
//                           checked={isSelected}
//                           onChange={() => {
//                             setReponses((prev) => ({ ...prev, [q.id]: opt.id }))
//                             setTermine(false)
//                           }}
//                           disabled={termine}
//                         />
//                         <div className="w-4 h-4 mr-3 border rounded-full flex items-center justify-center">
//                           {isSelected && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
//                         </div>
//                         <span>{opt.text}</span>
//                       </label>
//                     )
//                   })}
//                 </div>

//                 {termine && !estCorrect && reponseUtilisateur && (
//                   <div className="mt-3 text-sm text-yellow-800 bg-yellow-50 p-3 border-l-4 border-yellow-400 rounded">
//                     ✅ Réponse correcte :{' '}
//                     <span className="font-semibold text-green-700">
//                       {q.options.find((o) => o.id === bonneReponse)?.text}
//                     </span>
//                   </div>
//                 )}
//               </div>
//             )
//           })}
//         </div>

//         {/* Bouton Terminer */}
//         {!termine && Object.keys(reponses).length === questions.length && (
//           <div className="text-center mt-8">
//             <button
//               onClick={handleTerminer}
//               className="px-8 py-3 text-lg font-semibold bg-gradient-to-r from-green-500 to-green-600 text-white rounded hover:from-green-600 hover:to-green-700"
//             >
//               Terminer le Quiz
//             </button>
//           </div>
//         )}

//         {/* Résultat final */}
//         {termine && (
//           <div className="mt-10 text-center">
//             <button
//               onClick={() => {
//                 setReponses({})
//                 setScore(0)
//                 setTermine(false)
//               }}
//               className="px-6 py-3 border rounded-lg text-gray-800 hover:bg-gray-100 transition"
//             >
//               Recommencer ce niveau
//             </button>
//           </div>
//         )}
//       </main>
//     </div>
//   )
// }



"use client"

import { useState, useEffect } from "react"
import { ArrowLeft } from 'react-feather';
import { quizHydrocarbures } from "./quiscarburedata"

export default function QuizHydrocarbures() {
  const niveaux = [
    { key: "facile", label: "Facile", color: "bg-green-500", icon: "🟢" },
    { key: "moyen", label: "Moyen", color: "bg-yellow-500", icon: "🟡" },
    { key: "complique", label: "Difficile", color: "bg-red-500", icon: "🔴" },
  ]

  const [niveau, setNiveau] = useState("facile")
  const [reponses, setReponses] = useState({})
  const [score, setScore] = useState(0)
  const [termine, setTermine] = useState(false)
  const [tempsEcoule, setTempsEcoule] = useState(0)
  const [quizDemarre, setQuizDemarre] = useState(false)

  const questions = quizHydrocarbures[niveau]
  const progress = (Object.keys(reponses).length / questions.length) * 100

  // Timer
  useEffect(() => {
    let interval = null
    if (quizDemarre && !termine) {
      interval = setInterval(() => {
        setTempsEcoule((temps) => temps + 1)
      }, 1000)
    } else if (termine) {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [quizDemarre, termine])

  // Calcul du score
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
    setTempsEcoule(0)
    setQuizDemarre(false)
  }

  const demarrerQuiz = () => {
    setQuizDemarre(true)
    setTempsEcoule(0)
  }

  const handleTerminer = () => {
    setTermine(true)
    setQuizDemarre(false)
  }

  const formatTemps = (secondes) => {
    const mins = Math.floor(secondes / 60)
    const secs = secondes % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getScoreMessage = () => {
    const pourcentage = (score / questions.length) * 100
    if (pourcentage >= 90)
      return { message: "🏆 Excellent ! Vous maîtrisez parfaitement le chapitre !", color: "text-green-600" }
    if (pourcentage >= 80)
      return { message: "🎉 Très bien ! Vous avez une bonne compréhension du sujet.", color: "text-green-600" }
    if (pourcentage >= 60)
      return { message: "👍 Bien ! Il y a encore quelques points à revoir.", color: "text-yellow-600" }
    if (pourcentage >= 40)
      return { message: "📚 Passable. Une révision du chapitre serait bénéfique.", color: "text-orange-600" }
    return { message: "📖 Il faut revoir le chapitre en profondeur.", color: "text-red-600" }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative px-4">
   <button
  onClick={() => window.history.back()}
  className="fixed top-16 left-6 z-50 p-3 bg-purple-600 text-white rounded-full shadow-lg hover:shadow-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-110"
>
  <ArrowLeft size={24} />
</button>


      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl">⚗️</div>
        <div className="absolute top-32 right-20 text-4xl">🧪</div>
        <div className="absolute bottom-20 left-20 text-5xl">🔬</div>
        <div className="absolute bottom-32 right-10 text-3xl">⚛️</div>
      </div>

      <main className="max-w-5xl mx-auto pt-8 pb-10 relative z-10">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="mb-4">
            <span className="text-6xl">🧪</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Quiz Hydrocarbures</h1>
          <p className="text-gray-600 text-lg">Testez vos connaissances sur les composés organiques</p>

          {termine && (
            <div className="mt-6 bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
              <div className="text-3xl font-bold text-blue-700 mb-2">
                {score} / {questions.length}
              </div>
              <div className="text-lg mb-2">Temps : {formatTemps(tempsEcoule)}</div>
              <div className={`text-sm ${getScoreMessage().color} font-medium`}>{getScoreMessage().message}</div>
            </div>
          )}
        </header>

        {/* Boutons de niveau */}
        <div className="flex justify-center gap-6 mb-8">
          {niveaux.map((niv, i) => (
            <button
              key={niv.key}
              onClick={() => changerNiveau(niv.key)}
              className={`relative group transition-all duration-300 transform hover:scale-105
                ${niveau === niv.key ? "scale-110" : ""}`}
            >
              <div
                className={`w-20 h-20 rounded-full flex flex-col justify-center items-center font-bold text-sm shadow-lg transition-all duration-300
                ${
                  niveau === niv.key
                    ? `${niv.color} text-white shadow-xl`
                    : "bg-white text-gray-700 hover:bg-gray-50 group-hover:shadow-xl"
                }`}
              >
                <span className="text-2xl mb-1">{niv.icon}</span>
                <span className="text-xs font-semibold">{niv.label}</span>
              </div>
              {niveau === niv.key && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Info du niveau actuel */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-4 bg-white rounded-full px-6 py-3 shadow-md">
            <span className="font-semibold text-gray-700">Niveau : {niveaux.find((n) => n.key === niveau)?.label}</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600">{questions.length} questions</span>
            {quizDemarre && (
              <>
                <span className="text-gray-500">•</span>
                <span className="text-blue-600 font-mono">{formatTemps(tempsEcoule)}</span>
              </>
            )}
          </div>
        </div>

        {/* Barre de progression */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between text-sm text-gray-700 mb-3">
            <span className="font-semibold">Progression</span>
            <span className="font-mono">
              {Object.keys(reponses).length} / {questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-gray-500 text-center">{progress.toFixed(0)}% complété</div>
        </div>

        {/* Bouton démarrer */}
        {!quizDemarre && Object.keys(reponses).length === 0 && (
          <div className="text-center mb-8">
            <button
              onClick={demarrerQuiz}
              className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              🚀 Commencer le Quiz
            </button>
          </div>
        )}

        {/* Questions */}
        {(quizDemarre || Object.keys(reponses).length > 0) && (
          <div className="space-y-6">
            {questions.map((q) => {
              const bonneReponse = q.correctOptionId
              const reponseUtilisateur = reponses[q.id]
              const estCorrect = reponseUtilisateur === bonneReponse

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {q.id}
                      </div>
                      <p className="font-semibold text-gray-800 text-lg leading-relaxed">{q.question}</p>
                    </div>

                    <div className="space-y-3 ml-12">
                      {q.options.map((opt) => {
                        const isSelected = reponses[q.id] === opt.id
                        const isCorrect = opt.id === bonneReponse
                        const isWrong = termine && isSelected && !isCorrect

                        return (
                          <label
                            key={opt.id}
                            className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-sm
                              ${
                                termine
                                  ? isCorrect
                                    ? "border-green-400 bg-green-50 text-green-800 shadow-sm"
                                    : isWrong
                                      ? "border-red-400 bg-red-50 text-red-700"
                                      : "border-gray-200 bg-gray-50"
                                  : isSelected
                                    ? "border-blue-400 bg-blue-50 text-blue-800 shadow-sm"
                                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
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
                                if (!quizDemarre) demarrerQuiz()
                                setReponses((prev) => ({ ...prev, [q.id]: opt.id }))
                                setTermine(false)
                              }}
                              disabled={termine}
                            />
                            <div
                              className={`w-5 h-5 mr-4 border-2 rounded-full flex items-center justify-center transition-all
                              ${
                                isSelected
                                  ? termine
                                    ? isCorrect
                                      ? "border-green-500 bg-green-500"
                                      : "border-red-500 bg-red-500"
                                    : "border-blue-500 bg-blue-500"
                                  : "border-gray-300"
                              }`}
                            >
                              {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                              {termine && isCorrect && !isSelected && (
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                              )}
                            </div>
                            <span className={`flex-1 ${isWrong ? "line-through" : ""}`}>{opt.text}</span>
                            {termine && isCorrect && <span className="text-green-600 font-bold ml-2">✓</span>}
                            {termine && isWrong && <span className="text-red-600 font-bold ml-2">✗</span>}
                          </label>
                        )
                      })}
                    </div>

                    {termine && !estCorrect && reponseUtilisateur && (
                      <div className="mt-4 ml-12 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                        <div className="flex items-start gap-2">
                          <span className="text-yellow-600 font-bold">💡</span>
                          <div>
                            <p className="text-sm text-yellow-800 font-medium">
                              Réponse correcte :
                              <span className="font-bold text-green-700 ml-1">
                                {q.options.find((o) => o.id === bonneReponse)?.text}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Bouton Terminer */}
        {!termine && Object.keys(reponses).length === questions.length && quizDemarre && (
          <div className="text-center mt-10">
            <button
              onClick={handleTerminer}
              className="px-10 py-4 text-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              🏁 Terminer le Quiz
            </button>
          </div>
        )}

        {/* Actions finales */}
        {termine && (
          <div className="mt-10 text-center space-y-4">
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  setReponses({})
                  setScore(0)
                  setTermine(false)
                  setTempsEcoule(0)
                  setQuizDemarre(false)
                }}
                className="px-6 py-3 bg-white border-2 border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium"
              >
                🔄 Recommencer ce niveau
              </button>

              {niveau !== "complique" && score >= questions.length * 0.7 && (
                <button
                  onClick={() => {
                    const nextLevel = niveau === "facile" ? "moyen" : "complique"
                    changerNiveau(nextLevel)
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-medium"
                >
                  🚀 Niveau suivant
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

 
