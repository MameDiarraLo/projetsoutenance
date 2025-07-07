
import React, { useState } from 'react';

export default function SimulationMetauxPage() {
  const [openPanel, setOpenPanel] = useState(null);

  const togglePanel = (id) => {
    setOpenPanel(openPanel === id ? null : id);
  };

  const simulations = [
    {
      id: "fer-aluminium",
      titre: "🧪 Fer & Aluminium",
      observation: `Dans les bechers  contenant de l’eau, on observe une montée du niveau d’eau, accompagnée respectivement de la formation de rouille sur la barre de fer et de l’apparition d’une fine couche protectrice sur le morceau d’aluminium.
Dans les bechres contenant de l’huile, cette dernière empêche le contact avec l’air : le niveau du l'huile reste inchangé, et le fer ainsi que l’aluminium ne présentent aucune altération visible.`,
      interpretation: `La montée de l’eau dans les tubes montre que du dioxygène a été consommé, signe d’une oxydation. Le fer rouille en formant un composé friable qui continue de se dégrader. L’aluminium, lui, forme une fine couche protectrice qui bloque l’oxydation : c’est la passivation. En présence d’huile, aucune oxydation ne se produit car l’air et l’eau sont absents, donc le fer et l’aluminium restent inchangés.`,
      conclusion: `Le fer s’altère et se recouvre à l’air humide d’une couche rougeâtre et poreuse appelée rouille constituée d’oxyde ferrique (Fe2O3) hydraté. Sans protection, cette corrosion peut se poursuivre en profondeur et transformer tout le métal.
L’aluminium se recouvre à l’air humide d’une couche mince imperméable appelée alumine (Aℓ2O3) qui adhère sur le reste du métal et qui le protège.
Les autres métaux usuels réagissent avec l’air humide en donnant des hydrocarbonates métalliques.`,
      equation: `4Fe + 3O2 → 2Fe2O3\n4Aℓ + 3O2 → 2Aℓ2O3`
    },
    {
      id: "zinc",
      titre: "🔥 Zinc chauffé à la flamme",
      observation: `Lorsqu’on chauffe le zinc sur le feu, on observe un dégagement important de fumée blanche qui s’élève rapidement. Une poudre blanche se forme autour du métal.`,
      interpretation: `La fumée blanche observée lors du chauffage du zinc correspond à un dégagement de poudre d’oxyde de zinc (ZnO), formée par la réaction chimique entre le zinc et le dioxygène de l’air.`,
      conclusion: `À chaud, les métaux peuvent réagir avec l’oxygène de l’air pour former des oxydes visibles. C’est ce qu’on appelle l’oxydation à chaud. Dans le cas du zinc chauffé on a une fumée blanche d’oxyde de zinc (ZnO), signe de cette transformation chimique.`,
      equation: `2Zn + O2 → 2ZnO`
    },
    {
      id: "plomb",
      titre: "♨️ Plomb chauffé",
      observation: `En chauffant le plomb, on remarque que vers 327 °C, il fond et une pellicule jaune apparaît à sa surface. En poursuivant le chauffage vers 450 °C, cette pellicule devient rouge-brun.`,
      interpretation: `La pellicule jaune qui apparaît vers 327 °C correspond à la formation du massicot, un oxyde de plomb(II) de formule PbO. Lorsqu’elle devient rouge-brun autour de 450 °C, cela indique la formation du minium, un oxyde mixte de plomb(II,IV) de formule Pb3O4.`,
      conclusion: `À chaud, les métaux peuvent réagir avec l’oxygène de l’air pour former des oxydes visibles. Le plomb chauffé forme d’abord une pellicule jaune d’oxyde de plomb(II) (PbO), puis, à température plus élevée, une couche rouge-brun de minium (Pb3O4), illustrant l’évolution de l’oxydation avec la chaleur.`,
      equation: `2Pb + O2 → 2PbO (massicot)\n6PbO + O2 → 2Pb3O4 (minium)`
    },
    {
      id: "cuivre",
      titre: "🧪 Acide nitrique sur le cuivre",
      observation: `Lorsqu’on verse l’acide nitrique dans le bécher contenant du cuivre, un gaz de couleur roux se dégage. Le liquide devient progressivement bleu, et l’on observe également l’apparition d’une substance blanche.`,
      interpretation: `Le cuivre métallique se dissout dans l'acide nitrique, formant du nitrate de cuivre (Cu(NO3)2), qui colore le liquide en bleu, de l'oxyde nitrique (NO), un gaz incolore qui réagit ensuite avec l'oxygène de l'air pour former du dioxyde d'azote (NO2), un gaz brun-rouge visible, et de l'eau (H2O).`,
      conclusion: `Le cuivre (Cu) solide a réagi avec l’acide nitrique (HNO3) : ils ont disparu au cours de la réaction. À leur place, on observe la formation d’un liquide bleu (nitrate de cuivre Cu(NO₃)₂), d’un gaz brun (dioxyde d’azote NO2) et de l’eau (H2O).`,
      equation: `3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O`
    }
  ];

  const current = simulations.find((s) => s.id === openPanel);

  return (
    <div className="flex flex-col min-h-screen p-6 bg-gray-50">
      {/* Boutons en haut */}
      {/* <div className="flex flex-wrap gap-3 mb-4">
        {simulations.map((simu) => (
          <button
            key={simu.id}
            onClick={() => togglePanel(simu.id)}
            className={`text-sm px-4 py-1 rounded-full border font-medium ${
              openPanel === simu.id
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-600 hover:bg-blue-50"
            }`}
          >
            {simu.titre}
          </button>
        ))}
      </div> */}
      <div className="flex flex-wrap gap-3 mb-4 justify-start pl-10">
  {simulations.map((simu) => (
    <button
      key={simu.id}
      onClick={() => togglePanel(simu.id)}
      className={`text-sm px-4 py-1 rounded-full border font-medium ${
        openPanel === simu.id
          ? "bg-blue-600 text-white"
          : "bg-white text-blue-600 border-blue-600 hover:bg-blue-50"
      }`}
    >
      {simu.titre}
    </button>
  ))}
</div>


      
{/* Contenu affiché au-dessus de la vidéo */}
{current && (
  <div className="bg-white p-4 rounded shadow border space-y-4">
    <h2 className="text-lg font-bold text-blue-800">{current.titre}</h2>

    <div>
      <h4 className="font-semibold text-yellow-600">🔍 Observation</h4>
      <p className="text-sm text-gray-700 whitespace-pre-line">{current.observation}</p>
    </div>
    <div>
      <h4 className="font-semibold text-green-700">🧠 Interprétation</h4>
      <p className="text-sm text-gray-700 whitespace-pre-line">{current.interpretation}</p>
    </div>
    <div>
      <h4 className="font-semibold text-purple-700">✅ Conclusion</h4>
      <p className="text-sm text-gray-700 whitespace-pre-line">{current.conclusion}</p>
    </div>
    <div>
      <h4 className="font-semibold text-red-700">🧪 Équation</h4>
      <pre className="text-sm text-gray-800 bg-gray-100 rounded p-2 whitespace-pre-line">{current.equation}</pre>
    </div>
  </div>
)}

{/* Vidéo collée juste en dessous */}
<div>
  <div className="aspect-video w-full border rounded shadow overflow-hidden">
    <iframe
      src="/metaux/index.html"
      title="Simulation Unity"
      className="w-full h-[600px]"
      allowFullScreen
    />
  </div>
</div>

      {/* Vidéo légèrement plus bas */}
      {/* <div className="mt-8">
        <div className="aspect-video w-full border rounded shadow overflow-hidden">
          <iframe
            src="/metaux/index.html"
            title="Simulation Unity"
            className="w-full h-[600px]"
            allowFullScreen
          />
        </div>
      </div> */}
    </div>
  );
}

