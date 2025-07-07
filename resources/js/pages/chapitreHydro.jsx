


// "use client"

// import { Link } from "react-router-dom"
// import { FlaskConical, Brain, BookOpen, Settings, ArrowLeft } from "lucide-react"

// const navItems = [
//   { title: "Hydrocarbures", icon: <FlaskConical size={24} />, path: "/chapitrecarbure" },
//   { title: "Quiz", icon: <Brain size={24} />, path: "/chapitrecarbure/quizCarbure" },
//   { title: "Exercices", icon: <BookOpen size={24} />, path: "/chapitrecarbure/courscarbure" },
//   { title: "Paramètres", icon: <Settings size={24} />, path: "/parametres" },
// ]

// export default function Hydrocarbures() {
//   return (
//     <>
//       {/* Flèche retour */}
//       <div className="max-w-7xl mx-auto px-6 pt-6">
//         <button
//           onClick={() => window.history.back()}
//           className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
//         >
//           <ArrowLeft size={24} />
//         </button>
//       </div>

//       {/* Onglets intégrés */}
//       <div className="max-w-7xl mx-auto px-6 pt-4">
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {navItems.map(({ title, icon, path }) => (
//             <Link
//               key={title}
//               to={path}
//               className="flex items-center gap-3 py-4 px-8 bg-white text-gray-700 font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 border border-gray-200"
//             >
//               {icon}
//               <span>{title}</span>
//             </Link>
//           ))}
//         </div>
//       </div>

//       {/* Contenu principal */}
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 py-8">
//         <div className="max-w-7xl mx-auto px-6 pb-8">
//           <header className="mb-16 text-center">
//             <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 drop-shadow-lg">
//               Chapitre : Hydrocarbures
//             </h1>
//           </header>

//           {/* Introduction enrichie */}
//           <section className="mb-16">
//             <div className="bg-white rounded-2xl shadow-xl p-10 border-l-8 border-blue-600">
//               <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
//                 <span className="text-4xl">🧪</span>
//                 Introduction
//               </h2>
//               <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl border border-blue-200">
//                 <p className="text-lg leading-relaxed text-blue-900 mb-6">
//                   Les hydrocarbures représentent une classe essentielle de composés organiques composés exclusivement
//                   d'atomes de <strong className="text-blue-700">carbone et d'hydrogène</strong>. Ils constituent la base
//                   de nombreuses ressources énergétiques majeures telles que le pétrole et le gaz naturel. Ces composés
//                   sont omniprésents dans notre vie quotidienne, que ce soit sous forme de carburants pour les véhicules,
//                   de matières premières pour l'industrie chimique, ou encore dans la fabrication de plastiques et
//                   médicaments.
//                 </p>
//                 <p className="text-lg leading-relaxed text-blue-900">
//                   Cependant, leur utilisation soulève d'importants{" "}
//                   <strong className="text-red-600">enjeux environnementaux</strong>. Leur combustion libère des gaz
//                   responsables de l'effet de serre et de la pollution atmosphérique. Ce chapitre vous invite à découvrir
//                   la chimie des hydrocarbures, leurs familles, leurs propriétés et les risques liés à leur usage.
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* Thème */}
//           <section className="mb-16">
//             <div className="bg-white rounded-2xl shadow-xl p-10 border-l-8 border-purple-600">
//               <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
//                 <span className="text-4xl">🎯</span>
//                 Thème
//               </h2>
//               <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl border border-purple-200">
//                 <ul className="list-disc list-inside space-y-4 text-lg text-purple-900 mb-8">
//                   <li>Étude de la chimie des composés organiques et des médicaments</li>
//                   <li>Analyse du pétrole, du gaz naturel et des matières plastiques</li>
//                   <li>Exploration de la pétrochimie et de la pétroléochimie</li>
//                 </ul>
//                 <div className="bg-white p-6 rounded-xl shadow-md border border-purple-300">
//                   <p className="font-bold text-purple-800 mb-3 text-xl">📚 Lexique clé :</p>
//                   <p className="text-purple-700 text-lg leading-relaxed">
//                     Hydrocarbure, familles d'hydrocarbures, formules brutes, formule générale, combustion complète,
//                     combustion incomplète, distillation fractionnée.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Travail personnel */}
//           <section className="mb-16">
//             <div className="bg-white rounded-2xl shadow-xl p-10 border-l-8 border-blue-600">
//               <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
//                 <span className="text-4xl">📝</span>
//                 Travail personnel
//               </h2>
//               <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200">
//                 <p className="text-lg text-blue-900 mb-6 leading-relaxed">
//                   Le <strong className="text-blue-700">butane</strong> est un hydrocarbure gazeux utilisé pour la
//                   cuisson. Ce travail vous invite à approfondir la compréhension de ses réactions chimiques :
//                 </p>
//                 <div className="grid md:grid-cols-1 gap-4 mb-6">
//                   <div className="bg-white p-6 rounded-xl shadow-md border border-blue-300">
//                     <h3 className="font-bold text-blue-700 mb-4 text-lg">🔥 Questions de réflexion :</h3>
//                     <ul className="list-disc list-inside space-y-3 text-blue-800">
//                       <li>Quels sont les réactifs impliqués lors de la combustion du butane ?</li>
//                       <li>Quels produits sont formés lors d'une combustion complète ?</li>
//                       <li>Quel est le produit toxique généré lors d'une combustion incomplète ?</li>
//                     </ul>
//                   </div>
//                 </div>
//                 <p className="text-lg text-blue-900 leading-relaxed">
//                   Vous découvrirez également les diverses utilisations domestiques des hydrocarbures issus du pétrole et
//                   du gaz naturel.
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* Objectifs spécifiques */}
//           <section className="mb-16">
//             <div className="bg-white rounded-2xl shadow-xl p-10 border-l-8 border-purple-600">
//               <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
//                 <span className="text-4xl">🎯</span>
//                 Objectifs spécifiques
//               </h2>
//               <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-8 rounded-xl border border-purple-200">
//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div className="bg-white p-6 rounded-xl shadow-md border border-purple-300">
//                     <h3 className="font-bold text-purple-700 mb-3 text-lg flex items-center gap-2">
//                       <span className="text-xl">🔍</span>
//                       Identification
//                     </h3>
//                     <p className="text-purple-800">
//                       Identifier la famille d'un hydrocarbure à partir de sa formule brute.
//                     </p>
//                   </div>
//                   <div className="bg-white p-6 rounded-xl shadow-md border border-purple-300">
//                     <h3 className="font-bold text-purple-700 mb-3 text-lg flex items-center gap-2">
//                       <span className="text-xl">⚗️</span>
//                       Équations
//                     </h3>
//                     <p className="text-purple-800">
//                       Écrire et utiliser l'équation-bilan de combustion complète d'un hydrocarbure.
//                     </p>
//                   </div>
//                   <div className="bg-white p-6 rounded-xl shadow-md border border-purple-300">
//                     <h3 className="font-bold text-purple-700 mb-3 text-lg flex items-center gap-2">
//                       <span className="text-xl">🏠</span>
//                       Applications
//                     </h3>
//                     <p className="text-purple-800">
//                       Comprendre l'importance des hydrocarbures dans la vie quotidienne.
//                     </p>
//                   </div>
//                   <div className="bg-white p-6 rounded-xl shadow-md border border-purple-300">
//                     <h3 className="font-bold text-purple-700 mb-3 text-lg flex items-center gap-2">
//                       <span className="text-xl">⚠️</span>
//                       Risques
//                     </h3>
//                     <p className="text-purple-800">
//                       Connaître les risques et la pollution liés à leur usage domestique.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Contenus essentiels */}
//           <section className="mb-16">
//             <div className="bg-white rounded-2xl shadow-xl p-10 border-l-8 border-green-600">
//               <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-8 flex items-center gap-4">
//                 <span className="text-4xl">📚</span>
//                 Contenus essentiels
//               </h2>

//               {/* Familles d'hydrocarbures */}
//               <article className="mb-12">
//                 <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl border border-green-200">
//                   <h3 className="text-2xl font-bold text-green-700 mb-6 flex items-center gap-3">
//                     <span className="text-3xl">🧬</span>
//                     Familles d'hydrocarbures
//                   </h3>
//                   <p className="text-lg leading-relaxed text-green-900 mb-6">
//                     Les hydrocarbures sont uniquement formés d'atomes de carbone et d'hydrogène. Ils sont classés en 3
//                     grandes familles :
//                   </p>
//                   <div className="grid md:grid-cols-3 gap-6">
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-green-300">
//                       <h4 className="font-bold text-green-700 mb-3 text-lg">🔗 Alcanes</h4>
//                       <p className="text-green-800 mb-2">Saturés</p>
//                       <div className="bg-green-100 p-3 rounded-lg font-mono text-center">
//                         <code className="text-green-700 font-bold">CₙH₂ₙ₊₂</code>
//                       </div>
//                       <p className="text-sm text-green-600 mt-2">Ex : CH₄, C₂H₆</p>
//                     </div>
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-green-300">
//                       <h4 className="font-bold text-green-700 mb-3 text-lg">⚡ Alcènes</h4>
//                       <p className="text-green-800 mb-2">Une double liaison</p>
//                       <div className="bg-green-100 p-3 rounded-lg font-mono text-center">
//                         <code className="text-green-700 font-bold">CₙH₂ₙ</code>
//                       </div>
//                       <p className="text-sm text-green-600 mt-2">Ex : C₂H₄</p>
//                     </div>
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-green-300">
//                       <h4 className="font-bold text-green-700 mb-3 text-lg">⚡⚡ Alcynes</h4>
//                       <p className="text-green-800 mb-2">Une triple liaison</p>
//                       <div className="bg-green-100 p-3 rounded-lg font-mono text-center">
//                         <code className="text-green-700 font-bold">CₙH₂ₙ₋₂</code>
//                       </div>
//                       <p className="text-sm text-green-600 mt-2">Ex : C₂H₂</p>
//                     </div>
//                   </div>
//                 </div>
//               </article>

//               {/* Propriétés chimiques */}
//               <article className="mb-12">
//                 <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-xl border border-orange-200">
//                   <h3 className="text-2xl font-bold text-orange-700 mb-6 flex items-center gap-3">
//                     <span className="text-3xl">🔥</span>
//                     Propriétés chimiques
//                   </h3>
//                   <div className="grid md:grid-cols-2 gap-6">
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-green-300">
//                       <h4 className="font-bold text-green-700 mb-3 text-lg">✅ Combustion complète</h4>
//                       <div className="bg-green-100 p-4 rounded-lg font-mono text-center mb-3">
//                         <code className="text-green-700 font-bold">CO₂ + H₂O + énergie</code>
//                       </div>
//                       <p className="text-green-800 text-sm">Produits non toxiques</p>
//                     </div>
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-red-300">
//                       <h4 className="font-bold text-red-700 mb-3 text-lg">⚠️ Combustion incomplète</h4>
//                       <div className="bg-red-100 p-4 rounded-lg font-mono text-center mb-3">
//                         <code className="text-red-700 font-bold">C + CO (toxique)</code>
//                       </div>
//                       <p className="text-red-800 text-sm">Produits dangereux</p>
//                     </div>
//                   </div>
//                 </div>
//               </article>

//               {/* Pétrochimie et synthèse */}
//               <article>
//                 <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl border border-blue-200">
//                   <h3 className="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-3">
//                     <span className="text-3xl">🏭</span>
//                     Pétrochimie et synthèse
//                   </h3>
//                   <p className="text-lg leading-relaxed text-blue-900 mb-6">
//                     Le pétrole est distillé pour produire carburants, solvants, plastiques… Ces produits sont essentiels
//                     mais présentent aussi des <strong className="text-red-600">impacts environnementaux majeurs</strong>
//                     .
//                   </p>
//                   <div className="grid md:grid-cols-4 gap-4">
//                     <div className="bg-white p-4 rounded-xl shadow-md border border-blue-300 text-center">
//                       <div className="text-2xl mb-2">⛽</div>
//                       <p className="font-semibold text-blue-700">Carburants</p>
//                     </div>
//                     <div className="bg-white p-4 rounded-xl shadow-md border border-blue-300 text-center">
//                       <div className="text-2xl mb-2">🧪</div>
//                       <p className="font-semibold text-blue-700">Solvants</p>
//                     </div>
//                     <div className="bg-white p-4 rounded-xl shadow-md border border-blue-300 text-center">
//                       <div className="text-2xl mb-2">🛍️</div>
//                       <p className="font-semibold text-blue-700">Plastiques</p>
//                     </div>
//                     <div className="bg-white p-4 rounded-xl shadow-md border border-blue-300 text-center">
//                       <div className="text-2xl mb-2">💊</div>
//                       <p className="font-semibold text-blue-700">Médicaments</p>
//                     </div>
//                   </div>
//                 </div>
//               </article>
//             </div>
//           </section>
//         </div>
//       </div>
//     </>
//   )
// }


import React from "react";

export default function ExercicesHydrocarbures() {
  const exercices = [
    {
      title: "Exercice 1",
      questions: [
        { type: "text", content: "1.1 Complète les phrases suivantes :" },
        {
          type: "text",
          content:
            "Les hydrocarbures sont des composés ne contenant que les éléments………….. et ............ Le composé de formule brute C₄H₁₀ appartient à la famille des ........ Son nom est le ........ La combustion complète d’un … produit de l’eau et du dioxyde de carbone. Sa combustion incomplète produit du carbone … et d’autres produits dont certains sont toxiques comme le monoxyde de …. Les alcènes sont des …. On peut citer entre autres l’… de formule brute …. Leur formule générale est ... L’acétylène ou éthyne (C₂H₂) appartient à la famille des …",
        },
        { type: "text", content: "1.2 Complète puis équilibre les équations :" },
        {
          type: "equation",
          content: "C₄H₁₀ + … → CO₂ + H₂O\nC₂H₄ + O₂ → … + H₂O\nC₂H₂ + O₂ → CO₂ + …",
        },
      ],
    },
    {
      title: "Exercice 2",
      questions: [
        { type: "text", content: "Réponds par vrai ou faux :" },
        {
          type: "list",
          items: [
            "2.1 Un hydrocarbure est formé uniquement d’atomes de carbone et d’hydrogène.",
            "2.2 À température ordinaire, tous les hydrocarbures sont gazeux.",
            "2.3 La combustion complète d’un hydrocarbure produit de l’eau et du dihydrogène.",
            "2.4 On peut préparer du méthane par action de l’eau chaude sur du carbure d’aluminium.",
            "2.5 Les alcynes ont pour formule générale CnH2n−2.",
          ],
        },
      ],
    },
    {
      title: "Exercice 3",
      questions: [
        { type: "text", content: "3.1 Complète en choisissant le mot correct :" },
        {
          type: "list",
          items: [
            "3.1.1 Les hydrocarbures sont des corps moléculaires/atomiques constitués uniquement de carbone et d’hydrogène.",
            "3.1.2 Les alcanes ont pour formule brute/générale CnH2n+2.",
          ],
        },
        { type: "text", content: "3.2 Choisis la bonne réponse :" },
        {
          type: "list",
          items: [
            "3.2.1 Les alcènes ont pour formule : a) CnH2n+2 b) CnH2n c) CnH2n−2",
            "3.2.2 Les alcynes sont des hydrocarbures : a) saturés b) non saturés c) insaturés",
          ],
        },
      ],
    },
    {
      title: "Exercice 4",
      questions: [
        { type: "text", content: "Un hydrocarbure a pour formule brute C4H10" },
        { type: "text", content: "4.1 Donne son nom et sa famille." },
        { type: "text", content: "4.2 Ecris l’équation-bilan de sa combustion complète dans le dioxygène de l’air." },
        { type: "text", content: "4.3 Une bouteille de cuisine contient 13 kg de cet hydrocarbure. Calcule la quantité de matière (nombre de mole) contenue dans ces 13 kg." },
        { type: "text", content: "4.4 La cuisinière brule 25 moles de cet hydrocarbure, chaque jour, pour préparer les repas. Calcule la durée d’utilisation en jours de cette bouteille." },
      ]
    },
    {
      title: "Exercice 5 : Le chalumeau oxyacétylénique",
      questions: [
        { type: "text", content: "5.1 Ecris la formule brute de la molécule d’acétylène." },
        { type: "text", content: "5.2 La combustion complète de l’acétylène produit de l’eau et du dioxyde de carbone. Ecris l’équation-bilan de la réaction." },
        { type: "text", content: "5.3 Lors d’une combustion de l’éthyne ou acétylène (C2H2) qui consomme 80 g de dioxygène (O2), il se forme 88 g de dioxyde de carbone (CO2) et 18 g d’eau (H2O)." },
        { type: "text", content: "5.3.1 Quelle est la masse de l’éthyne qui est brulée ?" },
        { type: "text", content: "5.3.2 Grâce à quelle loi as-tu pu calculer cette masse ?" },
      ]
    },
    {
      title: "Exercice 6",
      questions: [
        { type: "text", content: "Un alcane A est utilisé pour le chauffage domestique. La masse molaire moléculaire de A est de M = 58g/mol." },
        { type: "text", content: "6.1 Rappelle la formule générale des alcanes en fonction de n." },
        { type: "text", content: "6.2 Trouve la formule brute de A et donne son nom." },
        { type: "text", content: "6.3 La combustion complète d’une masse m de l’alcane A produit 4 moles de dioxyde de carbone." },
        { type: "text", content: "6.3.1 Ecris l’équation- bilan de la réaction." },
        { type: "text", content: "6.3.2 Trouve la masse m d’alcane utilisée." },
      ]
    },
    {
      title: "Exercice 7",
      questions: [
        { type: "text", content: "On donne VM = 25 L.mol-1" },
        { type: "text", content: "7.1 Ecris la formule brute de cet alcane et donne son nom." },
        { type: "text", content: "7.2 La combustion complète de cet alcane a nécessité 2,5 L de dioxygène." },
        { type: "text", content: "7.2.1 Ecris l’équation-bilan de cette réaction de combustion" },
        { type: "text", content: "7.2.2 Calcule la masse d’alcane qui a réagi au cours de cette combustion." },
        { type: "text", content: "7.2.3 Trouve le volume de dioxyde de carbone formé." },
      ]
    },
    {
      title: "Exercice 8",
      questions: [
        { type: "text", content: "On prendra : volume molaire VM = 24 L.mol-1" },
        { type: "text", content: "8.1 La combustion complète de 1,16 g d’un alcane produit 3,52 g de dioxyde de carbone et 1,8 g d’eau." },
        { type: "text", content: "8.1.1 Vérifie que la formule de l’alcane est C4H10" },
        { type: "text", content: "8.1.2 Comment mettre en évidence qualitativement le dioxyde de carbone lors de la combustion d’un alcane ?" },
        { type: "text", content: "8.2 Une bouteille de cuisine contient 13 kg de cet alcane. Calcule le volume de dioxygène nécessaire à la combustion complète de l’alcane contenu dans cette bouteille." },
      ]
    },
    {
      title: "Exercice 9",
      questions: [
        { type: "text", content: "Calcule la masse et le volume (dans les CNTP) de méthane que l’on obtient en décomposant 26 g de carbure d’aluminium (Al4C3) par de l’eau (H2O)." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-800 mb-10">
          🧪 Exercices sur les Hydrocarbures
        </h1>

        {exercices.map((ex, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg border border-blue-100 mb-8 p-6 hover:shadow-xl transition-all duration-300"
          >
            <h2 className="text-xl font-semibold text-blue-700 mb-4">
              {ex.title}
            </h2>

            {ex.questions.map((q, idx) => (
              <div key={idx} className="mb-4">
                {q.type === "text" && (
                  <p className="text-gray-700 whitespace-pre-line">{q.content}</p>
                )}
                {q.type === "equation" && (
                  <pre className="bg-blue-50 text-sm text-blue-900 p-3 rounded-md border border-blue-200 whitespace-pre-wrap">
                    {q.content}
                  </pre>
                )}
                {q.type === "list" && (
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    {q.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
