import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const cartes = [
  {
    titre: "Acide/Base",
    images: ['/images/p222.png', '/images/b22.jpg'],
  },
  {
    titre: "Métaux usuels",
    images: ['/images/c2.jpeg', '/images/c.jpg'],
  },
  {
    titre: "Solution aqueuse",
    images: ['/images/e2.jpg', '/images/b33.jpg'],
  },
  
  {
    titre: "Hydrocarbure",
    images: ['/images/b1.jpg', '/images/e4.png'],
  },
];

const routes = {
  "Acide/Base": "/chapitreacidebase",
  "Métaux usuels": "/chapitremetaux",
  "Solution aqueuse": "/chapitreAqueuse",
  "Hydrocarbure": "/chapitrecarbure",
};

function Carte({ titre, images }) {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleClick = () => {
    const path = routes[titre];
    if (path) {
      navigate(path);
    } else {
      console.warn(`Route non définie pour le titre : ${titre}`);
    }
  };

  return (
    <div className="relative w-full sm:w-[45%] lg:w-[23%] aspect-[4/5] rounded-2xl overflow-hidden shadow-lg group border border-gray-300">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="relative z-10 bg-black/40 text-white p-4 h-full flex flex-col items-center justify-center">
        <h2 className="text-xl font-bold">{titre}</h2>
        <button
          onClick={handleClick}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white transition rounded-lg"
        >
          Découvrir
        </button>
      </div>
    </div>
  );
}

export default function Simulation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 pt-24 px-6 relative overflow-hidden">

      {/* Bulles de lumière subtiles */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gray-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gray-300/10 rounded-full blur-3xl"></div>
      </div>

      {/* Particules légères */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gray-500/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Contenu */}
      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-center bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 bg-clip-text text-transparent">
          Explorez nos expériences interactives
        </h1>

        <div className="flex flex-wrap justify-center gap-6">
          {cartes.map((carte, i) => (
            <Carte key={i} titre={carte.titre} images={carte.images} />
          ))}
        </div>

        <div style={{ height: '300px' }}></div>
      </div>

      {/* Animation CSS */}
      <style jsx="true">{`
        @keyframes pulse {
          0% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.5); }
          100% { opacity: 0.3; transform: scale(1); }
        }

        .animate-pulse {
          animation: pulse 4s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
