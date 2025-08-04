
// "use client"

// import { useState, useEffect } from "react"
// import axios from "axios"
// import UpdateUtilisateur from "../pages/adminupdateUder"

// function ListeUtilisateurs() {
//   const [utilisateurs, setUtilisateurs] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)
//   const [userToEdit, setUserToEdit] = useState(null)
//   const [search, setSearch] = useState("")

//   // Fonction pour charger les utilisateurs, avec option filtre search
//   const fetchUtilisateurs = async (searchTerm = "") => {
//     setLoading(true)
//     setError(null)
//     try {
//       const token = localStorage.getItem("token")
//       const url =
//         "http://127.0.0.1:8000/api/utilisateursRecherche" +
//         (searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : "")
//       const res = await axios.get(url, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       setUtilisateurs(res.data)
//     } catch (err) {
//       console.error("Erreur chargement utilisateurs:", err)
//       setError("Erreur lors du chargement des utilisateurs.")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Chargement initial sans filtre
//   useEffect(() => {
//     fetchUtilisateurs()
//   }, [])

//   // Dès que la recherche change, on relance la requête avec debounce 500ms
//   useEffect(() => {
//     const delayDebounceFn = setTimeout(() => {
//       fetchUtilisateurs(search)
//     }, 500)

//     return () => clearTimeout(delayDebounceFn)
//   }, [search])

//   // Suppression utilisateur
//   const handleDelete = async (id) => {
//     if (!window.confirm("Es-tu sûr de vouloir supprimer cet utilisateur ?")) return
//     try {
//       const token = localStorage.getItem("token")
//       await axios.delete(`http://127.0.0.1:8000/api/utilisateurs/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })

//       setUtilisateurs(utilisateurs.filter((u) => u.id !== id))
//       alert("Utilisateur supprimé avec succès !")
//     } catch (err) {
//       console.error("Erreur suppression utilisateur:", err)
//       alert("La suppression a échoué. Veuillez réessayer.")
//     }
//   }

//   const handleBack = () => {
//     setUserToEdit(null)
//   }

//   const EditIcon = () => (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       className="h-6 w-6 text-blue-500"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M15.232 5.232l3.536 3.536M16 3a2.828 2.828 0 014 4L7 20H3v-4L16 3z"
//       />
//     </svg>
//   )

//   const DeleteIcon = () => (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       className="h-6 w-6 text-red-500"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4"
//       />
//     </svg>
//   )

//   if (userToEdit) {
//     return <UpdateUtilisateur userToEdit={userToEdit} onBack={handleBack} />
//   }

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h1 className="text-3xl font-bold mb-6">Liste des utilisateurs</h1>

//       {/* Barre de recherche */}
//       <input
//         type="text"
//         placeholder="Rechercher par nom ou prénom..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="mb-4 w-full p-2 border border-gray-300 rounded"
//       />

//       <div className="bg-white shadow-md rounded overflow-hidden">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">
//                 Nom Prenom
//               </th>
//               <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">
//                 Email
//               </th>
//               <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">
//                 Profil
//               </th>
//               <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-100">
//             {loading ? (
//               <tr>
//                 <td colSpan="4" className="text-center py-6">
//                   Chargement...
//                 </td>
//               </tr>
//             ) : utilisateurs.length === 0 ? (
//               <tr>
//                 <td colSpan="4" className="text-center py-6">
//                   Aucun utilisateur trouvé
//                 </td>
//               </tr>
//             ) : (
//               utilisateurs.map((user) => (
//                 <tr key={user.id}>
//                   <td className="px-6 py-4">
//                     {user.nom} {user.prenom}
//                   </td>
//                   <td className="px-6 py-4">{user.email}</td>
//                   <td className="px-6 py-4">{user.profil}</td>
//                   <td className="px-6 py-4 text-center flex justify-center gap-4">
//                     <button
//                       onClick={() => setUserToEdit(user)}
//                       className="hover:bg-blue-100 p-2 rounded-full"
//                     >
//                       <EditIcon />
//                     </button>
//                     <button
//                       onClick={() => handleDelete(user.id)}
//                       className="hover:bg-red-100 p-2 rounded-full"
//                     >
//                       <DeleteIcon />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

// export default ListeUtilisateurs






"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import UpdateUtilisateur from "../pages/adminupdateUder" // Garde ton composant comme tu l'avais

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

const getInitials = (nom, prenom) => {
  const firstInitial = prenom?.charAt(0) || ""
  const lastInitial = nom?.charAt(0) || ""
  return `${firstInitial}${lastInitial}`.toUpperCase()
}

function ListeUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [userToEdit, setUserToEdit] = useState(null)
  const [search, setSearch] = useState("")

  const fetchUtilisateurs = async (searchTerm = "") => {
    setLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      const url =
        "http://127.0.0.1:8000/api/utilisateursRecherche" +
        (searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : "")
      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUtilisateurs(res.data)
    } catch (err) {
      console.error("Erreur chargement utilisateurs:", err)
      setError("Erreur lors du chargement des utilisateurs.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUtilisateurs()
  }, [])

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchUtilisateurs(search)
    }, 500)
    return () => clearTimeout(delayDebounceFn)
  }, [search])

  const handleDelete = async (id) => {
    if (!window.confirm("Es-tu sûr de vouloir supprimer cet utilisateur ?")) return
    try {
      const token = localStorage.getItem("token")
      await axios.delete(`http://127.0.0.1:8000/api/utilisateurs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUtilisateurs(utilisateurs.filter((u) => u.id !== id))
      alert("Utilisateur supprimé avec succès !")
    } catch (err) {
      console.error("Erreur suppression utilisateur:", err)
      alert("La suppression a échoué. Veuillez réessayer.")
    }
  }

  const handleBack = () => {
    setUserToEdit(null)
    fetchUtilisateurs(search)
  }

  const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M16 3a2.828 2.828 0 014 4L7 20H3v-4L16 3z" />
    </svg>
  )

  const DeleteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" />
    </svg>
  )

  if (userToEdit) {
    return <UpdateUtilisateur userToEdit={userToEdit} onBack={handleBack} />
  }

  return (
    <div className="flex flex-col items-center p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="w-full max-w-5xl shadow-xl rounded-xl bg-white text-gray-800">
        <div className="text-3xl font-extrabold text-center text-white bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-t-xl mt-6 mb-6">
          Liste des Utilisateurs
        </div>



        <div className="p-6">
          <input
            type="text"
            placeholder="Rechercher par nom ou prénom..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
          />

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="overflow-x-auto border rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Profil
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-lg text-gray-500">
                      Chargement...
                    </td>
                  </tr>
                ) : utilisateurs.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-gray-500">
                      Aucun utilisateur trouvé
                    </td>
                  </tr>
                ) : (
                  utilisateurs.map((user, index) => (
                    <tr key={user.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${avatarColors[index % avatarColors.length]}`}
                        >
                          {getInitials(user.nom, user.prenom)}
                        </div>
                        <div>{user.nom} {user.prenom}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{user.email}</td>
                      <td className="px-6 py-4 text-gray-600">{user.profil}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => setUserToEdit(user)}
                            className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition"
                          >
                            <EditIcon />
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="p-2 rounded-full text-red-600 hover:bg-red-100 transition"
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
    </div>
  )
}

export default ListeUtilisateurs
