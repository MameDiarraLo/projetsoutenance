

"use client"
import { useState } from "react"

export default function AjouterNote({ onNoteAjoutee }) {
  const [titre, setTitre] = useState("")
  const [description, setDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setShowSuccess(false)
    setShowError(false)
    setErrorMessage("")

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://127.0.0.1:8000/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ titre, description }),
      })
      const data = await response.json()

      if (response.ok) {
        setShowSuccess(true)
        setTitre("")
        setDescription("")
        if (onNoteAjoutee) onNoteAjoutee()
        setTimeout(() => setShowSuccess(false), 3000)
      } else {
        setErrorMessage("Erreur : " + (data.message || "Une erreur est survenue."))
        setShowError(true)
        setTimeout(() => setShowError(false), 5000)
      }
    } catch (error) {
      setErrorMessage("Erreur réseau : " + (error.message || "Impossible de se connecter au serveur."))
      setShowError(true)
      setTimeout(() => setShowError(false), 5000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-4 flex flex-col justify-center items-center">
      <div className="max-w-xl w-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full mb-2 shadow-lg">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              ></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Créer une nouvelle note</h1>
          <p className="text-gray-600 text-sm">Organisez vos idées importantes et ne manquez rien.</p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded-xl text-xs shadow-md">
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-green-600"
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
              <span className="font-semibold text-green-700">Note ajoutée avec succès !</span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {showError && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded-xl text-xs shadow-md">
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-red-600"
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
              <span className="font-semibold text-red-700">{errorMessage}</span>
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-auto max-h-[60vh]">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-3 flex items-center space-x-2">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              ></path>
            </svg>
            <h2 className="text-lg font-semibold text-white">Nouvelle Note</h2>
          </div>
          <form onSubmit={handleSubmit} className="p-4 space-y-4">
            {/* Titre Input */}
            <div className="space-y-1">
              <label htmlFor="titre" className="block text-xs font-medium text-gray-700">
                Titre de la note
              </label>
              <input
                id="titre"
                type="text"
                placeholder="Entrez le titre de votre note..."
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white text-sm shadow-sm"
              />
            </div>
            {/* Description Textarea */}
            <div className="space-y-1">
              <label htmlFor="description" className="block text-xs font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                placeholder="Décrivez votre note en détail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white resize-y text-sm shadow-sm"
              />
            </div>
            {/* Character Counter */}
            <div className="flex justify-between items-center text-xs text-gray-500 font-medium">
              <span>Titre: {titre.length} caractères</span>
              <span>Description: {description.length} caractères</span>
            </div>
            {/* Submit Button */}
            <div className="pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={isLoading || !titre.trim() || !description.trim()}
                className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold rounded-md hover:from-blue-700 hover:to-indigo-800 disabled:from-gray-400 disabled:to-gray-500 transition-transform duration-200 shadow-md disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Ajout en cours...</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      ></path>
                    </svg>
                    <span>Ajouter la Note</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-4 text-gray-500 text-xs">
          <p className="flex items-center justify-center space-x-1">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
              ></path>
            </svg>
            <span>Conseil : Utilisez des titres descriptifs pour retrouver vos notes facilement.</span>
          </p>
        </div>
      </div>
    </div>
  )
}
