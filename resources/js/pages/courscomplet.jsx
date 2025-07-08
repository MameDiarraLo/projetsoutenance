

// import React, { useEffect, useState } from "react";
// import { Download } from "lucide-react"; // si tu utilises Lucide, sinon remplace par Unicode

// export default function ListeCours() {
//   const [cours, setCours] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [erreur, setErreur] = useState(null);

//   useEffect(() => {
//     const fetchCours = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const response = await fetch("/api/lescourspdf", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           throw new Error("Erreur lors du chargement des cours");
//         }

//         const data = await response.json();
//         setCours(data.cours);
//       } catch (err) {
//         setErreur(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCours();
//   }, []);

//   if (loading) return <div className="text-center py-10 text-lg">⏳ Chargement des cours...</div>;
//   if (erreur) return <div className="text-center text-red-600 py-10">{erreur}</div>;
//   if (cours.length === 0) return <div className="text-center py-10">Aucun cours disponible.</div>;

//   return (
//     <div className="max-w-5xl mx-auto px-6 py-10">
     
//       <div className="grid md:grid-cols-2 gap-6">
//         {cours.map((coursItem) => (
//           <div
//             key={coursItem.id}
//             className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all duration-200 p-6 flex items-center justify-between"
//           >
//             <div>
//               <h3 className="text-xl font-bold text-gray-800">{coursItem.nom}</h3>
//               <span className="inline-block mt-1 text-sm text-white bg-gradient-to-r from-blue-500 to-teal-500 px-3 py-1 rounded-full shadow">
//                 {coursItem.matiere}
//               </span>
//             </div>

//             {/* <a
//               href={coursItem.url}
//               target="_blank"
//               rel="noopener noreferrer"
//               title="Télécharger"
//               className="ml-4 p-2 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-700 transition-all"
//             >
//               <Download className="w-6 h-6" />
//             </a> */}
//             <a
//   href={coursItem.url}
//   target="_blank"
//   rel="noopener noreferrer"
//   onClick={async () => {
//     const token = localStorage.getItem("token");
//     try {
//       await fetch(`/api/telecharger/${coursItem.id}`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });
//     } catch (err) {
//       console.error("Erreur enregistrement téléchargement :", err);
//     }
//   }}
//   className="text-blue-600 hover:text-blue-800"
//   title={`Télécharger ${coursItem.nom}`}
//   style={{ fontSize: "1.5rem", textDecoration: "none" }}
// >
//   &#x2193;
// </a>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client"

import { useEffect, useState } from "react"
import { Download } from "lucide-react"

export default function ListeCours() {
  const [cours, setCours] = useState([])
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const fetchCours = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch("/api/lescourspdf", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!response.ok) {
          throw new Error("Erreur lors du chargement des cours")
        }
        const data = await response.json()
        setCours(data.cours)
      } catch (err) {
        setErreur(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCours()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
          <p className="text-xl text-slate-600 font-medium">Chargement des cours...</p>
        </div>
      </div>
    )
  }

  if (erreur) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg border border-red-100">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">Erreur</h2>
          <p className="text-red-500">{erreur}</p>
        </div>
      </div>
    )
  }

  if (cours.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-12 rounded-2xl shadow-lg">
          <div className="text-8xl mb-6">📚</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Aucun cours disponible</h2>
          <p className="text-gray-500">Les cours seront bientôt disponibles.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Mes Cours
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Découvrez et téléchargez vos cours disponibles</p>
          <div className="mt-6 h-1 w-24 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Cours Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cours.map((coursItem, index) => (
            <div
              key={coursItem.id}
              className="group bg-white/80 backdrop-blur-sm border border-white/20 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 relative overflow-hidden transform hover:-translate-y-2"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.6s ease-out forwards",
              }}
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full -translate-y-16 translate-x-16 opacity-50 group-hover:scale-110 transition-transform duration-300"></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                      {coursItem.nom}
                    </h3>
                    <span className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 rounded-full shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                      <span className="mr-2">📖</span>
                      {coursItem.matiere}
                    </span>
                  </div>
                </div>

                {/* Download Button */}
                <div className="flex justify-end">
                  <a
                    href={coursItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={async () => {
                      const token = localStorage.getItem("token")
                      try {
                        await fetch(`/api/telecharger/${coursItem.id}`, {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                        })
                      } catch (err) {
                        console.error("Erreur enregistrement téléchargement :", err)
                      }
                    }}
                    className="group/btn inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 hover:rotate-3"
                    title={`Télécharger ${coursItem.nom}`}
                  >
                    <Download className="w-5 h-5 group-hover/btn:animate-bounce" />
                  </a>
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="text-center mt-16">
          <p className="text-slate-500 text-sm">
            {cours.length} cours disponible{cours.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
