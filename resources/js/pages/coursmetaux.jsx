import React from "react";
import { ArrowLeft } from "phosphor-react";
export default function ExercicesMetaux() {
  const exercices = [
    {
      numero: 6,
      donnees: "M(Al) = 27 g/mol, M(O) = 16 g/mol",
      enonce: `L’aluminium s’oxyde à chaud pour donner de l’alumine.
Donne l’équation bilan de la réaction et calcule la masse d’alumine obtenue à partir de 540 g d’aluminium.`
    },
    {
      numero: 7,
      donnees: "M(Zn) = 65 g/mol, M(O) = 16 g/mol, Vm = 22,4 L/mol",
      enonce: `Rappelle l’utilisation industrielle de l’oxyde de zinc (blanc de zinc).
Donne sa formule et son mode de préparation à partir du zinc.
En déduire le volume de dioxygène nécessaire à la préparation de 324 g d’oxyde de zinc.`
    },
    {
      numero: 8,
      donnees: "M(Fe) = 56 g/mol",
      enonce: `Donne l’équation de la combustion du fer dans le dioxygène pur.
Donne le nom du produit obtenu et calcule la masse de fer qu’il faut brûler pour préparer 116 g de ce produit.`
    },
    {
      numero: 9,
      donnees: "M(Fe) = 56 g/mol, M(Zn) = 65 g/mol, M(Al) = 27 g/mol",
      enonce: `Le fer, le zinc et l’aluminium s’oxydent dans le dioxygène pur.
Donne les équations des réactions et calcule la masse de dioxygène nécessaire à l’oxydation d’une mole de chacun.`
    },
    {
      numero: 10,
      donnees: "M(Cl) = 35,5 g/mol, M(H) = 1 g/mol, M(Al) = 27 g/mol, M(O) = 16 g/mol",
      enonce: `Quelle masse d’aluminium faudra-t-il décomposer par l’acide chlorhydrique pour obtenir le volume de dihydrogène nécessaire à la synthèse de 108 g d’eau ?`
    },
    {
      numero: 11,
      donnees: "M(Zn) = 65 g/mol, M(Al) = 27 g/mol, M(Cl) = 35,5 g/mol",
      enonce: `L’acide chlorhydrique réagit avec l’aluminium et le zinc.
Quelle masse d’aluminium faut-il pour obtenir le même volume de dihydrogène qu’avec 6,50 g de zinc ?
Réponse attendue : m = 3,22 g`
    },
    {
      numero: 12,
      donnees: "Cas d’intoxication par fer galvanisé",
      enonce: `12.1 Recherche la signification de “galvanisé”.\n
12.2 Écris l’équation bilan de la réaction possible.\n
12.3 Donne une explication de l’intoxication des enfants.`
    },
    {
      numero: 13,
      donnees: "M(Zn) = 65 g/mol, M(Cu) = 64 g/mol, Vm = 24 L/mol",
      enonce: `Un bijoutier analyse du laiton (alliage cuivre-zinc).\n
13.1 Fais le schéma du montage et donne le nom du gaz recueilli.\n
13.2 Donne une explication du résidu solide (cuivre).\n
13.3 Le volume recueilli est de 110 mL. Quelle est la composition massique de l’alliage ?`
    },
    {
      numero: 14,
      donnees: "Pots : fer, cuivre, zinc",
      enonce: `14.1 Dans quels pots l’acide sulfurique ne peut-il pas être conservé ? Justifie.\n
14.2 Écris les équations ioniques et globales des réactions dans les pots inutilisables.`
    }
  ];

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-10">
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => window.history.back()}
          className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-cyan-600 hover:bg-cyan-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
          aria-label="Retour"
        >
          <ArrowLeft size={24} />
        </button>
      </div>
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-10">
        Exercices sur les Métaux Usuels 🔬
      </h1>

      <div className="max-w-5xl mx-auto grid gap-6">
        {exercices.map((ex) => (
          <div
            key={ex.numero}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500"
          >
            <h2 className="text-xl font-semibold text-blue-700 mb-2">
              Exercice {ex.numero}
            </h2>
            <p className="text-sm text-gray-700 mb-2">
              <strong className="text-gray-900">Données :</strong> {ex.donnees}
            </p>
            <p className="text-gray-800 whitespace-pre-line">{ex.enonce}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
