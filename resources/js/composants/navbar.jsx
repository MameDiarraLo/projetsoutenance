
// import React, { useState, useEffect, useRef } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import {
//   FaMicroscope, FaHome, FaInfoCircle, FaFlask,
//   FaSignInAlt, FaUserPlus,
// } from 'react-icons/fa';

// export default function Navbar() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const menuRef = useRef();

//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     const savedUser = localStorage.getItem("user");
//     if (savedUser) setUser(JSON.parse(savedUser));
//   }, []);

//   // Fermer menu quand on clique à l'extérieur
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Fermer menu quand on change de route
//   useEffect(() => {
//     setMenuOpen(false);
//   }, [location.pathname]);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     setMenuOpen(false);
//     navigate("/connexion"); // ou "/"
//   };

//   const isActive = (path) => location.pathname === path;

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-white/90 via-blue-400/90 to-purple-500/90 shadow-lg p-4 flex justify-between items-center z-50 backdrop-blur-sm">
//       <Link to="/" className="text-gray-900 text-2xl font-bold flex items-center gap-2 hover:text-indigo-700 transition">
//         <FaMicroscope size={28} />
//     ChimieLab 
//       </Link>

//       <div className="flex items-center gap-6">
//         <Link
//           to="/"
//           className={`flex items-center gap-1 text-lg font-medium ${isActive('/') ? 'text-indigo-700 underline' : 'text-gray-700 hover:text-indigo-600'}`}
//         >
//           <FaHome />
//           Accueil
//         </Link>

//         <Link
//           to="/apropos"
//           className={`flex items-center gap-1 text-lg font-medium ${isActive('/apropos') ? 'text-indigo-700 underline' : 'text-gray-700 hover:text-indigo-600'}`}
//         >
//           <FaInfoCircle />
//           À propos
//         </Link>

//         <Link
//           to="/simulations"
//           className={`flex items-center gap-1 text-lg font-medium ${isActive('/simulations') ? 'text-indigo-700 underline' : 'text-gray-700 hover:text-indigo-600'}`}
//         >
//           <FaFlask />
//           Simulations
//         </Link>

//         {user ? (
//           <div className="relative" ref={menuRef}>
//             <button
//               onClick={() => setMenuOpen(!menuOpen)}
//               className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold flex items-center justify-center hover:brightness-110 transition"
//               title={`${user.prenom || ''} ${user.nom || ''}`}
//             >
//               {(user.nom?.[0] ?? '') + (user.prenom?.[0] ?? '')}
//             </button>

//             {menuOpen && (
//               <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-lg border z-50">
//                 <div className="px-4 py-3 border-b">
//                   <p className="font-semibold text-sm text-gray-800">{user.prenom} {user.nom}</p>
//                   <p className="text-xs text-gray-500 truncate">{user.email}</p>
//                 </div>
//                 <ul className="py-2 text-sm text-gray-700">
//                   {/* <li><Link to="/profil" className="block px-4 py-2 hover:bg-gray-100">Mon profil</Link></li> */}
//                   <li><button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => alert("Changer photo")}>Changer photo</button></li>
//                   <li><button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => alert("Changer mot de passe")}>Changer mot de passe</button></li>
//                 </ul>
//                 <div className="border-t">
//                   <button
//                     className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
//                     onClick={handleLogout}
//                   >
//                     Se déconnecter
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         ) : (
//           <>
//             <Link
//               to="/connexion"
//               className={`flex items-center gap-1 text-lg font-medium ${isActive('/connexion') ? 'text-indigo-700 underline' : 'text-gray-700 hover:text-indigo-600'}`}
//             >
//               <FaSignInAlt />
//               Connexion
//             </Link>
//             <Link
//               to="/inscription"
//               className={`flex items-center gap-1 text-lg font-medium ${isActive('/inscription') ? 'text-indigo-700 underline' : 'text-gray-700 hover:text-indigo-600'}`}
//             >
//               <FaUserPlus />
//               Inscription
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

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

  // const handleLogout = () => {
  //   localStorage.removeItem("user");
  //   setUser(null);
  //   setMenuOpen(false);
  //   navigate("/");
  // };


  const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token"); // <-- important pour supprimer le token JWT
  setUser(null);
  setMenuOpen(false);
  navigate("/");
};


  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#BFDBFE] shadow-md p-4 flex justify-between items-center z-50 border-b border-blue-300">
      <Link to="/" className="text-blue-900 text-2xl font-bold flex items-center gap-2 hover:text-blue-700 transition">
        <FaMicroscope size={28} />
        ChimieLab
      </Link>

      <div className="flex items-center gap-6">
        <Link
          to="/"
          className={`flex items-center gap-1 text-lg font-medium ${isActive('/') ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-600'}`}
        >
          <FaHome />
          Accueil
        </Link>

        <Link
          to="/apropos"
          className={`flex items-center gap-1 text-lg font-medium ${isActive('/apropos') ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-600'}`}
        >
          <FaInfoCircle />
          À propos
        </Link>

        <Link
          to="/simulations"
          className={`flex items-center gap-1 text-lg font-medium ${isActive('/simulations') ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-600'}`}
        >
          <FaFlask />
          Simulations
        </Link>

        {user ? (
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center hover:brightness-110 transition"
              title={`${user.prenom || ''} ${user.nom || ''}`}
            >
              {/* {(user.nom?.[0] ?? '') + (user.prenom?.[0] ?? '').toUpp} */}
              {((user.nom?.[0] ?? '') + (user.prenom?.[0] ?? '')).toUpperCase()}

            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-lg border z-50">
                <div className="px-4 py-3 border-b">
                  <p className="font-semibold text-sm text-gray-800">{user.prenom} {user.nom}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <ul className="py-2 text-sm text-gray-700">
                  <li><button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => alert("Changer photo")}>Changer photo</button></li>
                  <li><button className="w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => alert("Changer mot de passe")}>Changer mot de passe</button></li>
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
              className={`flex items-center gap-1 text-lg font-medium ${isActive('/connexion') ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-600'}`}
            >
              <FaSignInAlt />
              Connexion
            </Link>
            <Link
              to="/inscription"
              className={`flex items-center gap-1 text-lg font-medium ${isActive('/inscription') ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-600'}`}
            >
              <FaUserPlus />
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
