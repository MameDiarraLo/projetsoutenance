
// "use client"
// import { useState, useEffect } from "react"
// import axios from "axios"

// export default function ListeSimulations() {
//   const [simulations, setSimulations] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [erreur, setErreur] = useState(null)
//   const [simulationEnEdition, setSimulationEnEdition] = useState(null) // Pour édition
//   const [form, setForm] = useState({ titre: "", description: "", chemin: "" })

//   useEffect(() => {
//     const fetchSimulations = async () => {
//       setLoading(true)
//       setErreur(null)
//       try {
//         const token = localStorage.getItem("token")
//         const response = await axios.get("http://127.0.0.1:8000/api/simulationssall", {
//           headers: { Authorization: `Bearer ${token}` },
//         })
//         setSimulations(response.data.data)
//       } catch (error) {
//         console.error("Erreur chargement simulations:", error)
//         setErreur("Erreur lors du chargement des simulations.")
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchSimulations()
//   }, [])

//   const handleEditClick = (simulation) => {
//     setSimulationEnEdition(simulation)
//     setForm({
//       titre: simulation.titre,
//       description: simulation.description,
//       chemin: simulation.chemin,
//     })
//   }

//   const handleFormChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleUpdate = async () => {
//     try {
//       const token = localStorage.getItem("token")
//       const response = await axios.put(`http://127.0.0.1:8000/api/admin/simulations/${simulationEnEdition.id}`, form, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       // Mettre à jour la simulation localement
//       const updated = simulations.map((s) => (s.id === simulationEnEdition.id ? response.data.simulation : s))
//       setSimulations(updated)
//       // Réinitialiser
//       setSimulationEnEdition(null)
//       setForm({ titre: "", description: "", chemin: "" })
//       alert("Simulation mise à jour avec succès !")
//     } catch (error) {
//       console.error("Erreur lors de la mise à jour :", error)
//       alert("Échec de la mise à jour !")
//     }
//   }

//   const handleDelete = async (id) => {
//     const confirm = window.confirm("Es-tu sûr de vouloir supprimer cette simulation ?")
//     if (!confirm) return
//     try {
//       const token = localStorage.getItem("token")
//       await axios.delete(`http://127.0.0.1:8000/api/simulations/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       // Mettre à jour l'état en retirant la simulation supprimée
//       setSimulations(simulations.filter((s) => s.id !== id))
//       alert("Simulation supprimée avec succès !")
//     } catch (error) {
//       console.error("Erreur lors de la suppression :", error)
//       alert("La suppression a échoué.")
//     }
//   }

//   // Icône crayon (modifier)
//   const EditIcon = () => (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       className="h-6 w-6 text-blue-500 hover:text-blue-700 transition-colors duration-200 transform hover:scale-110"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={2}
//       role="img"
//       aria-label="Modifier"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M15.232 5.232l3.536 3.536M16 3a2.828 2.828 0 014 4L7 20H3v-4L16 3z"
//       />
//     </svg>
//   )

//   // Icône poubelle (supprimer)
//   const DeleteIcon = () => (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       className="h-6 w-6 text-red-500 hover:text-red-700 transition-colors duration-200 transform hover:scale-110"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={2}
//       role="img"
//       aria-label="Supprimer"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4"
//       />
//     </svg>
//   )

//   return (
//     <div className="p-8 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 min-h-screen">
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold text-gray-800 mb-4 animate-fade-in">Gestion des Simulations</h1>
//         <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
//       </div>

