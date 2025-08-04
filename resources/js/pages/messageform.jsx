// import React, { useState } from 'react'
// import axios from 'axios'

// export default function EnvoyerCommentaire() {
//   const [message, setMessage] = useState('')
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')
//   const [loading, setLoading] = useState(false)

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     if (!message.trim()) {
//       setError('Le message ne peut pas être vide.')
//       return
//     }

//     setLoading(true)

//     try {
//       const token = localStorage.getItem('token')
//       await axios.post(
//         'http://localhost:8000/api/commentaires',
//         { message },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         }
//       )

//       setSuccess('💬 Message envoyé avec succès !')
//       setMessage('')
//     } catch (err) {
//       setError('❌ Une erreur est survenue lors de l’envoi.')
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-lg bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-200"
//       >
//         <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Laissez un commentaire ✍️</h2>

//         <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
//           Votre message
//         </label>
//         <textarea
//           id="message"
//           rows={5}
//           className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Écrivez votre message ici..."
//           disabled={loading}
//         />

//         {/* Affichage des messages d’état */}
//         {error && <p className="text-red-600 mt-2 text-sm">{error}</p>}
//         {success && <p className="text-green-600 mt-2 text-sm">{success}</p>}

//         <button
//           type="submit"
//           className="mt-6 w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold disabled:opacity-50"
//           disabled={loading}
//         >
//           {loading ? 'Envoi en cours...' : 'Envoyer'}
//         </button>
//       </form>
//     </main>
//   )
// }

"use client"

import { useState } from "react"
import axios from "axios"

export default function EnvoyerCommentaire() {
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!message.trim()) {
      setError("Le message ne peut pas être vide.")
      return
    }

    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      await axios.post(
        "http://localhost:8000/api/commentaires",
        { message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      )
      setSuccess("💬 Message envoyé avec succès ! Merci pour votre feedback.")
      setMessage("")
    } catch (err) {
      setError("❌ Une erreur est survenue lors de l’envoi. Veuillez réessayer.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-yellow-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-6 rounded-2xl shadow-xl border border-emerald-100 transform transition-all duration-300 hover:scale-[1.01]"
      >
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full mb-3 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              ></path>
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2 leading-tight">Laissez un commentaire</h2>
          <p className="text-gray-600 text-base max-w-xs mx-auto">
            Vos retours sont précieux pour nous aider à améliorer.
          </p>
        </div>

        <div className="mb-5">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Votre message
          </label>
          <textarea
            id="message"
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all duration-300 text-gray-800 placeholder-gray-500 resize-y shadow-sm"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Écrivez votre message ici..."
            disabled={loading}
          />
        </div>

        {/* Affichage des messages d’état */}
        {error && (
          <div
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-5 shadow-sm flex items-center space-x-3 animate-fade-in"
            role="alert"
          >
            <svg
              className="w-6 h-6 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {success && (
          <div
            className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative mb-5 shadow-sm flex items-center space-x-3 animate-fade-in"
            role="alert"
          >
            <svg
              className="w-6 h-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <span className="font-semibold">{success}</span>
          </div>
        )}

        <button
          type="submit"
          className="mt-6 w-full py-3 px-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold rounded-xl shadow-lg hover:from-emerald-700 hover:to-teal-800 transition-all duration-300 transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-3"
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Envoi en cours...</span>
            </>
          ) : (
            <>
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <span>Envoyer le message</span>
            </>
          )}
        </button>
      </form>
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </main>
  )
}
