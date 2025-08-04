

"use client"
import { useEffect, useState } from "react"
import AjouterFavorisButton from "../composants/boutonfavoris"
import useTrackVisitor from "../pages/visiteur"
import { ArrowLeft, BookOpen, FlaskRoundIcon as Flask, Droplets, Flame, TestTube } from "lucide-react"

const UnityViewer = () => {
    useTrackVisitor("/chapitreAqueuse/simulsolution")
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem("token")
        setIsLoggedIn(!!token)
    }, [])

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-6">
            {/* Flèche retour */}
            <div className="fixed top-6 left-4 z-50">
                <button
                    onClick={() => window.history.back()}
                    className="group p-3 bg-white/90 backdrop-blur-sm text-gray-700 rounded-2xl shadow-lg hover:shadow-xl hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-110 border border-white/50"
                    aria-label="Retour"
                >
                    <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform duration-300" />
                </button>
            </div>

            <div className="max-w-7xl mx-auto">
                {/* En-tête */}
                <div className="flex justify-between items-center mb-8">
                    {/* <div className="flex items-center space-x-4">
                        <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                            <Droplets className="text-white" size={32} />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

                        </h1>
                    </div> */}
                    <div className="flex items-center space-x-4">
                        {isLoggedIn && <AjouterFavorisButton titre="Solution aqueuse" />}
                    </div>
                </div>

                {/* Contenu principal */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Simulation à gauche */}
                    <div className="flex-[2] group">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02]">
                            <div className="p-8">
                                <div className="relative">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                                    <div className="relative w-full h-[600px] border-2 border-gray-200/50 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 to-gray-800">
                                        <iframe
                                            src="/storage/simulations/simulation_aqueuse/Aqueuse/index.html"
                                            title="Simulation Unity"
                                            className="w-full h-full"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cadres à droite */}
                    <div className="flex-[1] flex flex-col gap-6">
                        {/* Consignes */}
                        <div className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02]">
                            <div className="relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                                <div className="relative p-6 max-h-[340px] overflow-y-auto">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="p-2 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl shadow-lg">
                                            <BookOpen className="text-white" size={24} />
                                        </div>
                                        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                                            Consignes
                                        </h2>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-4 border border-green-200/50">
                                            <div className="flex items-center space-x-2 mb-3">
                                                <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                    1
                                                </div>
                                                <h3 className="text-lg font-semibold text-gray-800">Dissolution dans l'eau</h3>
                                            </div>
                                            <ul className="space-y-2 text-gray-700 text-sm">
                                                <li className="flex items-start space-x-2">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span>Choisissez la substance à dissoudre (alcool, sel ou sulfate de cuivre).</span>
                                                </li>
                                                <li className="flex items-start space-x-2">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span>
                                                        Soulevez l'erlenmeyer contenant la substance choisie et versez-la dans le tube contenant
                                                        l'eau.
                                                    </span>
                                                </li>
                                                <li className="flex items-start space-x-2">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span>Utilisez l'agitateur pour remuer et observez la réaction.</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-200/50">
                                            <div className="flex items-center space-x-2 mb-3">
                                                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                    2
                                                </div>
                                                <h3 className="text-lg font-semibold text-gray-800">Dissolution du sel dans l'eau salée</h3>
                                            </div>
                                            <ul className="space-y-2 text-gray-700 text-sm">
                                                <li className="flex items-start space-x-2">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span>Choisissez le sel à utiliser.</span>
                                                </li>
                                                <li className="flex items-start space-x-2">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span>Ajoutez-le dans l'erlenmeyer contenant de l'eau salée.</span>
                                                </li>
                                                <li className="flex items-start space-x-2">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span>Allumez le feu pour chauffer, puis observez la réaction.</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Guide du matériel */}
                        <div className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02]">
                            <div className="relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                                <div className="relative p-6">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
                                            <Flask className="text-white" size={24} />
                                        </div>
                                        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                            Guide du matériel
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3">
                                        {[
                                            { name: "Erlenmeyer", icon: Flask, color: "from-blue-500 to-cyan-500" },
                                            { name: "Tube à essai", icon: TestTube, color: "from-green-500 to-emerald-500" },
                                            { name: "Agitateur", icon: TestTube, color: "from-yellow-500 to-orange-500" },
                                            { name: "Source de chaleur (gaz à chauffer)", icon: Flame, color: "from-red-500 to-orange-500" },
                                            { name: "Sel", icon: Droplets, color: "from-gray-500 to-slate-500" },
                                            { name: "Alcool", icon: Droplets, color: "from-purple-500 to-violet-500" },
                                            { name: "Sulfate de cuivre", icon: Droplets, color: "from-blue-500 to-indigo-500" },
                                            { name: "Eau", icon: Droplets, color: "from-cyan-500 to-blue-500" },
                                        ].map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center space-x-3 p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200/50 hover:shadow-md transition-all duration-300 hover:scale-[1.02]"
                                            >
                                                <div className={`p-2 bg-gradient-to-r ${item.color} rounded-lg shadow-sm`}>
                                                    <item.icon className="text-white" size={16} />
                                                </div>
                                                <span className="text-gray-700 font-medium text-sm">{item.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UnityViewer
