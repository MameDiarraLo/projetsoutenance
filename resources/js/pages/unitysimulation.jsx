
// import React, { useState } from 'react';

// export default function UnitySimulationPage() {
//   const [openPanels, setOpenPanels] = useState({
//     consigne: true,
//     observation: true,
//     interpretation: false,
//     conclusion: false,
//   });

//   const togglePanel = (panel) => {
//     setOpenPanels((prev) => ({
//       ...prev,
//       [panel]: !prev[panel],
//     }));
//   };

//   const consignes = [
//     "Les burettes au-dessus des béchers contiennent du Bleu de Bromothymol (BBT).",
//     "Les béchers contiennent respectivement : acide chlorhydrique (HCl), hydroxyde de sodium (NaOH) et eau distillée.",
//     "Utiliser le curseur pour régler les volumes des solutions.",
//     "Consultez le diagramme de pH pour déterminer le niveau d’acidité ou de basicité de chaque solution",
//   ];

//   const observations = [
//     { couleur: "jaune", substance: "HCl (acide chlorhydrique)" },
//     { couleur: "bleu", substance: "NaOH (hydroxyde de sodium)" },
//     { couleur: "verte", substance: "eau distillée" },
//   ];

//  const interpretations = [
//   {
//     couleur: "Vert",
//     signification:
//       "L’eau distillée est neutre : elle contient autant d’ions H⁺ que OH⁻ → pH ≈ 7 → le BBT reste vert.",
//   },
//   {
//     couleur: "Bleu",
//     signification:
//       "La solution de NaOH (hydroxyde de sodium) est basique : elle libère beaucoup d’ions OH⁻ → pH > 7 → le BBT devient bleu.",
//   },
//   {
//     couleur: "Jaune",
//     signification:
//       "La solution de HCl (acide chlorhydrique) est acide : elle libère beaucoup d’ions H⁺ → pH < 7 → le BBT devient jaune.",
//   },
// ];


//   const conclusions = [
//     "Une solution est acide si elle devient jaune avec le BBT.",
//     "Elle est basique si elle devient bleue.",
//     "Elle est neutre si elle devient verte.",
//   ];

//   return (
//     <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50 p-6 gap-6">
//       {/* Partie Simulation */}
//       <div className="flex-1">
//         {/* <h2 className="text-2xl font-bold text-blue-700 mb-4">🔬 Simulation Acide-Base</h2> */}
//         <div className="w-full max-w-[960px] aspect-video border shadow-lg rounded overflow-hidden">
//   <iframe
//     src="/acidebase/index.html"
//     title="Simulation Unity"
//     className="w-full h-full"
//     allowFullScreen
//   />
// </div>



//       </div>

//       {/* Partie Explication (droite) */}
//       <div className="w-full lg:w-96 flex flex-col gap-4 overflow-y-auto">

//         {/* Panel Réutilisable */}
//         {[
//           {
//             id: "consigne",
//             title: "📘 Consigne",
//             color: "blue",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {consignes.map((c, i) => <li key={i}>{c}</li>)}
//               </ul>
//             ),
//           },
//           {
//             id: "observation",
//             title: "👁️ Observation",
//             color: "yellow",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {observations.map((o, i) => (
//                   <li key={i}>
//                     {o.substance} → <span className={`text-${o.couleur}-600 font-semibold`}>{o.couleur}</span>
//                   </li>
//                 ))}
//               </ul>
//             ),
//           },
//           {
//             id: "interpretation",
//             title: "🧠 Interprétation",
//             color: "green",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {interpretations.map((i, idx) => (
//                   <li key={idx}>
//                     <strong className={`text-${i.couleur.toLowerCase()}-700`}>{i.couleur} :</strong> {i.signification}
//                   </li>
//                 ))}
//               </ul>
//             ),
//           },
//           {
//             id: "conclusion",
//             title: "✅ Conclusion",
//             color: "purple",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {conclusions.map((c, i) => <li key={i}>{c}</li>)}
//               </ul>
//             ),
//           },
//         ].map((panel) => (
//           <div
//             key={panel.id}
//             className={`bg-white rounded shadow border-l-4 border-${panel.color}-500`}
//           >
//             <div
//               className={`p-4 cursor-pointer bg-${panel.color}-50 hover:bg-${panel.color}-100 transition`}
//               onClick={() => togglePanel(panel.id)}
//             >
//               <div className="flex justify-between items-center">
//                 <h3 className={`text-${panel.color}-700 font-semibold`}>{panel.title}</h3>
//                 <span className="text-xl">{openPanels[panel.id] ? "▲" : "▼"}</span>
//               </div>
//             </div>
//             {openPanels[panel.id] && (
//               <div className="p-4 border-t text-sm">{panel.content}</div>
//             )}
//           </div>
//         ))}

