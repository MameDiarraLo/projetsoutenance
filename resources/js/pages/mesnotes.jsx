// import { useEffect, useState } from "react";

// export default function ListeNotes({ refresh }) {
//   const [notes, setNotes] = useState([]);
//   const token = localStorage.getItem("token");

//   const fetchNotes = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/mes-notes", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setNotes(data);
//       } else {
//         alert("Erreur lors du chargement des notes");
//       }
//     } catch (error) {
//       alert("Erreur réseau : " + error.message);
//     }
//   };

//   useEffect(() => {
//     fetchNotes();
//   }, [refresh]); // recharge la liste à chaque changement de refresh

//   return (
//     <div className="mt-4">
//       <h2 className="text-xl font-bold mb-2">Mes Notes</h2>
//       {notes.length === 0 ? (
//         <p>Aucune note pour le moment.</p>
//       ) : (
//         <ul className="space-y-3">
//           {notes.map((note) => (
//             <li key={note.id} className="p-3 border rounded shadow">
//               <h3 className="font-semibold">{note.titre}</h3>
//               <p>{note.description}</p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

"use client"

import { useEffect, useState } from "react"

export default function ListeNotes({ refresh }) {
  const [notes, setNotes] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchNotes = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://127.0.0.1:8000/api/mes-notes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (response.ok) {
        setNotes(data)
      } else {
        alert("Erreur lors du chargement des notes")
      }
    } catch (error) {
      alert("Erreur réseau : " + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchNotes()
  }, [refresh])

  const getCardColor = (index) => {
    const colors = [
      "bg-blue-50 border-blue-200",
      "bg-purple-50 border-purple-200",
      "bg-green-50 border-green-200",
      "bg-pink-50 border-pink-200",
      "bg-indigo-50 border-indigo-200",
      "bg-yellow-50 border-yellow-200",
    ]
    return colors[index % colors.length]
  }

  const getAccentColor = (index) => {
    const colors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-pink-500", "bg-indigo-500", "bg-yellow-500"]
    return colors[index % colors.length]
  }

  if (isLoading) {
    return (
      <div className="p-4">
        <div className="flex items-center mb-4">
          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-2"></div>
          <h2 className="text-lg font-semibold text-gray-700">Chargement...</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      {/* Header simple */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Mes Notes</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
          {notes.length} note{notes.length !== 1 ? "s" : ""}
        </span>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <div className="w-8 h-8 bg-gray-300 rounded"></div>
          </div>
          <p className="text-gray-500">Aucune note pour le moment</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {notes.map((note, index) => (
            <div
              key={note.id}
              className={`${getCardColor(index)} border rounded-lg p-3 hover:shadow-md transition-all duration-200 cursor-pointer group relative overflow-hidden`}
            >
              {/* Accent bar */}
              <div className={`absolute top-0 left-0 w-full h-1 ${getAccentColor(index)}`}></div>

              {/* Content */}
              <div className="mt-1">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-gray-900">
                  {note.titre}
                </h3>
                <p className="text-gray-600 text-xs line-clamp-3 leading-relaxed">{note.description}</p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-200">
                <span className="text-xs text-gray-400">#{index + 1}</span>
                <span className="text-xs text-gray-400">{note.description.split(" ").length} mots</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .lg\\:grid-cols-4 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  )
}
