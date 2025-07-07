import React from "react";
import { Download, FileText } from "lucide-react";

const coursList = [
  { titre: "Chapitre 1", fichier: "cours1.pdf" },
  { titre: "Chapitre 2", fichier: "cours2.pdf" },
  { titre: "Chapitre 3", fichier: "cours3.pdf" },
  { titre: "Chapitre 4", fichier: "cours4.pdf" },
  { titre: "Chapitre 5", fichier: "cours5.pdf" },
  { titre: "Chapitre 6", fichier: "cours6.pdf" },
  { titre: "Chapitre 7", fichier: "cours7.pdf" },
  { titre: "Chapitre 8", fichier: "cours8.pdf" },
  { titre: "Chapitre 9", fichier: "cours9.pdf" },
];

export default function Cours() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">📚 Mes Cours</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coursList.map((cours, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">{cours.titre}</h2>
                <p className="text-sm text-gray-500">{cours.fichier}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a
           href={`http://127.0.0.1:8000/cours/${cours.fichier}`}

                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Voir
              </a>
              <a
                href={`http://127.0.0.1:8000/cours/${cours.fichier}`}

                download
                className="px-3 py-1 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex items-center gap-1"
              >
                <Download className="w-4 h-4" />
                Télécharger
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