//       </div>
//     </div>
//   );
// }



// import React, { useState } from 'react';
// import AjouterFavorisButton from '../composants/boutonfavoris';

// export default function UnitySimulationPage() {
//   const [openPanels, setOpenPanels] = useState({
//     consigne: true,
//     observation: true,
//     interpretation: false,
//     conclusion: false,
//   });

//   const togglePanel = (panel) => {
//     setOpenPanels((prev) => ({
//       ...prev,
//       [panel]: !prev[panel],
//     }));
//   };

//   const consignes = [
//     "Les burettes au-dessus des béchers contiennent du Bleu de Bromothymol (BBT).",
//     "Les béchers contiennent respectivement : acide chlorhydrique (HCl), hydroxyde de sodium (NaOH) et eau distillée.",
//     "Utiliser le curseur pour régler les volumes des solutions.",
//     "Consultez le diagramme de pH pour déterminer le niveau d’acidité ou de basicité de chaque solution",
//   ];

//   const observations = [
//     { couleur: "jaune", substance: "HCl (acide chlorhydrique)" },
//     { couleur: "bleu", substance: "NaOH (hydroxyde de sodium)" },
//     { couleur: "verte", substance: "eau distillée" },
//   ];

//   const interpretations = [
//     {
//       couleur: "Vert",
//       signification: "L’eau distillée est neutre : elle contient autant d’ions H⁺ que OH⁻ → pH ≈ 7 → le BBT reste vert.",
//     },
//     {
//       couleur: "Bleu",
//       signification: "La solution de NaOH est basique : elle libère des ions OH⁻ → pH > 7 → le BBT devient bleu.",
//     },
//     {
//       couleur: "Jaune",
//       signification: "La solution de HCl est acide : elle libère des ions H⁺ → pH < 7 → le BBT devient jaune.",
//     },
//   ];

//   const conclusions = [
//     "Une solution est acide si elle devient jaune avec le BBT.",
//     "Elle est basique si elle devient bleue.",
//     "Elle est neutre si elle devient verte.",
//   ];

//   return (
//     <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50 p-6 gap-6">
//       {/* Partie Simulation */}
//       <div className="flex-1">
//         <div className="w-full max-w-[960px] aspect-video border shadow-lg rounded overflow-hidden">
//           <iframe
//             src="/acidebase/index.html"
//             title="Simulation Unity"
//             className="w-full h-full"
//             allowFullScreen
//           />
//         </div>

//         {/* Bouton Ajouter aux favoris */}
//         <AjouterFavorisButton />
//       </div>

//       {/* Partie Explication */}
//       <div className="w-full lg:w-96 flex flex-col gap-4 overflow-y-auto">
//         {[
//           {
//             id: "consigne",
//             title: "📘 Consigne",
//             color: "blue",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {consignes.map((c, i) => <li key={i}>{c}</li>)}
//               </ul>
//             ),
//           },
//           {
//             id: "observation",
//             title: "👁️ Observation",
//             color: "yellow",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {observations.map((o, i) => (
//                   <li key={i}>
//                     {o.substance} → <span className={`text-${o.couleur}-600 font-semibold`}>{o.couleur}</span>
//                   </li>
//                 ))}
//               </ul>
//             ),
//           },
//           {
//             id: "interpretation",
//             title: "🧠 Interprétation",
//             color: "green",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {interpretations.map((i, idx) => (
//                   <li key={idx}>
//                     <strong className={`text-${i.couleur.toLowerCase()}-700`}>{i.couleur} :</strong> {i.signification}
//                   </li>
//                 ))}
//               </ul>
//             ),
//           },
//           {
//             id: "conclusion",
//             title: "✅ Conclusion",
//             color: "purple",
//             content: (
//               <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
//                 {conclusions.map((c, i) => <li key={i}>{c}</li>)}
//               </ul>
//             ),
//           },
//         ].map((panel) => (
//           <div
//             key={panel.id}
//             className={`bg-white rounded shadow border-l-4 border-${panel.color}-500`}
//           >
//             <div
//               className={`p-4 cursor-pointer bg-${panel.color}-50 hover:bg-${panel.color}-100 transition`}
//               onClick={() => togglePanel(panel.id)}
//             >
//               <div className="flex justify-between items-center">
//                 <h3 className={`text-${panel.color}-700 font-semibold`}>{panel.title}</h3>
//                 <span className="text-xl">{openPanels[panel.id] ? "▲" : "▼"}</span>
//               </div>
//             </div>
//             {openPanels[panel.id] && (
//               <div className="p-4 border-t text-sm">{panel.content}</div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



 import React, { useState } from 'react';
