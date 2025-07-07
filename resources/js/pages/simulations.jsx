import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const cartes = [
  {
    titre: "Acide/Base",
    images: ['/images/p222.png', '/images/b22.jpg'],
  },
  {
    titre: "Métaux usuels", // corrigé orthographe
    images: ['/images/b.jpg', '/images/ph2.jpg'],
  },
  {
    titre: "Solution aqueuse",
    images: ['/images/e2.jpg', '/images/b333.png'],
  },
  {
    titre: "Hydrocarbure",  // corrigé orthographe
    images: ['/images/b1.jpg', '/images/b8.png'],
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
          className="px-4 py-2 bg-gray-800/70 hover:bg-gray-700/80 text-white transition rounded-lg"
        >
          Découvrir
        </button>
      </div>
    </div>
  );
}
export default function Simulation() {
  return (
    <div className="bg-gray-100 pt-24 px-6 overflow-auto min-h-full">
      <h1 className="text-4xl font-bold mb-10 text-center">Choisissez une simulation</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {cartes.map((carte, i) => (
          <Carte key={i} titre={carte.titre} images={carte.images} />
        ))}
      </div>
      <div style={{ height: '300px' }}></div>
    </div>
  );
}

