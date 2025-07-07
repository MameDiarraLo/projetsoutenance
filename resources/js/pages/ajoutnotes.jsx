
// import { useState } from "react";

// export default function AjouterNote({ onNoteAjoutee }) {
//   const [titre, setTitre] = useState("");
//   const [description, setDescription] = useState("");
//   const token = localStorage.getItem("token");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/notes", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ titre, description }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         alert("Note ajoutée !");
//         setTitre("");
//         setDescription("");
//         if (onNoteAjoutee) onNoteAjoutee(); // déclenche le refresh dans le parent
//       } else {
//         alert("Erreur : " + data.message);
//       }
//     } catch (error) {
//       alert("Erreur réseau : " + error.message);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-4 border rounded-xl shadow">
//       <h2 className="text-xl font-bold mb-2">Ajouter une note</h2>
//       <input
//         type="text"
//         placeholder="Titre"
//         value={titre}
//         onChange={(e) => setTitre(e.target.value)}
//         className="w-full mb-2 p-2 border rounded"
//       />
//       <textarea
//         placeholder="Description"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//         className="w-full mb-2 p-2 border rounded"
//       />
//       <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
//         Ajouter Notes
//       </button>
//     </form>
//   );
// }

"use client"

import { useState } from "react"

export default function AjouterNote({ onNoteAjoutee }) {
  const [titre, setTitre] = useState("")
  const [description, setDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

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

        // Masquer le message de succès après 3 secondes
        setTimeout(() => setShowSuccess(false), 3000)
      } else {
        alert("Erreur : " + data.message)
      }
    } catch (error) {
      alert("Erreur réseau : " + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-3 overflow-hidden">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-2 shadow-lg">
            <div className="note-icon"></div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Créer une nouvelle note</h1>
          <p className="text-gray-600 text-sm">Organisez vos idées importantes</p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-xl shadow-sm animate-fade-in">
            <div className="flex items-center">
              <div className="success-icon mr-2"></div>
              <div>
                <h3 className="text-green-800 font-semibold text-sm">Note ajoutée !</h3>
                <p className="text-green-600 text-xs">Votre note a été sauvegardée.</p>
              </div>
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
            <h2 className="text-xl font-bold text-white flex items-center">
              <div className="form-icon mr-2"></div>
              Nouvelle Note
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Titre Input */}
            <div className="space-y-1">
              <label htmlFor="titre" className="block text-sm font-semibold text-gray-700">
                Titre de la note
              </label>
              <div className="relative">
                <input
                  id="titre"
                  type="text"
                  placeholder="Entrez le titre..."
                  value={titre}
                  onChange={(e) => setTitre(e.target.value)}
                  required
                  className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white shadow-sm text-sm"
                />
                <div className="title-icon"></div>
              </div>
            </div>

            {/* Description Textarea */}
            <div className="space-y-1">
              <label htmlFor="description" className="block text-sm font-semibold text-gray-700">
                Description
              </label>
              <div className="relative">
                <textarea
                  id="description"
                  placeholder="Décrivez votre note..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={3}
                  className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white shadow-sm resize-none text-sm"
                />
                <div className="description-icon"></div>
              </div>
            </div>

            {/* Character Counter */}
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>Titre: {titre.length}</span>
              <span>Description: {description.length}</span>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading || !titre.trim() || !description.trim()}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>Ajout en cours...</span>
                  </>
                ) : (
                  <>
                    <div className="add-icon"></div>
                    <span>Ajouter la Note</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-3 text-gray-500 text-xs">
          <p>💡 Utilisez des titres descriptifs pour retrouver vos notes</p>
        </div>
      </div>

      <style jsx>{`
        /* Hide scrollbars */
        body {
          overflow: hidden;
        }
        
        ::-webkit-scrollbar {
          display: none;
        }
        
        * {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .note-icon {
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 3px;
          position: relative;
        }

        .note-icon::before {
          content: '';
          position: absolute;
          top: 5px;
          left: 3px;
          right: 3px;
          height: 1.5px;
          background: #3b82f6;
          border-radius: 1px;
        }

        .note-icon::after {
          content: '';
          position: absolute;
          top: 10px;
          left: 3px;
          right: 5px;
          height: 1.5px;
          background: #8b5cf6;
          border-radius: 1px;
        }

        .success-icon {
          width: 16px;
          height: 16px;
          border: 2px solid #10b981;
          border-radius: 50%;
          position: relative;
          background: #10b981;
          flex-shrink: 0;
        }

        .success-icon::after {
          content: '';
          position: absolute;
          top: 2px;
          left: 4px;
          width: 3px;
          height: 6px;
          border: solid white;
          border-width: 0 1.5px 1.5px 0;
          transform: rotate(45deg);
        }

        .form-icon {
          width: 16px;
          height: 16px;
          background: white;
          border-radius: 2px;
          position: relative;
          opacity: 0.9;
        }

        .form-icon::before {
          content: '';
          position: absolute;
          top: 3px;
          left: 2px;
          right: 2px;
          height: 1px;
          background: #3b82f6;
          border-radius: 0.5px;
        }

        .form-icon::after {
          content: '';
          position: absolute;
          top: 6px;
          left: 2px;
          right: 4px;
          height: 1px;
          background: #8b5cf6;
          border-radius: 0.5px;
        }

        .title-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 14px;
          height: 14px;
          background: #6b7280;
          border-radius: 2px;
        }

        .title-icon::before {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          right: 2px;
          height: 1px;
          background: white;
          border-radius: 0.5px;
        }

        .title-icon::after {
          content: '';
          position: absolute;
          top: 5px;
          left: 2px;
          right: 3px;
          height: 1px;
          background: white;
          border-radius: 0.5px;
        }

        .description-icon {
          position: absolute;
          left: 12px;
          top: 16px;
          width: 14px;
          height: 14px;
          background: #6b7280;
          border-radius: 2px;
        }

        .description-icon::before {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          right: 2px;
          height: 1px;
          background: white;
          border-radius: 0.5px;
          box-shadow: 0 2px 0 white, 0 4px 0 white, 0 6px 0 white;
        }

        .add-icon {
          width: 14px;
          height: 14px;
          position: relative;
        }

        .add-icon::before,
        .add-icon::after {
          content: '';
          position: absolute;
          background: white;
          border-radius: 1px;
        }

        .add-icon::before {
          top: 6px;
          left: 2px;
          right: 2px;
          height: 2px;
        }

        .add-icon::after {
          top: 2px;
          bottom: 2px;
          left: 6px;
          width: 2px;
        }

        .loading-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        /* Focus States */
        input:focus + .title-icon,
        textarea:focus + .description-icon {
          background: #3b82f6;
        }

        /* Responsive Design */
        @media (max-width: 640px) {
          .h-screen {
            padding: 8px;
          }
        }
      `}</style>
    </div>
  )
}
