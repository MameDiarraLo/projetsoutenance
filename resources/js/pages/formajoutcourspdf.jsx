"use client"

import { useState } from "react"

export default function AjouterCours() {
  const [matiere, setMatiere] = useState("")
  const [nom, setNom] = useState("")
  const [fichier, setFichier] = useState(null)
  const [message, setMessage] = useState("")
  const [erreurs, setErreurs] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")
    setErreurs({})
    setIsLoading(true)

    if (!fichier) {
      setErreurs({ fichier: "Veuillez choisir un fichier PDF." })
      setMessage("Veuillez choisir un fichier PDF.")
      setIsLoading(false)
      return
    }

    const formData = new FormData()
    formData.append("matiere", matiere)
    formData.append("nom", nom)
    formData.append("fichier", fichier)

    const token = localStorage.getItem("token") // Récupération du token JWT

    try {
      const response = await fetch("http://127.0.0.1:8000/api/courspdf", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`, // Envoi du token dans le header
          // Ne pas définir Content-Type, fetch gère ça automatiquement avec FormData
        },
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message || "Cours ajouté avec succès !")
        setMatiere("")
        setNom("")
        setFichier(null)
        // Réinitialiser l'input de type file
        const fileInput = document.getElementById("fichier")
        if (fileInput) fileInput.value = ""
      } else if (response.status === 422) {
        setErreurs(data.errors || {})
        setMessage("Veuillez corriger les erreurs dans le formulaire.")
      } else if (response.status === 409) {
        setErreurs({ fichier: data.message })
        setMessage(data.message)
      } else if (response.status === 401) {
        setMessage("Utilisateur non authentifié. Veuillez vous reconnecter.")
      } else {
        setMessage(data.message || "Erreur inattendue, réessayez.")
      }
    } catch (error) {
      console.error("Erreur réseau ou serveur:", error)
      setMessage("Erreur réseau, vérifiez votre connexion ou le serveur.")
    } finally {
      setIsLoading(false)
    }
  }

  // Helper component for error messages
  const ErrorMessage = ({ message }) => (
    <p className="mt-2 text-red-600 text-sm flex items-center">
      <svg
        className="w-4 h-4 mr-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        ></path>
      </svg>
      {message}
    </p>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-700 rounded-full mb-3 shadow-xl transform hover:scale-105 transition-transform duration-300">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.206 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.832 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.794 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.168 18 16.5 18s-3.332.477-4.5 1.253"
              ></path>
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-800 mb-2 animate-fade-in leading-tight">
            Ajouter un nouveau cours
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Téléchargez et organisez vos ressources pédagogiques au format PDF.
          </p>
        </div>

        {/* Message de statut */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl text-base shadow-lg animate-fade-in ${message.includes("succès")
              ? "bg-green-50 border border-green-300 text-green-800"
              : "bg-red-50 border border-red-300 text-red-800"
              }`}
            role="alert"
          >
            <div className="flex items-center space-x-3">
              {message.includes("succès") ? (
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
              ) : (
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
              )}
              <span className="font-semibold">{message}</span>
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 px-6 py-4">
            <div className="flex items-center space-x-3">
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
                  d="M12 6.253v13m0-13C10.832 5.477 9.206 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.832 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.794 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.168 18 16.5 18s-3.332.477-4.5 1.253"
                ></path>
              </svg>
              <h2 className="text-xl font-bold text-white">Détails du Cours</h2>
            </div>
          </div>
          <form onSubmit={handleSubmit} encType="multipart/form-data" className="p-6 space-y-6">
            {/* <div>
              <label htmlFor="matiere" className="block text-base font-medium text-gray-700 mb-2">
                Matière
              </label>
              <input
                type="text"
                id="matiere"
                value={matiere}
                onChange={(e) => setMatiere(e.target.value)}
                required
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 bg-gray-50 focus:bg-white text-base shadow-sm ${erreurs.matiere ? "border-red-500 ring-red-200" : "border-gray-300"
                  }`}
                placeholder="Exemple : Physique"
              />
              {erreurs.matiere && <ErrorMessage message={erreurs.matiere[0]} />}
            </div> */}

            <div>
              <label htmlFor="nom" className="block text-base font-medium text-gray-700 mb-2">
                Nom du cours (Chapitre)
              </label>
              <select
                id="nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                required
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 bg-gray-50 focus:bg-white text-base shadow-sm ${erreurs.nom ? "border-red-500 ring-red-200" : "border-gray-300"
                  }`}
              >
                <option value="">-- Sélectionnez un chapitre --</option>
                <option value="acidebase">Acide-Base</option>
                <option value="solutionaqueuse">Solution Aqueuse</option>
                <option value="metauxuseul">Métaux Usuel</option>
                <option value="hydrocarbure">Hydrocarbure</option>
              </select>
              {erreurs.nom && <ErrorMessage message={erreurs.nom[0]} />}
            </div>

            <div>
              <label htmlFor="fichier" className="block text-base font-medium text-gray-700 mb-2">
                Fichier PDF
              </label>
              <input
                type="file"
                id="fichier"
                accept="application/pdf"
                onChange={(e) => setFichier(e.target.files[0])}
                required
                className={`w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 file:transition-colors file:duration-200 cursor-pointer ${erreurs.fichier ? "border-red-500 ring-red-200" : ""
                  }`}
              />
              {erreurs.fichier && <ErrorMessage message={erreurs.fichier} />}
            </div>

            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-500 transform hover:scale-[1.01] transition-all duration-200 shadow-lg text-lg disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-3"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Ajout en cours...</span>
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
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      ></path>
                    </svg>
                    <span>Ajouter le Cours</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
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
    </div>
  )
}
