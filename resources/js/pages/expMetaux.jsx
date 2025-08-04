
// "use client"
// import { useNavigate } from "react-router-dom"
// import "../../css/app.css"
// import { ArrowLeft } from "phosphor-react"

// export default function Experiences() {
//   const navigate = useNavigate()

//   const handleClick = () => {
//     navigate("/simulmetaux")
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
     
//      <div className="flex flex-1">
//         <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
//           {/* Titre avec style amélioré */}
//           <div className="text-center mb-8">
//             <h1 className="text-5xl font-bold text-gray-800 mb-4">
//               <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//              Métaux usuels
//               </span>
//             </h1>
//             {/* <h2 className="text-3xl font-semibold text-gray-700 mb-6">des Métaux</h2> */}
//             <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"></div>
//           </div>

       

//           {/* Vignette améliorée */}
//           <div
//   onClick={handleClick}
//   role="button"
//   tabIndex={0}
//   onKeyDown={(e) => e.key === "Enter" && handleClick()}
//   className="w-full max-w-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
// >
//   <div className="relative rounded-xl overflow-hidden shadow-xl border border-white bg-white">
//     <img
//       src="/images/mt.jpg"
//       alt="Vignette simulation"
//       className="w-full h-56 object-cover" // <-- hauteur réduite ici
//     />

//     {/* Overlay avec gradient */}
//     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center">
//       <div className="text-center">
//         {/* Bouton play plus petit */}
//         <div className="mb-2">
//           <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center mx-auto shadow-lg">
//             <div className="w-0 h-0 border-l-6 border-l-blue-600 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
//           </div>
//         </div>

//         {/* Bouton réduit */}
//         <button className="bg-white/90 text-blue-600 px-6 py-2 rounded-full font-semibold text-base shadow hover:shadow-lg transition-all duration-300">
//           Lancer la Simulation
//         </button>
//       </div>
//     </div>

//     {/* Coins décoratifs (inchangés) */}
//     <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-white/70"></div>
//     <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-white/70"></div>
//     <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-white/70"></div>
//     <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-white/70"></div>
//   </div>
// </div>

//         </main>
//       </div>
//     </div>
    
//   )
// }

"use client"
import { useNavigate } from "react-router-dom"
import "../../css/app.css"
import { ArrowLeft } from "phosphor-react"

export default function Experiences() {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate("/simulmetaux")
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">

     {/* Flèche retour en haut à gauche */}
<div className="fixed top-23 left-4 z-50">
  <button
    onClick={() => window.history.back()}
    className="p-3 bg-white text-gray-700 rounded-full shadow-lg hover:shadow-xl hover:text-yellow-600 hover:bg-yellow-50 transition-all duration-300 transform hover:scale-110 border border-gray-200"
    aria-label="Retour"
  >
    <ArrowLeft size={24} />
  </button>
</div>


      <div className="flex flex-1">
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">

          {/* Titre avec style amélioré */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Métaux usuels
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"></div>
          </div>

          {/* Vignette améliorée */}
          <div
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleClick()}
            className="w-full max-w-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-white bg-white">
              <img
                src="/images/mt.jpg"
                alt="Vignette simulation"
                className="w-full h-56 object-cover"
              />

              {/* Overlay avec gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center">
                <div className="text-center">
                  <div className="mb-2">
                    <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <div className="w-0 h-0 border-l-6 border-l-blue-600 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  <button className="bg-white/90 text-blue-600 px-6 py-2 rounded-full font-semibold text-base shadow hover:shadow-lg transition-all duration-300">
                    Lancer la Simulation
                  </button>
                </div>
              </div>

              {/* Coins décoratifs */}
              <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-white/70"></div>
              <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-white/70"></div>
              <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-white/70"></div>
              <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-white/70"></div>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
