





"use client"
import { useEffect, useState } from "react"
import axios from "axios"

const ListeCours = ({ onEditCours }) => {
  const [cours, setCours] = useState([])
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState(null)
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchCours()
  }, [])

  const fetchCours = async (searchTerm = "") => {
    setLoading(true)
    setErreur(null)
    try {
      const token = localStorage.getItem("token")
      const res = await axios.get("http://127.0.0.1:8000/api/coursRecherche", {
        headers: { Authorization: `Bearer ${token}` },
        params: searchTerm ? { q: searchTerm } : {},
      })
      setCours(res.data)
    } catch (error) {
      console.error("Erreur chargement cours:", error)
      setErreur("Erreur lors du chargement des cours.")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Es-tu sûr de vouloir supprimer ce cours ?")) return

    try {
      const token = localStorage.getItem("token")
      await axios.delete(`http://127.0.0.1:8000/api/courspdf/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setCours(cours.filter((c) => c.id !== id))
      alert("Cours supprimé avec succès.")
    } catch (err) {
      console.error("Erreur suppression cours:", err)
      alert("La suppression a échoué. Veuillez réessayer.")
    }
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    fetchCours(value)
  }

  const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 hover:text-blue-800 transition transform hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} role="img" aria-label="Modifier">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M16 3a2.828 2.828 0 014 4L7 20H3v-4L16 3z" />
    </svg>
  )

  const DeleteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 hover:text-red-800 transition transform hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} role="img" aria-label="Supprimer">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" />
    </svg>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-6 flex justify-center">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-xl border border-gray-200">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-xl p-6 mb-6">
          <h1 className="text-white text-4xl font-extrabold text-center select-none">Gestion des Cours</h1>
          <div className="w-28 h-1 bg-white rounded-full mx-auto mt-2"></div>
        </header>

        {/* Search */}
        <div className="px-6 mb-6 flex justify-center">
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Rechercher un cours par nom ou matière..."
            className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            aria-label="Recherche cours"
          />
        </div>

        {/* Info */}
        <div className="px-6 pb-4 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-1">Liste Complète des Cours</h2>
          <p className="text-gray-500 text-sm">Gérez et modifiez les cours disponibles sur la plateforme.</p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto px-6 pb-6">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Nom du fichier</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Chemin</th>
                <th className="px-6 py-3 text-center text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={4} className="text-center py-12 text-gray-500">
                    <div className="flex items-center justify-center space-x-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      <span className="text-lg font-medium">Chargement des cours...</span>
                    </div>
                  </td>
                </tr>
              ) : erreur ? (
                <tr>
                  <td colSpan={4} className="text-center py-12 text-red-600 bg-red-100 font-medium rounded">
                    {erreur}
                  </td>
                </tr>
              ) : cours.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-12 text-gray-500 select-none">
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <span className="text-6xl">📚</span>
                      <span className="text-lg font-semibold">Aucun cours trouvé.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                cours.map((item, index) => (
                  <tr key={item.id} className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{item.nom}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 underline">
                      <a href={item.chemin} target="_blank" rel="noopener noreferrer">
                        {item.chemin.split("/").pop()}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm flex justify-center space-x-4">
                      <button
                        onClick={() => onEditCours(item.id)}
                        title="Modifier le cours"
                        aria-label="Modifier"
                        className="p-2 rounded-full hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
                      >
                        <EditIcon />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        title="Supprimer le cours"
                        aria-label="Supprimer"
                        className="p-2 rounded-full hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300 transition"
                      >
                        <DeleteIcon />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ListeCours
