import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaMicroscope, FaHome, FaInfoCircle, FaFlask,
  FaSignInAlt, FaUserPlus,
} from 'react-icons/fa';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef();

  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setMenuOpen(false);
    setModalOpen(false);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* MODAL stylé */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl border border-blue-100 p-6 relative animate-fade-in">
            {/* Bouton fermeture */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-xl"
            >
              ✕
            </button>

            {/* Contenu */}
            <div className="flex flex-col items-center text-center space-y-3">
              {/* Avatar initiales */}
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-teal-500 text-white text-3xl font-bold flex items-center justify-center rounded-full shadow-md">
                {(user.nom?.[0] ?? '') + (user.prenom?.[0] ?? '')}
              </div>

              {/* Infos utilisateur */}
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{user.prenom} {user.nom}</h2>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>

              {/* Bouton paramètres */}
              <button
                onClick={() => {
                  setModalOpen(false);
                  navigate("/para");
                }}
                className="w-full mt-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-teal-500 text-white font-medium hover:opacity-90 transition"
              >
                ⚙️ Paramètres
              </button>

              {/* Bouton déconnexion */}
              <button
                onClick={handleLogout}
                className="w-full py-2 rounded-lg bg-gray-100 text-red-600 font-medium hover:bg-gray-200 transition"
              >
                🚪 Se déconnecter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 shadow-md p-4 flex justify-between items-center z-50 border-b border-indigo-800">
        <Link to="/" className="text-white text-2xl font-bold flex items-center gap-2 hover:text-indigo-300 transition">
          <FaMicroscope size={28} />
          ChimieLab
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`flex items-center gap-1 text-lg font-medium ${isActive('/') ? 'text-indigo-300 underline' : 'text-white hover:text-indigo-200'}`}
          >
            <FaHome />
            Accueil
          </Link>

          <Link
            to="/apropos"
            className={`flex items-center gap-1 text-lg font-medium ${isActive('/apropos') ? 'text-indigo-300 underline' : 'text-white hover:text-indigo-200'}`}
          >
            <FaInfoCircle />
            À propos
          </Link>

          <Link
            to="/simulations"
            className={`flex items-center gap-1 text-lg font-medium ${isActive('/simulations') ? 'text-indigo-300 underline' : 'text-white hover:text-indigo-200'}`}
          >
            <FaFlask />
            Simulations
          </Link>



          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center hover:brightness-110 transition"
                title={`${user.prenom || ''} ${user.nom || ''}`}
              >
                {((user.prenom?.[0] ?? '') + (user.nom?.[0] ?? '')).toUpperCase()}
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-lg border z-50">
                  <div className="px-4 py-3 border-b">
                    <p className="font-semibold text-sm text-gray-800">{user.prenom} {user.nom}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  <ul className="py-2 text-sm text-gray-700">
                    <li>
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        onClick={() => {
                          setMenuOpen(false);
                          setModalOpen(true);
                        }}
                      >
                        Paramètres
                      </button>
                    </li>
                  </ul>
                  <div className="border-t">
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      onClick={handleLogout}
                    >
                      Se déconnecter
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/connexion"
                className={`flex items-center gap-1 text-lg font-medium ${isActive('/connexion') ? 'text-indigo-300 underline' : 'text-white hover:text-indigo-200'}`}
              >
                <FaSignInAlt />
                Connexion
              </Link>
              <Link
                to="/inscription"
                className={`flex items-center gap-1 text-lg font-medium ${isActive('/inscription') ? 'text-indigo-300 underline' : 'text-white hover:text-indigo-200'}`}
              >
                <FaUserPlus />
                Inscription
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
