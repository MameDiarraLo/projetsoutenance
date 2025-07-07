import React, { useState } from "react"
import {
  FlaskConical,
  Droplets,
  Atom,
  Zap,
  Brain,
  PenTool,
  ChevronRight,
  Play,
  BookOpen,
} from "lucide-react"

const modules = [
  {
    id: "acide-base",
    title: "Acides et Bases",
    description: "Simulations de réactions acide-base et calculs de pH",
    icon: FlaskConical,
    color: "bg-red-500",
    items: [
      { name: "Titrage acide-base", type: "simulation" },
      { name: "Calcul de pH", type: "simulation" },
      { name: "Indicateurs colorés", type: "simulation" },
      { name: "Quiz pH et pOH", type: "quiz" },
    ],
  },
  {
    id: "solutions",
    title: "Solutions Aqueuses",
    description: "Étude des propriétés et comportements en solution",
    icon: Droplets,
    color: "bg-blue-500",
    items: [
      { name: "Concentration molaire", type: "simulation" },
      { name: "Dilutions", type: "simulation" },
      { name: "Solubilité", type: "simulation" },
      { name: "Exercices de concentration", type: "exercice" },
    ],
  },
  {
    id: "hydrocarbures",
    title: "Hydrocarbures",
    description: "Structures et propriétés des composés organiques",
    icon: Atom,
    color: "bg-green-500",
    items: [
      { name: "Alcanes et alcènes", type: "simulation" },
      { name: "Nomenclature", type: "exercice" },
      { name: "Isomères", type: "simulation" },
      { name: "Quiz structures", type: "quiz" },
    ],
  },
  {
    id: "metaux",
    title: "Métaux Usuels",
    description: "Propriétés et réactions des métaux courants",
    icon: Zap,
    color: "bg-yellow-500",
    items: [
      { name: "Réactivité des métaux", type: "simulation" },
      { name: "Électrolyse", type: "simulation" },
      { name: "Corrosion", type: "simulation" },
      { name: "Quiz métaux", type: "quiz" },
    ],
  },
]

function getTypeIcon(type) {
  switch (type) {
    case "simulation":
      return <Play className="h-4 w-4" />
    case "quiz":
      return <Brain className="h-4 w-4" />
    case "exercice":
      return <PenTool className="h-4 w-4" />
    default:
      return <BookOpen className="h-4 w-4" />
  }
}

function getTypeColor(type) {
  switch (type) {
    case "simulation":
      return "bg-blue-100 text-blue-800"
    case "quiz":
      return "bg-purple-100 text-purple-800"
    case "exercice":
      return "bg-orange-100 text-orange-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function SimpleExplorer() {
  const [selectedModule, setSelectedModule] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Explorer LabVirtuel</h1>
          <p className="text-gray-600">Choisissez un module pour commencer</p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module) => {
            const Icon = module.icon
            const isSelected = selectedModule === module.id

            return (
              <div
                key={module.id}
                onClick={() => setSelectedModule(isSelected ? null : module.id)}
                className={`cursor-pointer rounded-lg border transition-shadow duration-200 ${
                  isSelected
                    ? "ring-2 ring-blue-500 shadow-lg"
                    : "border-gray-200 hover:shadow-md"
                }`}
              >
                <div className="flex items-center gap-3 p-4">
                  <div className={`p-3 rounded-lg ${module.color} text-white`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold">{module.title}</h2>
                    <p className="mt-1 text-gray-600">{module.description}</p>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 text-gray-400 transform transition-transform duration-200 ${
                      isSelected ? "rotate-90" : ""
                    }`}
                  />
                </div>

                {isSelected && (
                  <div className="border-t pt-4 px-4 pb-4 space-y-3 bg-gray-50 rounded-b-lg">
                    {module.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-gray-500">{getTypeIcon(item.type)}</div>
                          <span className="font-medium text-gray-900">{item.name}</span>
                        </div>
                        <div>
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${
                              getTypeColor(item.type)
                            }`}
                          >
                            {item.type}
                          </span>
                          <button className="ml-3 text-blue-600 hover:underline text-sm">Ouvrir</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Quick Access */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Accès rapide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center gap-3 justify-start p-4 border rounded-lg hover:shadow focus:outline-none focus:ring focus:ring-blue-300">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Play className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-left">
                <div className="font-medium">Dernière simulation</div>
                <div className="text-sm text-gray-500">Titrage acide-base</div>
              </div>
            </button>

            <button className="flex items-center gap-3 justify-start p-4 border rounded-lg hover:shadow focus:outline-none focus:ring focus:ring-purple-300">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Brain className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-left">
                <div className="font-medium">Quiz en cours</div>
                <div className="text-sm text-gray-500">pH et pOH</div>
              </div>
            </button>

            <button className="flex items-center gap-3 justify-start p-4 border rounded-lg hover:shadow focus:outline-none focus:ring focus:ring-orange-300">
              <div className="p-2 bg-orange-100 rounded-lg">
                <PenTool className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-left">
                <div className="font-medium">Exercices</div>
                <div className="text-sm text-gray-500">À terminer</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
