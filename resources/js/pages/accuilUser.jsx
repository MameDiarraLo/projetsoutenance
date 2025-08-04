

"use client"

import { useState, useEffect } from "react"
import { ChevronRight, Star } from "lucide-react"
import axios from "axios"
import { Link } from "react-router-dom"
// Assurez-vous que ces imports sont corrects pour votre structure de fichiers
import AjouterNote from "../pages/ajoutnotes"
import ListeNotes from "../pages/mesnotes"
import Courstotal from "../pages/courscomplet"
import Parametre from "../pages/parametre"
import EntrainementExercices from "../pages/entraine"
import { useNavigate } from "react-router-dom"

export default function PageAccueilEleve() {
  const [userInitials, setUserInitials] = useState("")
  const [activeMenu, setActiveMenu] = useState("dashboard")
  const [showNotesSubmenu, setShowNotesSubmenu] = useState(false)
  const [favorisOuvert, setFavorisOuvert] = useState(false)
  const [favoris, setFavoris] = useState([])
  const [totalNotes, setTotalNotes] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [telechargements, setTelechargements] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      const user = JSON.parse(userStr)
      const prenomInitial = user.prenom ? user.prenom[0].toUpperCase() : ""
      const nomInitial = user.nom ? user.nom[0].toUpperCase() : ""
      setUserInitials(prenomInitial + nomInitial)
    }

    const fetchFavoris = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return
        const response = await axios.get("http://127.0.0.1:8000/api/mes-favoris", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setFavoris(response.data)
      } catch (error) {
        console.error("Erreur chargement favoris:", error)
      }
    }

    const fetchNoteCount = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return
        const response = await axios.get("http://127.0.0.1:8000/api/notes/count", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setTotalNotes(response.data.total)
      } catch (error) {
        console.error("Erreur chargement notes :", error)
      }
    }

    const fetchTelechargements = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return
        const response = await axios.get("http://127.0.0.1:8000/api/mes-telechargements", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setTelechargements(response.data)
      } catch (error) {
        console.error("Erreur chargement téléchargements :", error)
      }
    }

    fetchNoteCount()
    fetchFavoris()
    fetchTelechargements()
  }, [])

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "cours", label: "Cours", icon: "📚" },
    { id: "entrainement", label: "Je m'entraîne", icon: "🎯" },
    {
      id: "notes",
      label: "Notes",
      icon: "📋",
      hasSubmenu: true,
      submenu: [
        { id: "ajouter-note", label: "Ajouter note" },
        { id: "mes-notes", label: "Mes notes" },
      ],
    },
    { id: "parametre", label: "Paramètres", icon: "⚙️" },
    { id: "accueil", label: "Accueil", icon: "🏠" },
  ]

  const handleMenuClick = (menuId) => {
    if (menuId === "notes") {
      setShowNotesSubmenu(!showNotesSubmenu)
    } else if (menuId === "accueil") {
      navigate("/") // redirige vers la page d'accueil
    } else {
      setActiveMenu(menuId)
      setShowNotesSubmenu(false)
    }
  }

  const renderContent = () => {
    switch (activeMenu) {
      case "parametre":
        return <Parametre />
      case "entrainement":
        return <EntrainementExercices />
      case "ajouter-note":
        return <AjouterNote />
      case "mes-notes":
        return <ListeNotes />
      case "cours":
        return <Courstotal />
      default:
        return null
    }
  }

  const showDashboardContent = activeMenu === "dashboard"

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    window.location.href = "/"
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Sidebar */}
      <div className="w-72 bg-indigo-600 shadow-2xl flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-indigo-500">
            <h2 className="text-xl font-bold text-white mb-1">🧪 ChimieLab</h2>
            <p className="text-indigo-200 text-sm">Laboratoire Virtuel</p>
          </div>
          {/* Navigation */}
          <nav className="mt-4 px-3">
            {menuItems.map((item) => (
              <div key={item.id} className="mb-2">
                <button
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full px-4 py-4 flex items-center text-left rounded-xl transition-all duration-200 font-medium ${activeMenu === item.id
                    ? "bg-white text-indigo-600 shadow-lg transform scale-[1.02]"
                    : "text-indigo-100 hover:bg-indigo-500 hover:text-white hover:shadow-md"
                    }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span className="text-base">{item.label}</span>
                  {item.hasSubmenu && (
                    <ChevronRight
                      className={`ml-auto h-5 w-5 transition-transform duration-200 ${showNotesSubmenu ? "rotate-90" : ""
                        }`}
                    />
                  )}
                </button>
                {item.hasSubmenu && showNotesSubmenu && (
                  <div className="mt-2 ml-4 space-y-1">
                    {item.submenu.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => setActiveMenu(sub.id)}
                        className={`w-full px-4 py-3 text-left rounded-lg transition-all duration-200 text-sm ${activeMenu === sub.id
                          ? "bg-purple-500 text-white shadow-md"
                          : "text-indigo-200 hover:bg-indigo-500 hover:text-white"
                          }`}
                      >
                        <span className="ml-2">• {sub.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
        {/* Utilisateur connecté */}
        <div className="p-6 border-t border-indigo-500 relative">
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setShowUserMenu(!showUserMenu)}>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {userInitials || "E"}
            </div>
            <div>
              <p className="text-base font-bold text-white">Élève</p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-sm text-indigo-200">Connecté</p>
              </div>
            </div>
          </div>
          {showUserMenu && (
            <div className="absolute bottom-20 left-6 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-100 hover:text-red-600 transition-colors"
              >
                🔓 Se déconnecter
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contenu principal et Footer */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-auto p-6 space-y-6">
          {showDashboardContent && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Favoris */}
              <div
                onClick={() => setFavorisOuvert(!favorisOuvert)}
                className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 ${favorisOuvert
                  ? "border-purple-400 shadow-2xl shadow-purple-100 bg-gradient-to-br from-white to-purple-50"
                  : "border-gray-200 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-50 bg-white"
                  }`}
              >
                <div className="flex items-center gap-4 p-6">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg">
                    <Star className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800 mb-1">💜 Mes Favoris</h2>
                    <p className="text-gray-600 text-sm">Accédez rapidement à vos contenus enregistrés</p>
                  </div>
                  <div
                    className={`p-2 rounded-full transition-all duration-300 ${favorisOuvert ? "bg-purple-100" : "bg-gray-100"
                      }`}
                  >
                    <ChevronRight
                      className={`h-5 w-5 transition-all duration-300 ${favorisOuvert ? "rotate-90 text-purple-600" : "text-gray-400"
                        }`}
                    />
                  </div>
                </div>
                {favorisOuvert && (
                  <div className="border-t-2 border-purple-100 pt-4 px-6 pb-6 space-y-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-b-2xl">
                    {favoris.length === 0 ? (
                      <div className="text-center py-6">
                        <div className="text-5xl mb-3">🔬</div>
                        <p className="text-gray-500 text-base">Aucun favori enregistré pour le moment.</p>
                        <p className="text-gray-400 text-sm mt-1">Commencez à explorer vos cours de chimie !</p>
                      </div>
                    ) : (
                      favoris.map((favori, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer border border-gray-100"
                        >
                          <div className="text-gray-800 font-semibold break-all">
                            <Link to={favori.chemin} className="hover:text-purple-600 transition-colors duration-200">
                              {favori.chemin}
                            </Link>
                          </div>
                          <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-md">
                            ⭐ Favori
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
              {/* Simulation */}
              <div className="rounded-2xl border-2 border-blue-400 bg-gradient-to-br from-white to-blue-50 shadow-lg p-6 flex flex-col justify-between cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                <div>
                  <h2 className="text-2xl font-bold text-blue-700 mb-2">🧪 Simulation</h2>
                  <p className="text-blue-900 mb-6">
                    Accède à ta page de simulation pour t'entraîner en conditions réelles.
                  </p>
                </div>
                <Link
                  to="/simulations"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  Aller à la simulation
                </Link>
              </div>
              {/* Cadre Total des Notes */}
              <div className="rounded-2xl border-2 border-orange-400 bg-gradient-to-br from-white to-orange-50 shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300">
                <div className="mb-4">
                  <Star
                    className={`w-10 h-10 mx-auto text-orange-400 transition-transform duration-500 ${isAnimating ? "animate-spin" : ""
                      }`}
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">📝 Total des Notes</h3>
                <p
                  className={`text-5xl font-extrabold text-gray-900 transition-transform duration-300 ${isAnimating ? "scale-125 text-orange-500" : ""
                    }`}
                >
                  {totalNotes}
                </p>
                <button
                  onClick={() => setActiveMenu("ajouter-note")}
                  className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg"
                >
                  ✨ Ajouter une Note
                </button>
              </div>
              {/* Mes Téléchargements */}
              <div className="rounded-2xl border-2 border-cyan-400 bg-gradient-to-br from-white to-cyan-50 shadow-lg p-6 text-center max-h-[350px] overflow-y-auto hover:shadow-xl transition-all duration-300">
                <div className="mb-4">
                  <div className="w-12 h-12 mx-auto bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">📁</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Mes Téléchargements</h3>
                {telechargements.length === 0 ? (
                  <div className="py-6">
                    <div className="text-4xl mb-3">📥</div>
                    <p className="text-gray-600">Aucun fichier téléchargé pour le moment.</p>
                    <p className="text-gray-400 text-sm mt-1">Vos téléchargements apparaîtront ici.</p>
                  </div>
                ) : (
                  <div className="space-y-3 text-left">
                    {telechargements.map((file, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
                      >
                        <a
                          href={file.chemin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-600 hover:text-cyan-800 font-medium break-all hover:underline"
                        >
                          {file.nom || file.chemin}
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          {/* Contenu principal (page sélectionnée) */}
          {renderContent()}
        </div>

        {/* Footer */}
        <footer className="bg-gray-100 text-blue-600 py-6 px-8 text-center shadow-inner border-t border-gray-200">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm">© {new Date().getFullYear()}ChimieLab 3ème – Réalisé par Mame Diarra & Aissatiou. Tous droits réservés.</p>
            <div className="flex space-x-6 text-sm">
              <Link to="/" className="hover:text-blue-800 transition-colors duration-200">
                Acceuil
              </Link>
              <Link to="/apropos" className="hover:text-blue-800 transition-colors duration-200">
                À propos
              </Link>
              <Link to="/message" className="hover:text-blue-800 transition-colors duration-200">
                Donnez-votre-avis
              </Link>
              <Link to="/simulations" className="hover:text-blue-800 transition-colors duration-200">
                Simulations
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
