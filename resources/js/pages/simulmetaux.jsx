
"use client"

import { useState } from "react"
import { Eye, Brain, CheckCircle, FlaskConical, Zap } from "lucide-react"
import AjouterFavorisButton from "../composants/boutonfavoris";
import { ArrowLeft } from "lucide-react"
import useTrackVisitor from "../pages/visiteur";


export default function SimulationMetauxPage() {
  useTrackVisitor("/simulmetaux") // 👈 TRACKING
  const [isConnected] = useState(() => !!localStorage.getItem("token"))

  const [openPanel, setOpenPanel] = useState(null)

  const togglePanel = (id) => {
    setOpenPanel(openPanel === id ? null : id)
  }

  const simulations = [
    {
      id: "fer-aluminium",
      titre: "🧪 Fer & Aluminium",
      icon: "🔬",
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-400",
      observation: `Dans les bechers contenant de l'eau, on observe une montée du niveau d'eau, accompagnée respectivement de la formation de rouille sur la barre de fer et de l'apparition d'une fine couche protectrice sur le morceau d'aluminium.

Dans les bechers contenant de l'huile, cette dernière empêche le contact avec l'air : le niveau de l'huile reste inchangé, et le fer ainsi que l'aluminium ne présentent aucune altération visible.`,
      interpretation: `La montée de l'eau dans les tubes montre que du dioxygène a été consommé, signe d'une oxydation. Le fer rouille en formant un composé friable qui continue de se dégrader. L'aluminium, lui, forme une fine couche protectrice qui bloque l'oxydation : c'est la passivation. En présence d'huile, aucune oxydation ne se produit car l'air et l'eau sont absents, donc le fer et l'aluminium restent inchangés.`,
      conclusion: `Le fer s'altère et se recouvre à l'air humide d'une couche rougeâtre et poreuse appelée rouille constituée d'oxyde ferrique (Fe2O3) hydraté. Sans protection, cette corrosion peut se poursuivre en profondeur et transformer tout le métal.

L'aluminium se recouvre à l'air humide d'une couche mince imperméable appelée alumine (Aℓ2O3) qui adhère sur le reste du métal et qui le protège.

Les autres métaux usuels réagissent avec l'air humide en donnant des hydrocarbonates métalliques.`,
      equation: `4Fe + 3O2 → 2Fe2O3
4Aℓ + 3O2 → 2Aℓ2O3`,
    },
    {
      id: "zinc",
      titre: "🔥 Zinc chauffé à la flamme",
      icon: "🔥",
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-400",
      observation: `Lorsqu'on chauffe le zinc sur le feu, on observe un dégagement important de fumée blanche qui s'élève rapidement. Une poudre blanche se forme autour du métal.`,
      interpretation: `La fumée blanche observée lors du chauffage du zinc correspond à un dégagement de poudre d'oxyde de zinc (ZnO), formée par la réaction chimique entre le zinc et le dioxygène de l'air.`,
      conclusion: `À chaud, les métaux peuvent réagir avec l'oxygène de l'air pour former des oxydes visibles. C'est ce qu'on appelle l'oxydation à chaud. Dans le cas du zinc chauffé on a une fumée blanche d'oxyde de zinc (ZnO), signe de cette transformation chimique.`,
      equation: `2Zn + O2 → 2ZnO`,
    },
    {
      id: "plomb",
      titre: "♨️ Plomb chauffé",
      icon: "♨️",
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-400",
      observation: `En chauffant le plomb, on remarque que vers 327 °C, il fond et une pellicule jaune apparaît à sa surface. En poursuivant le chauffage vers 450 °C, cette pellicule devient rouge-brun.`,
      interpretation: `La pellicule jaune qui apparaît vers 327 °C correspond à la formation du massicot, un oxyde de plomb(II) de formule PbO. Lorsqu'elle devient rouge-brun autour de 450 °C, cela indique la formation du minium, un oxyde mixte de plomb(II,IV) de formule Pb3O4.`,
      conclusion: `À chaud, les métaux peuvent réagir avec l'oxygène de l'air pour former des oxydes visibles. Le plomb chauffé forme d'abord une pellicule jaune d'oxyde de plomb(II) (PbO), puis, à température plus élevée, une couche rouge-brun de minium (Pb3O4), illustrant l'évolution de l'oxydation avec la chaleur.`,
      equation: `2Pb + O2 → 2PbO (massicot)
6PbO + O2 → 2Pb3O4 (minium)`,
    },
    {
      id: "cuivre",
      titre: "🧪 Acide nitrique sur le cuivre",
      icon: "⚗️",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-400",
      observation: `Lorsqu'on verse l'acide nitrique dans le bécher contenant du cuivre, un gaz de couleur roux se dégage. Le liquide devient progressivement bleu, et l'on observe également l'apparition d'une substance blanche.`,
      interpretation: `Le cuivre métallique se dissout dans l'acide nitrique, formant du nitrate de cuivre (Cu(NO3)2), qui colore le liquide en bleu, de l'oxyde nitrique (NO), un gaz incolore qui réagit ensuite avec l'oxygène de l'air pour former du dioxyde d'azote (NO2), un gaz brun-rouge visible, et de l'eau (H2O).`,
      conclusion: `Le cuivre (Cu) solide a réagi avec l'acide nitrique (HNO3) : ils ont disparu au cours de la réaction. À leur place, on observe la formation d'un liquide bleu (nitrate de cuivre Cu(NO₃)₂), d'un gaz brun (dioxyde d'azote NO2) et de l'eau (H2O).`,
      equation: `3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O`,
    },
  ]

  const current = simulations.find((s) => s.id === openPanel)

  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      {/* Flèche retour en haut à gauche */}
      <div className="fixed top-6 left-4 z-50">
        <button
          onClick={() => window.history.back()}
          className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-purple-600 hover:bg-purple-100 transition-all duration-300 transform hover:scale-110 border border-gray-200"
          aria-label="Retour"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4 shadow-xl">
            <span className="text-2xl text-white">⚗️</span>
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-2">
            Simulation des Métaux
          </h1>
          <p className="text-gray-600 text-lg">Explorez les réactions d'oxydation des métaux</p>
          <div className="h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Boutons de sélection */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          {simulations.map((simu) => (
            <button
              key={simu.id}
              onClick={() => togglePanel(simu.id)}
              className={`group relative px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${openPanel === simu.id
                ? `bg-gradient-to-r ${simu.color} text-white shadow-2xl scale-105`
                : `bg-white text-gray-700 border-2 ${simu.borderColor} hover:${simu.bgColor} hover:border-opacity-60`
                }`}
            >
              <span className="flex items-center space-x-2">
                <span className="text-lg">{simu.icon}</span>
                <span>{simu.titre}</span>
              </span>
              {openPanel === simu.id && <div className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse"></div>}
            </button>
          ))}
        </div>

        {/* Panneau d'informations */}
        {current && (
          <div
            className={`bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 ${current.borderColor} p-8 mb-8 transition-all duration-500 animate-in slide-in-from-top-4`}
          >
            <div className="flex items-center space-x-4 mb-6">
              <div
                className={`w-12 h-12 bg-gradient-to-r ${current.color} rounded-full flex items-center justify-center shadow-lg`}
              >
                <span className="text-2xl text-white">{current.icon}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{current.titre}</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Observation */}
              <div className="bg-amber-50 rounded-2xl p-6 border-l-4 border-amber-400">
                <div className="flex items-center space-x-3 mb-4">
                  <Eye className="w-6 h-6 text-amber-600" />
                  <h4 className="font-bold text-amber-700 text-lg">🔍 Observation</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{current.observation}</p>
              </div>

              {/* Interprétation */}
              <div className="bg-emerald-50 rounded-2xl p-6 border-l-4 border-emerald-400">
                <div className="flex items-center space-x-3 mb-4">
                  <Brain className="w-6 h-6 text-emerald-600" />
                  <h4 className="font-bold text-emerald-700 text-lg">🧠 Interprétation</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{current.interpretation}</p>
              </div>

              {/* Conclusion */}
              <div className="bg-blue-50 rounded-2xl p-6 border-l-4 border-blue-400">
                <div className="flex items-center space-x-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                  <h4 className="font-bold text-blue-700 text-lg">✅ Conclusion</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{current.conclusion}</p>
              </div>

              {/* Équation */}
              <div className="bg-purple-50 rounded-2xl p-6 border-l-4 border-purple-400">
                <div className="flex items-center space-x-3 mb-4">
                  <FlaskConical className="w-6 h-6 text-purple-600" />
                  <h4 className="font-bold text-purple-700 text-lg">🧪 Équation</h4>
                </div>
                <pre className="text-gray-800 bg-white rounded-lg p-4 border border-gray-200 font-mono text-sm whitespace-pre-line shadow-inner">
                  {current.equation}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Simulation Unity - Taille préservée */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">

            {isConnected && <AjouterFavorisButton />}

          </div>
          <div className="p-6">
            <div className="w-full border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg bg-gray-900">
              <iframe src="/storage/simulations/simulation_metaux_usuels/MEtAUXFIN/index.html"
                title="Simulation Unity" className="w-full h-[600px]" allowFullScreen />
            </div>
          </div>
        </div>

        {/* Footer informatif */}
        <div className="mt-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">💡 Astuce Pédagogique</h3>
            <p className="text-gray-600">
              Sélectionnez une expérience ci-dessus pour voir les détails scientifiques, puis utilisez la simulation
              pour observer les phénomènes en action !
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