import AjouterFavorisButton from '../composants/boutonfavoris';

export default function UnitySimulationPage() {
  const [openPanels, setOpenPanels] = useState({
    consigne: true,
    observation: true,
    interpretation: false,
    conclusion: false,
  });

  const togglePanel = (panel) => {
    setOpenPanels((prev) => ({
      ...prev,
      [panel]: !prev[panel],
    }));
  };

  const consignes = [
    "Les burettes au-dessus des béchers contiennent du Bleu de Bromothymol (BBT).",
    "Les béchers contiennent respectivement : acide chlorhydrique (HCl), hydroxyde de sodium (NaOH) et eau distillée.",
    "Utiliser le curseur pour régler les volumes des solutions.",
    "Consultez le diagramme de pH pour déterminer le niveau d’acidité ou de basicité de chaque solution",
  ];

  const observations = [
    { couleur: "jaune", substance: "HCl (acide chlorhydrique)" },
    { couleur: "bleu", substance: "NaOH (hydroxyde de sodium)" },
    { couleur: "verte", substance: "eau distillée" },
  ];

  const interpretations = [
    {
      couleur: "Vert",
      signification: "L’eau distillée est neutre : elle contient autant d’ions H⁺ que OH⁻ → pH ≈ 7 → le BBT reste vert.",
    },
    {
      couleur: "Bleu",
      signification: "La solution de NaOH est basique : elle libère des ions OH⁻ → pH > 7 → le BBT devient bleu.",
    },
    {
      couleur: "Jaune",
      signification: "La solution de HCl est acide : elle libère des ions H⁺ → pH < 7 → le BBT devient jaune.",
    },
  ];

  const conclusions = [
    "Une solution est acide si elle devient jaune avec le BBT.",
    "Elle est basique si elle devient bleue.",
    "Elle est neutre si elle devient verte.",
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50 p-6 gap-6">
      {/* Partie Simulation */}
      <div className="flex-1">
        <div className="w-full max-w-[960px] aspect-video border shadow-lg rounded overflow-hidden">
          <iframe
            src="/acidebase/index.html"
            title="Simulation Unity"
            className="w-full h-full"
            allowFullScreen
          />
        </div>

        {/* Bouton Ajouter aux favoris */}
        <AjouterFavorisButton />
      </div>

      {/* Partie Explication */}
      <div className="w-full lg:w-96 flex flex-col gap-4 overflow-y-auto">
        {[
          {
            id: "consigne",
            title: "📘 Consigne",
            color: "blue",
            content: (
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {consignes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            ),
          },
          {
            id: "observation",
            title: "👁️ Observation",
            color: "yellow",
            content: (
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {observations.map((o, i) => (
                  <li key={i}>
                    {o.substance} → <span className={`text-${o.couleur}-600 font-semibold`}>{o.couleur}</span>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            id: "interpretation",
            title: "🧠 Interprétation",
            color: "green",
            content: (
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {interpretations.map((i, idx) => (
                  <li key={idx}>
                    <strong className={`text-${i.couleur.toLowerCase()}-700`}>{i.couleur} :</strong> {i.signification}
                  </li>
                ))}
              </ul>
            ),
          },
          {
            id: "conclusion",
            title: "✅ Conclusion",
            color: "purple",
            content: (
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {conclusions.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            ),
          },
        ].map((panel) => (
          <div
            key={panel.id}
            className={`bg-white rounded shadow border-l-4 border-${panel.color}-500`}
          >
            <div
              className={`p-4 cursor-pointer bg-${panel.color}-50 hover:bg-${panel.color}-100 transition`}
              onClick={() => togglePanel(panel.id)}
            >
              <div className="flex justify-between items-center">
                <h3 className={`text-${panel.color}-700 font-semibold`}>{panel.title}</h3>
                <span className="text-xl">{openPanels[panel.id] ? "▲" : "▼"}</span>
              </div>
            </div>
            {openPanels[panel.id] && (
              <div className="p-4 border-t text-sm">{panel.content}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}















