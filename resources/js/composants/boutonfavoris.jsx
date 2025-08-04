"use client"

import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import axios from "axios"
import { Heart } from "lucide-react"

const AjouterFavorisButton = ({ chemin }) => {
  const { pathname } = useLocation()
  const currentPath = chemin || pathname
  const [estFavori, setEstFavori] = useState(false)
  const token = localStorage.getItem("token")

  useEffect(() => {
    const verifierFavori = async () => {
      if (!token) return
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/mes-favoris", {
          headers: { Authorization: `Bearer ${token}` },
        })
        const favoris = res.data || []
        const existe = favoris.some((f) => f.chemin === currentPath)
        setEstFavori(existe)
      } catch (error) {
        console.error("Erreur lors du chargement des favoris", error)
      }
    }
    verifierFavori()
  }, [currentPath, token])

  const handleToggleFavori = async (e) => {
    e.stopPropagation()
    if (!token) return
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/favori-toggle",
        { chemin: currentPath },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      if (res.status === 200 || res.status === 201) {
        setEstFavori(res.data.favori)
      }
    } catch (error) {
      console.error("Erreur lors du toggle favori", error)
    }
  }

  return (
    <button
      onClick={handleToggleFavori}
      className={`group flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 ${estFavori
          ? "bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600"
          : "bg-white text-gray-700 border-2 border-gray-300 hover:border-red-400 hover:text-red-500"
        }`}
      title={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      <Heart
        className={`w-5 h-5 transition-all duration-300 ${estFavori ? "fill-current" : "group-hover:text-red-500"}`}
      />
      <span className="font-medium">{estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}</span>
    </button>
  )
}

export default AjouterFavorisButton