//       <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//         <div className="p-6 bg-gray-50 border-b border-gray-200">
//           <h2 className="text-2xl font-semibold text-gray-700">Liste Complète des Simulations</h2>
//           <p className="text-gray-500 text-sm mt-1">Gérez et modifiez les simulations disponibles sur la plateforme.</p>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">#</th>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Titre</th>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//                   Description
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Chemin</th>
//                 <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase tracking-wider">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {loading ? (
//                 <tr>
//                   <td colSpan="5" className="text-center py-12 text-gray-500">
//                     <div className="flex items-center justify-center">
//                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-3"></div>
//                       Chargement des simulations...
//                     </div>
//                   </td>
//                 </tr>
//               ) : erreur ? (
//                 <tr>
//                   <td colSpan="5" className="text-center py-12 text-red-500 bg-red-50">
//                     {erreur}
//                   </td>
//                 </tr>
//               ) : simulations.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="text-center py-12 text-gray-500">
//                     <div className="flex flex-col items-center justify-center">
//                       <span className="text-5xl mb-4">🧪</span>
//                       Aucune simulation trouvée.
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 simulations.map((simu, index) => (
//                   <tr key={simu.id} className="hover:bg-blue-50 transition-colors duration-150">
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{simu.titre}</td>
//                     <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{simu.description}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-mono">{simu.chemin}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center text-sm flex justify-center space-x-4">
//                       <button
//                         onClick={() => handleEditClick(simu)}
//                         aria-label="Modifier"
//                         title="Modifier la simulation"
//                         className="p-2 rounded-full hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
//                       >
//                         <EditIcon />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(simu.id)}
//                         aria-label="Supprimer"
//                         title="Supprimer la simulation"
//                         className="p-2 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300"
//                       >
//                         <DeleteIcon />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Formulaire d'édition */}
//       {simulationEnEdition && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm animate-fade-in">
//           <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-xl w-full border border-gray-200">
//             <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//               <span className="text-3xl mr-3">✏️</span>
//               Modifier la Simulation
//             </h2>
//             <div className="space-y-5">
//               <div>
//                 <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-1">
//                   Titre
//                 </label>
//                 <input
//                   id="titre"
//                   name="titre"
//                   value={form.titre}
//                   onChange={handleFormChange}
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                 />
//               </div>
//               <div>
//                 <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
//                   Description
//                 </label>
//                 <textarea
//                   id="description"
//                   name="description"
//                   value={form.description}
//                   onChange={handleFormChange}
//                   rows={4}
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-y"
//                 ></textarea>
//               </div>
//               <div>
//                 <label htmlFor="chemin" className="block text-sm font-medium text-gray-700 mb-1">
//                   Chemin
//                 </label>
//                 <input
//                   id="chemin"
//                   name="chemin"
//                   value={form.chemin}
//                   onChange={handleFormChange}
//                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                 />
//               </div>
//             </div>
//             <div className="flex justify-end gap-4 mt-8">
//               <button
//                 onClick={handleUpdate}
//                 className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold shadow-md flex items-center"
//               >
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                 </svg>
//                 Valider
//               </button>
//               <button
//                 onClick={() => setSimulationEnEdition(null)}
//                 className="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500 transition-colors duration-200 font-semibold shadow-md flex items-center"
//               >
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//                 Annuler
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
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















// "use client"
// import { useState, useEffect } from "react"
// import axios from "axios"

// export default function ListeSimulations() {
//   const [simulations, setSimulations] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [erreur, setErreur] = useState(null)
//   const [simulationEnEdition, setSimulationEnEdition] = useState(null)
//   const [form, setForm] = useState({ titre: "", description: "", chemin: "" })
//   const [recherche, setRecherche] = useState("")

//   useEffect(() => {
//     fetchSimulations()
//   }, [])

//   const fetchSimulations = async () => {
//     setLoading(true)
//     setErreur(null)
//     try {
//       const token = localStorage.getItem("token")
//       const response = await axios.get("http://127.0.0.1:8000/api/simulationssall", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       setSimulations(response.data.data)
//     } catch (error) {
//       console.error("Erreur chargement simulations:", error)
//       setErreur("Erreur lors du chargement des simulations.")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleSearch = async (e) => {
//     const query = e.target.value
//     setRecherche(query)

//     try {
//       const token = localStorage.getItem("token")
//       const url = query.trim()
//         ? `http://127.0.0.1:8000/api/simulationsRecherche?q=${encodeURIComponent(query)}`
//         : "http://127.0.0.1:8000/api/simulationssall"
//       const response = await axios.get(url, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       setSimulations(response.data.data || response.data) // .data si paginate sinon brut
//     } catch (error) {
//       console.error("Erreur lors de la recherche :", error)
//     }
//   }

//   const handleEditClick = (simulation) => {
//     setSimulationEnEdition(simulation)
//     setForm({
//       titre: simulation.titre,
//       description: simulation.description,
//       chemin: simulation.chemin,
//     })
//   }

//   const handleFormChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleUpdate = async () => {
//     try {
//       const token = localStorage.getItem("token")
//       const response = await axios.put(`http://127.0.0.1:8000/api/admin/simulations/${simulationEnEdition.id}`, form, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       const updated = simulations.map((s) => (s.id === simulationEnEdition.id ? response.data.simulation : s))
//       setSimulations(updated)
//       setSimulationEnEdition(null)
//       setForm({ titre: "", description: "", chemin: "" })
//       alert("Simulation mise à jour avec succès !")
//     } catch (error) {
//       console.error("Erreur lors de la mise à jour :", error)
//       alert("Échec de la mise à jour !")
//     }
//   }

//   const handleDelete = async (id) => {
//     const confirm = window.confirm("Es-tu sûr de vouloir supprimer cette simulation ?")
//     if (!confirm) return
//     try {
//       const token = localStorage.getItem("token")
//       await axios.delete(`http://127.0.0.1:8000/api/simulations/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       setSimulations(simulations.filter((s) => s.id !== id))
//       alert("Simulation supprimée avec succès !")
//     } catch (error) {
//       console.error("Erreur lors de la suppression :", error)
//       alert("La suppression a échoué.")
//     }
//   }

//   const EditIcon = () => (
//     <svg className="h-6 w-6 text-blue-500 hover:text-blue-700 transition duration-200 transform hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M16 3a2.828 2.828 0 014 4L7 20H3v-4L16 3z" /></svg>
//   )

//   const DeleteIcon = () => (
//     <svg className="h-6 w-6 text-red-500 hover:text-red-700 transition duration-200 transform hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" /></svg>
//   )

//   return (
//     <div className="p-8 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 min-h-screen">
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold text-gray-800 mb-4 animate-fade-in">Gestion des Simulations</h1>
//         <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
//       </div>

//       <div className="mb-6">
//         <input
//           type="text"
//           placeholder="Rechercher par titre..."
//           value={recherche}
//           onChange={handleSearch}
//           className="w-full md:w-96 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition"
//         />
//       </div>

//       <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//         <div className="p-6 bg-gray-50 border-b border-gray-200">
//           <h2 className="text-2xl font-semibold text-gray-700">Liste Complète des Simulations</h2>
//           <p className="text-gray-500 text-sm mt-1">Gérez et modifiez les simulations disponibles sur la plateforme.</p>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">#</th>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Titre</th>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Description</th>
//                 <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Chemin</th>
//                 <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {loading ? (
//                 <tr><td colSpan="5" className="text-center py-12 text-gray-500"><div className="flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-3"></div>Chargement des simulations...</div></td></tr>
//               ) : erreur ? (
//                 <tr><td colSpan="5" className="text-center py-12 text-red-500 bg-red-50">{erreur}</td></tr>
//               ) : simulations.length === 0 ? (
//                 <tr><td colSpan="5" className="text-center py-12 text-gray-500"><div className="flex flex-col items-center justify-center"><span className="text-5xl mb-4">🧪</span>Aucune simulation trouvée.</div></td></tr>
//               ) : (
//                 simulations.map((simu, index) => (
//                   <tr key={simu.id} className="hover:bg-blue-50 transition-colors duration-150">
//                     <td className="px-6 py-4">{index + 1}</td>
//                     <td className="px-6 py-4">{simu.titre}</td>
//                     <td className="px-6 py-4">{simu.description}</td>
//                     <td className="px-6 py-4 text-blue-600">{simu.chemin}</td>
//                     <td className="px-6 py-4 flex justify-center space-x-4">
//                       <button onClick={() => handleEditClick(simu)} className="p-2 rounded-full hover:bg-blue-100"><EditIcon /></button>
//                       <button onClick={() => handleDelete(simu.id)} className="p-2 rounded-full hover:bg-red-100"><DeleteIcon /></button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Modale édition (inchangée) */}
//       {simulationEnEdition && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm animate-fade-in">
//           <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-xl w-full border border-gray-200">
//             <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center"><span className="text-3xl mr-3">✏️</span>Modifier la Simulation</h2>
//             <div className="space-y-5">
//               <div><label htmlFor="titre" className="block mb-1">Titre</label><input id="titre" name="titre" value={form.titre} onChange={handleFormChange} className="w-full p-3 border border-gray-300 rounded-lg" /></div>
//               <div><label htmlFor="description" className="block mb-1">Description</label><textarea id="description" name="description" value={form.description} onChange={handleFormChange} rows={4} className="w-full p-3 border border-gray-300 rounded-lg resize-y" /></div>
//               <div><label htmlFor="chemin" className="block mb-1">Chemin</label><input id="chemin" name="chemin" value={form.chemin} onChange={handleFormChange} className="w-full p-3 border border-gray-300 rounded-lg" /></div>
//             </div>
//             <div className="flex justify-end gap-4 mt-8">
//               <button onClick={handleUpdate} className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">Valider</button>
//               <button onClick={() => setSimulationEnEdition(null)} className="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500">Annuler</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }



"use client"
import { useState, useEffect } from "react"
import axios from "axios"

const avatarColors = [
  "bg-purple-500",
  "bg-green-500",
  "bg-blue-500",
  "bg-red-500",
  "bg-yellow-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-teal-500",
  "bg-orange-500",
  "bg-cyan-500",
]

const getInitials = (titre) => {
  if (!titre) return ""
  const words = titre.split(" ")
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

export default function ListeSimulations() {
  const [simulations, setSimulations] = useState([])
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState(null)
  const [simulationEnEdition, setSimulationEnEdition] = useState(null)
  const [form, setForm] = useState({ titre: "", description: "", chemin: "" })
  const [recherche, setRecherche] = useState("")

  useEffect(() => {
    fetchSimulations()
  }, [])

  const fetchSimulations = async () => {
    setLoading(true)
    setErreur(null)
    try {
      const token = localStorage.getItem("token")
      const response = await axios.get("http://127.0.0.1:8000/api/simulationssall", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setSimulations(response.data.data)
    } catch (error) {
      console.error("Erreur chargement simulations:", error)
      setErreur("Erreur lors du chargement des simulations.")
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    const query = e.target.value
    setRecherche(query)

    try {
      const token = localStorage.getItem("token")
      const url = query.trim()
        ? `http://127.0.0.1:8000/api/simulationsRecherche?q=${encodeURIComponent(query)}`
        : "http://127.0.0.1:8000/api/simulationssall"
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setSimulations(response.data.data || response.data)
    } catch (error) {
      console.error("Erreur lors de la recherche :", error)
    }
  }

  const handleEditClick = (simulation) => {
    setSimulationEnEdition(simulation)
    setForm({
      titre: simulation.titre,
      description: simulation.description,
      chemin: simulation.chemin,
    })
  }

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.put(
        `http://127.0.0.1:8000/api/admin/simulations/${simulationEnEdition.id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      const updated = simulations.map((s) =>
        s.id === simulationEnEdition.id ? response.data.simulation : s
      )
      setSimulations(updated)
      setSimulationEnEdition(null)
      setForm({ titre: "", description: "", chemin: "" })
      alert("Simulation mise à jour avec succès !")
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error)
      alert("Échec de la mise à jour !")
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Es-tu sûr de vouloir supprimer cette simulation ?")) return
    try {
      const token = localStorage.getItem("token")
      await axios.delete(`http://127.0.0.1:8000/api/simulations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setSimulations(simulations.filter((s) => s.id !== id))
      alert("Simulation supprimée avec succès !")
    } catch (error) {
      console.error("Erreur lors de la suppression :", error)
      alert("La suppression a échoué.")
    }
  }

  const EditIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M16 3a2.828 2.828 0 014 4L7 20H3v-4L16 3z" />
    </svg>
  )

  const DeleteIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4"
      />
    </svg>
  )

  return (
    <div className="flex flex-col items-center p-6 md:p-10 bg-gray-50 min-h-screen">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg border border-gray-200">
        <header className="bg-gradient-to-r from-blue-600 to-purple-600  rounded-t-xl p-6 text-white text-center text-3xl font-extrabold select-none">
          Gestion des Simulations
        </header>

        <div className="p-6">
          <input
            type="text"
            placeholder="Rechercher par titre..."
            value={recherche}
            onChange={handleSearch}
            className="w-full md:w-96 p-3 mb-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 transition"
          />

          {erreur && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center">
              {erreur}
            </div>
          )}

          <div className="overflow-x-auto border rounded-lg shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Simulation
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Chemin
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="text-center py-10 text-lg text-gray-500">
                      Chargement...
                    </td>
                  </tr>
                ) : simulations.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-10 text-gray-500">
                      Aucune simulation trouvée
                    </td>
                  </tr>
                ) : (
                  simulations.map((simu, index) => (
                    <tr key={simu.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm select-none ${avatarColors[index % avatarColors.length]
                            }`}
                        >
                          {getInitials(simu.titre)}
                        </div>
                        <div className="font-semibold text-gray-800">{simu.titre}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{simu.description}</td>
                      <td className="px-6 py-4 text-blue-600 font-mono">{simu.chemin}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleEditClick(simu)}
                            className="p-2 rounded-full text-pink-600 hover:bg-pink-100 transition"
                            title="Modifier"
                          >
                            <EditIcon />
                          </button>
                          <button
                            onClick={() => handleDelete(simu.id)}
                            className="p-2 rounded-full text-red-600 hover:bg-red-100 transition"
                            title="Supprimer"
                          >
                            <DeleteIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modale édition */}
      {simulationEnEdition && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-xl w-full border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3 select-none">
              <span className="text-3xl">✏️</span> Modifier la Simulation
            </h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="titre" className="block mb-1 font-semibold text-gray-700">
                  Titre
                </label>
                <input
                  id="titre"
                  name="titre"
                  value={form.titre}
                  onChange={handleFormChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 transition"
                />
              </div>
              <div>
                <label htmlFor="description" className="block mb-1 font-semibold text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg resize-y focus:ring-2 focus:ring-pink-500 transition"
                />
              </div>
              <div>
                <label htmlFor="chemin" className="block mb-1 font-semibold text-gray-700">
                  Chemin
                </label>
                <input
                  id="chemin"
                  name="chemin"
                  value={form.chemin}
                  onChange={handleFormChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 transition"
                />
              </div>
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={handleUpdate}
                className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
              >
                Valider
              </button>
              <button
                onClick={() => setSimulationEnEdition(null)}
                className="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500 transition"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
