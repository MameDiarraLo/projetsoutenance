// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import useTrackVisitor from "../pages/visiteur";


// const images = [
//   '/images/im6.jpg',
//   '/images/im3.jpg',
//   '/images/imm.jpg',
// ];

// export default function Accueil() {
//   useTrackVisitor("/") // 👈 TRACKING
//   const [index, setIndex] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % images.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="relative min-h-screen bg-white flex items-center justify-center overflow-hidden px-6">
//       {/* Images de fond */}
//       <div className="absolute inset-0 z-0 overflow-hidden">
//         {images.map((src, i) => (
//           <img
//             key={i}
//             src={src}
//             alt={`fond-${i}`}
//             className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${i === index ? 'opacity-70' : 'opacity-0'
//               }`}
//           />
//         ))}
//         <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
//       </div>

//       {/* Contenu principal */}
//       <div className="relative z-10 max-w-3xl text-center text-white px-6 mt-24">
//         <h1 className="text-5xl font-extrabold mt-10 mb-6">
//           Bienvenue sur <br />
//           <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
//             ChimieLab 3eme
//           </span>
//         </h1>

//         <p className="mt-10 text-lg md:text-xl italic text-white/90 max-w-2xl mx-auto">
//           Plonge dès maintenant dans tes cours de chimie avec ChimieLab, et découvre la science autrement !
//         </p>

//         <div className="flex justify-center gap-6 mt-12">
//           <button
//             className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-semibold rounded-lg shadow-lg hover:from-purple-700 hover:via-pink-700 hover:to-red-700 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300"
//             onClick={() => navigate('/connexion')}
//           >
//             Explorer
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useTrackVisitor from "../pages/visiteur";

const images = [
  '/images/im6.jpg',
  '/images/im3.jpg',
  '/images/imm.jpg',
];

export default function Accueil() {
  useTrackVisitor("/") // 👈 TRACKING
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 👉 Fonction de vérification de l'utilisateur
  const handleExplorerClick = () => {
    const user = localStorage.getItem('user'); // ou 'token', selon ton projet
    if (user) {
      navigate('/simulations');
    } else {
      navigate('/connexion');
    }
  };

  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center overflow-hidden px-6">
      {/* Images de fond */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`fond-${i}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${i === index ? 'opacity-70' : 'opacity-0'
              }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 max-w-3xl text-center text-white px-6 mt-24">
        <h1 className="text-5xl font-extrabold mt-10 mb-6">
          Bienvenue sur <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
            ChimieLab 3eme
          </span>
        </h1>

        <p className="mt-10 text-lg md:text-xl italic text-white/90 max-w-2xl mx-auto">
          Plonge dès maintenant dans tes cours de chimie avec ChimieLab, et découvre la science autrement !
        </p>

        <div className="flex justify-center gap-6 mt-12">
          <button
            className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-semibold rounded-lg shadow-lg hover:from-purple-700 hover:via-pink-700 hover:to-red-700 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300"
            onClick={() => {
              const token = localStorage.getItem("token"); // ou sessionStorage.getItem("token")
              if (token) {
                navigate("/simulations"); // ✅ Utilisateur connecté
              } else {
                navigate("/connexion"); // ❌ Non connecté
              }
            }}
          >
            Explorer
          </button>

        </div>
      </div>
    </div>
  );
}
