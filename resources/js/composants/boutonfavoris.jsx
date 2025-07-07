


import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { FaHeart } from 'react-icons/fa'; // Tu dois avoir react-icons installé
// Modifier ton composant pour accepter un prop chemin :

const AjouterFavorisButton = ({ chemin }) => {
  const { pathname } = useLocation();
  const currentPath = chemin || pathname;

  const [estFavori, setEstFavori] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const verifierFavori = async () => {
      if (!token) return;

      try {
        const res = await axios.get("http://127.0.0.1:8000/api/mes-favoris", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const favoris = res.data || [];
        const existe = favoris.some((f) => f.chemin === currentPath);
        setEstFavori(existe);
      } catch (error) {
        console.error("Erreur lors du chargement des favoris", error);
      }
    };

    verifierFavori();
  }, [currentPath, token]);

  const handleToggleFavori = async (e) => {
    e.stopPropagation();
    if (!token) return;

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/favori-toggle",
        { chemin: currentPath },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 200 || res.status === 201) {
        setEstFavori(res.data.favori);
      }
    } catch (error) {
      console.error("Erreur lors du toggle favori", error);
    }
  };

  return (
    <button
      onClick={handleToggleFavori}
      className="text-2xl focus:outline-none"
      title={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      <FaHeart className={estFavori ? "text-red-500" : "text-gray-400"} />
    </button>
  );
};

export default AjouterFavorisButton;
