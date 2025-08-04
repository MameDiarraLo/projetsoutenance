// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// export default function AjouterSimulation() {
//   const [titre, setTitre] = useState('');
//   const [description, setDescription] = useState('');
//   const [zipFile, setZipFile] = useState(null);
//   const [message, setMessage] = useState('');
//   const [userId, setUserId] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const userStr = localStorage.getItem('user');
//     if (userStr) {
//       try {
//         const user = JSON.parse(userStr);
//         setUserId(user.id);
//       } catch (err) {
//         console.error("Erreur parsing user localStorage :", err);
//       }
//     }
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     if (!titre.trim() || !zipFile || !userId) {
//       setMessage('Veuillez remplir tous les champs obligatoires.');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('titre', titre);
//     formData.append('description', description);
//     formData.append('zip', zipFile);
//     formData.append('utilisateur_id', userId);

//     try {
//       setLoading(true);
//       const res = await axios.post('http://localhost:8000/api/simulations', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',

//         },

//       });
//       console.log("Envoi des données :", formData);

//       setMessage('✅ Simulation ajoutée avec succès !');
//       setTitre('');
//       setDescription('');
//       setZipFile(null);
//     } catch (error) {
//       if (error.response) {
//         console.error("Erreur Laravel :", error.response.data);
//         setMessage(`❌ ${error.response.data.message || 'Erreur Laravel.'}`);
//       } else if (error.request) {
//         console.error("Aucune réponse reçue du serveur :", error.request);
//         setMessage("❌ Aucune réponse du serveur.");
//       } else {
//         console.error("Erreur pendant la requête :", error.message);
//         setMessage("❌ Erreur inconnue : " + error.message);
//       }
//     }

//   };

//   return (
//     <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-10">
//       <h2 className="text-2xl font-bold mb-4">Ajouter une simulation</h2>
//       {message && <p className="mb-4 text-red-600">{message}</p>}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block mb-1 font-semibold">Titre *</label>
//           <input
//             type="text"
//             value={titre}
//             onChange={(e) => setTitre(e.target.value)}
//             className="w-full p-2 border rounded"
//             required
//           />
//         </div>

//         <div>
//           <label className="block mb-1 font-semibold">Description</label>
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             className="w-full p-2 border rounded"
//             rows={3}
//           />
//         </div>

//         <div>
//           <label className="block mb-1 font-semibold">Fichier ZIP *</label>
//           <input
//             type="file"
//             accept=".zip"
//             onChange={(e) => setZipFile(e.target.files[0])}
//             className="w-full"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           {loading ? 'Envoi...' : 'Ajouter la simulation'}
//         </button>
//       </form>
//     </div>
//   );
// }



// "use client"

// import { useState, useEffect } from "react"
// import axios from "axios"

// export default function AjouterSimulation() {
//   const [titre, setTitre] = useState("")
//   const [description, setDescription] = useState("")
//   const [zipFile, setZipFile] = useState(null)
//   const [message, setMessage] = useState("")
//   const [userId, setUserId] = useState(null)
//   const [loading, setLoading] = useState(false)

//   useEffect(() => {
//     const userStr = localStorage.getItem("user")
//     if (userStr) {
//       try {
//         const user = JSON.parse(userStr)
//         setUserId(user.id)
//       } catch (err) {
//         console.error("Erreur parsing user localStorage :", err)
//         setMessage("Erreur de chargement des informations utilisateur.")
//       }
//     } else {
//       setMessage("Utilisateur non connecté. Veuillez vous authentifier.")
//     }
//   }, [])

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setMessage("")
//     setLoading(true)

//     if (!titre.trim() || !zipFile || !userId) {
//       setMessage("❌ Veuillez remplir tous les champs obligatoires et être connecté.")
//       setLoading(false)
//       return
//     }

//     const formData = new FormData()
//     formData.append("titre", titre)
//     formData.append("description", description)
//     formData.append("zip", zipFile)
//     formData.append("utilisateur_id", userId)

//     try {
//       const res = await axios.post("http://localhost:8000/api/simulations", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       })
//       console.log("Envoi des données :", formData)
//       setMessage("✅ Simulation ajoutée avec succès !")
//       setTitre("")
//       setDescription("")
//       setZipFile(null)
//       // Réinitialiser l'input de type file
//       const fileInput = document.getElementById("zipFile")
//       if (fileInput) fileInput.value = ""
//     } catch (error) {
//       if (error.response) {
//         console.error("Erreur Laravel :", error.response.data)
//         setMessage(`❌ ${error.response.data.message || "Erreur du serveur."}`)
//       } else if (error.request) {
//         console.error("Aucune réponse reçue du serveur :", error.request)
//         setMessage("❌ Aucune réponse du serveur. Vérifiez votre connexion.")
//       } else {
//         console.error("Erreur pendant la requête :", error.message)
//         setMessage("❌ Erreur inconnue : " + error.message)
//       }
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
//       <div className="max-w-xl w-full mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-700 rounded-full mb-3 shadow-xl transform hover:scale-105 transition-transform duration-300">
//             <svg
//               className="w-8 h-8 text-white"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 17v-5m3 5v-5m3 5v-5M9 21h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z"
//               ></path>
//             </svg>
//           </div>
//           <h1 className="text-4xl font-extrabold text-gray-800 mb-2 animate-fade-in leading-tight">
//             Ajouter une nouvelle simulation
//           </h1>
//           <p className="text-gray-600 text-lg max-w-xl mx-auto">
//             Téléchargez vos fichiers de simulation au format ZIP.
//           </p>
//         </div>

//         {/* Message de statut */}
//         {message && (
//           <div
//             className={`mb-6 p-4 rounded-xl text-base shadow-lg animate-fade-in ${message.includes("✅")
//                 ? "bg-green-50 border border-green-300 text-green-800"
//                 : "bg-red-50 border border-red-300 text-red-800"
//               }`}
//             role="alert"
//           >
//             <div className="flex items-center space-x-3">
//               {message.includes("✅") ? (
//                 <svg
//                   className="w-6 h-6 text-green-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
//                   ></path>
//                 </svg>
//               ) : (
//                 <svg
//                   className="w-6 h-6 text-red-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
//                   ></path>
//                 </svg>
//               )}
//               <span className="font-semibold">{message}</span>
//             </div>
//           </div>
//         )}

//         {/* Form Container */}
//         <div className="bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-purple-700 px-6 py-4">
//             <div className="flex items-center space-x-3">
//               <svg
//                 className="w-7 h-7 text-white"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 17v-5m3 5v-5m3 5v-5M9 21h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z"
//                 ></path>
//               </svg>
//               <h2 className="text-xl font-bold text-white">Détails de la Simulation</h2>
//             </div>
//           </div>
//           <form onSubmit={handleSubmit} encType="multipart/form-data" className="p-6 space-y-6">
//             <div>
//               <label htmlFor="titre" className="block text-base font-medium text-gray-700 mb-2">
//                 Titre de la simulation <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="titre"
//                 value={titre}
//                 onChange={(e) => setTitre(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 bg-gray-50 focus:bg-white text-base shadow-sm border-gray-300"
//                 placeholder="Exemple : Simulation de la chute libre"
//               />
//             </div>

//             <div>
//               <label htmlFor="description" className="block text-base font-medium text-gray-700 mb-2">
//                 Description
//               </label>
//               <textarea
//                 id="description"
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 bg-gray-50 focus:bg-white text-base shadow-sm border-gray-300"
//                 rows={3}
//                 placeholder="Décrivez brièvement le contenu de la simulation..."
//               />
//             </div>

//             <div>
//               <label htmlFor="zipFile" className="block text-base font-medium text-gray-700 mb-2">
//                 Fichier ZIP de la simulation <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="file"
//                 id="zipFile"
//                 accept=".zip"
//                 onChange={(e) => setZipFile(e.target.files[0])}
//                 required
//                 className="w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 file:transition-colors file:duration-200 cursor-pointer"
//               />
//             </div>

//             <div className="pt-6 border-t border-gray-200">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-500 transform hover:scale-[1.01] transition-all duration-200 shadow-lg text-lg disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-3"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     <span>Envoi en cours...</span>
//                   </>
//                 ) : (
//                   <>
//                     <svg
//                       className="w-6 h-6"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M12 6v6m0 0v6m0-6h6m-6 0H6"
//                       ></path>
//                     </svg>
//                     <span>Ajouter la Simulation</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//       <style jsx>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fade-in {
//           animation: fade-in 0.3s ease-out;
//         }
//       `}</style>
//     </div>
//   )
// }


"use client"

import { useState, useEffect } from "react"
import axios from "axios"

export default function AjouterSimulation() {
  const [titre, setTitre] = useState("")
  const [description, setDescription] = useState("")
  const [zipFile, setZipFile] = useState(null)
  const [message, setMessage] = useState("")
  const [userId, setUserId] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      try {
        const user = JSON.parse(userStr)
        setUserId(user.id)
      } catch (err) {
        console.error("Erreur parsing user localStorage :", err)
        setMessage("Erreur de chargement des informations utilisateur.")
      }
    } else {
      setMessage("Utilisateur non connecté. Veuillez vous authentifier.")
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")
    setLoading(true)

    if (!titre.trim() || !zipFile || !userId) {
      setMessage("❌ Veuillez remplir tous les champs obligatoires et être connecté.")
      setLoading(false)
      return
    }

    const formData = new FormData()
    formData.append("titre", titre)
    formData.append("description", description)
    formData.append("zip", zipFile)
    formData.append("utilisateur_id", userId)

    try {
      const res = await axios.post("http://localhost:8000/api/simulations", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      console.log("Envoi des données :", formData)
      setMessage("✅ Simulation ajoutée avec succès !")
      setTitre("")
      setDescription("")
      setZipFile(null)
      // Réinitialiser l'input de type file
      const fileInput = document.getElementById("zipFile")
      if (fileInput) fileInput.value = ""
    } catch (error) {
      if (error.response) {
        console.error("Erreur Laravel :", error.response.data)
        setMessage(`❌ ${error.response.data.message || "Erreur du serveur."}`)
      } else if (error.request) {
        console.error("Aucune réponse reçue du serveur :", error.request)
        setMessage("❌ Aucune réponse du serveur. Vérifiez votre connexion.")
      } else {
        console.error("Erreur pendant la requête :", error.message)
        setMessage("❌ Erreur inconnue : " + error.message)
      }
    } finally {
      setLoading(false)
    }
  }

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
                d="M9 17v-5m3 5v-5m3 5v-5M9 21h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-800 mb-2 animate-fade-in leading-tight">
            Ajouter une nouvelle simulation
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Téléchargez vos fichiers de simulation au format ZIP.
          </p>
        </div>

        {/* Message de statut */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl text-base shadow-lg animate-fade-in ${message.includes("✅")
                ? "bg-green-50 border border-green-300 text-green-800"
                : "bg-red-50 border border-red-300 text-red-800"
              }`}
            role="alert"
          >
            <div className="flex items-center space-x-3">
              {message.includes("✅") ? (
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
                  d="M9 17v-5m3 5v-5m3 5v-5M9 21h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
              <h2 className="text-xl font-bold text-white">Détails de la Simulation</h2>
            </div>
          </div>
          <form onSubmit={handleSubmit} encType="multipart/form-data" className="p-6 space-y-6">
            <div>
              <label htmlFor="titre" className="block text-base font-medium text-gray-700 mb-2">
                Titre de la simulation <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="titre"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 bg-gray-50 focus:bg-white text-base shadow-sm border-gray-300"
                placeholder="Exemple : Simulation de la chute libre"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-base font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 bg-gray-50 focus:bg-white text-base shadow-sm border-gray-300"
                rows={3}
                placeholder="Décrivez brièvement le contenu de la simulation..."
              />
            </div>

            <div>
              <label htmlFor="zipFile" className="block text-base font-medium text-gray-700 mb-2">
                Fichier ZIP de la simulation <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                id="zipFile"
                accept=".zip"
                onChange={(e) => setZipFile(e.target.files[0])}
                required
                className="w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 file:transition-colors file:duration-200 cursor-pointer"
              />
            </div>

            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-500 transform hover:scale-[1.01] transition-all duration-200 shadow-lg text-lg disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-3"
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
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      ></path>
                    </svg>
                    <span>Ajouter la Simulation</span>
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
