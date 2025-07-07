// import { useState, useEffect } from "react";
// import { ChevronRight, Star } from "lucide-react";
// import axios from "axios";
// import { Link } from "react-router-dom";
// // import CoursPage from "./CoursPage";
// // import ExercicePage from "./ExercicePage";
// // import EntrainementPage from "./EntrainementPage";
// import AjouterNote from "../pages/ajoutnotes";
// import ListeNotes from "../pages/mesnotes";


// export default function PageAccueilEleve() {
//   const [userInitials, setUserInitials] = useState("");
//   const [activeMenu, setActiveMenu] = useState("cours");
//   const [showNotesSubmenu, setShowNotesSubmenu] = useState(false);
//   const [favorisOuvert, setFavorisOuvert] = useState(false);
//   const [favoris, setFavoris] = useState([]);

//   useEffect(() => {
//     const userStr = localStorage.getItem("user");
//     if (userStr) {
//       const user = JSON.parse(userStr);
//       const prenomInitial = user.prenom ? user.prenom[0].toUpperCase() : "";
//       const nomInitial = user.nom ? user.nom[0].toUpperCase() : "";
//       setUserInitials(prenomInitial + nomInitial);
//     }

//     const fetchFavoris = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;
//         const response = await axios.get("http://127.0.0.1:8000/api/mes-favoris", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setFavoris(response.data);
//       } catch (error) {
//         console.error("Erreur chargement favoris:", error);
//       }
//     };

//     fetchFavoris();
//   }, []);

//   const menuItems = [
//     { id: "cours", label: "Cours", icon: "📚" },
//     { id: "exercice", label: "Exercice", icon: "📝" },
//     { id: "entrainement", label: "Je m'entraîne", icon: "🎯" },
//     {
//       id: "notes",
//       label: "Notes",
//       icon: "📋",
//       hasSubmenu: true,
//       submenu: [
//         { id: "ajouter-note", label: "Ajouter note" },
//         { id: "mes-notes", label: "Mes notes" },
//       ],
//     },
//   ];

//   const handleMenuClick = (menuId) => {
//     if (menuId === "notes") {
//       setShowNotesSubmenu(!showNotesSubmenu);
//     } else {
//       setActiveMenu(menuId);
//       setShowNotesSubmenu(false);
//     }
//   };

//   // const renderContent = () => {
//   //   switch (activeMenu) {
//   //     case "cours":
//   //       // return <CoursPage />;
//   //       return (
//   //         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//   //           <div className="text-center">
//   //             <div className="text-6xl mb-6">📚</div>
//   //             <h2 className="text-3xl font-bold mb-4">Page Cours (placeholder)</h2>
//   //             <p className="text-xl text-gray-600">Contenu des cours ici.</p>
//   //           </div>
//   //         </div>
//   //       );
//   //     case "exercice":
//   //       // return <ExercicePage />;
//   //       return (
//   //         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//   //           <div className="text-center">
//   //             <div className="text-6xl mb-6">📝</div>
//   //             <h2 className="text-3xl font-bold mb-4">Page Exercice (placeholder)</h2>
//   //             <p className="text-xl text-gray-600">Contenu des exercices ici.</p>
//   //           </div>
//   //         </div>
//   //       );
//   //     case "entrainement":
//   //       // return <EntrainementPage />;
//   //       return (
//   //         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//   //           <div className="text-center">
//   //             <div className="text-6xl mb-6">🎯</div>
//   //             <h2 className="text-3xl font-bold mb-4">Page Entraînement (placeholder)</h2>
//   //             <p className="text-xl text-gray-600">Contenu des entraînements ici.</p>
//   //           </div>
//   //         </div>
//   //       );
//   //     default:
//   //       return (
//   //         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//   //           <div className="text-center">
//   //             <div className="text-8xl mb-6">🧪</div>
//   //             <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
//   //               Laboratoire Virtuel de Chimie
//   //             </h2>
//   //             <p className="text-xl text-gray-600">Bienvenue dans votre espace élève</p>
//   //           </div>
//   //         </div>
//   //       );
//   //   }
//   // };
// const renderContent = () => {
//   switch (activeMenu) {
//     case "cours":
//       return (
//         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//           <div className="text-center">
//             <div className="text-6xl mb-6">📚</div>
//             <h2 className="text-3xl font-bold mb-4">Page Cours (placeholder)</h2>
//             <p className="text-xl text-gray-600">Contenu des cours ici.</p>
//           </div>
//         </div>
//       );
//     case "exercice":
//       return (
//         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//           <div className="text-center">
//             <div className="text-6xl mb-6">📝</div>
//             <h2 className="text-3xl font-bold mb-4">Page Exercice (placeholder)</h2>
//             <p className="text-xl text-gray-600">Contenu des exercices ici.</p>
//           </div>
//         </div>
//       );
//     case "entrainement":
//       return (
//         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//           <div className="text-center">
//             <div className="text-6xl mb-6">🎯</div>
//             <h2 className="text-3xl font-bold mb-4">Page Entraînement (placeholder)</h2>
//             <p className="text-xl text-gray-600">Contenu des entraînements ici.</p>
//           </div>
//         </div>
//       );
//     case "ajouter-note":
//       return <AjouterNote />;
//     case "mes-notes":
//       return <ListeNotes />;
//     default:
//       return (
//         <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
//           <div className="text-center">
//             <div className="text-8xl mb-6">🧪</div>
//             <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
//               Laboratoire Virtuel de Chimie
//             </h2>
//             <p className="text-xl text-gray-600">Bienvenue dans votre espace élève</p>
//           </div>
//         </div>
//       );
//   }
// };

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
//       {/* Sidebar */}
//       <div className="w-72 bg-gradient-to-b from-white to-gray-50 shadow-2xl flex flex-col justify-between border-r border-gray-200">
//         <div>
//           {/* Header */}
//           <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-teal-600">
//             <h2 className="text-xl font-bold text-white mb-1">🧪 ChimLab</h2>
//             <p className="text-blue-100 text-sm">Laboratoire Virtuel</p>
//           </div>

//           {/* Menu */}
//           <nav className="mt-4 px-3">
//             {menuItems.map((item) => (
//               <div key={item.id} className="mb-2">
//                 <button
//                   onClick={() => handleMenuClick(item.id)}
//                   className={`w-full px-4 py-4 flex items-center text-left rounded-xl transition-all duration-200 font-medium ${
//                     activeMenu === item.id
//                       ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg transform scale-[1.02]"
//                       : "text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-teal-50 hover:text-blue-700 hover:shadow-md"
//                   }`}
//                 >
//                   <span className="mr-3 text-xl">{item.icon}</span>
//                   <span className="text-base">{item.label}</span>
//                   {item.hasSubmenu && (
//                     <ChevronRight
//                       className={`ml-auto h-5 w-5 transition-transform duration-200 ${
//                         showNotesSubmenu ? "rotate-90" : ""
//                       }`}
//                     />
//                   )}
//                 </button>

//                 {item.hasSubmenu && showNotesSubmenu && (
//                   <div className="mt-2 ml-4 space-y-1">
//                     {item.submenu.map((sub) => (
//                       <button
//                         key={sub.id}
//                         onClick={() => setActiveMenu(sub.id)}
//                         className={`w-full px-4 py-3 text-left rounded-lg transition-all duration-200 text-sm ${
//                           activeMenu === sub.id
//                             ? "bg-gradient-to-r from-teal-400 to-blue-400 text-white shadow-md"
//                             : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
//                         }`}
//                       >
//                         <span className="ml-2">• {sub.label}</span>
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </nav>
//         </div>

//         {/* User info */}
//         <div className="p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
//           <div className="flex items-center space-x-4">
//             <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
//               {userInitials || "E"}
//             </div>
//             <div>
//               <p className="text-base font-bold text-gray-800">Élève</p>
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
//                 <p className="text-sm text-gray-600">Connecté</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main content */}
//       <div className="flex-1 overflow-auto p-4 space-y-6">
//         {/* Conteneurs Favoris + Simulation côte à côte */}
//         <div className="flex gap-6 ml-2">
//           {/* Mes Favoris */}
//           <div
//             onClick={() => setFavorisOuvert(!favorisOuvert)}
//             className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 w-[45%] max-h-[350px] overflow-hidden ${
//               favorisOuvert
//                 ? "border-teal-400 shadow-2xl shadow-teal-100 bg-gradient-to-br from-white to-teal-50"
//                 : "border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-50 bg-white"
//             }`}
//           >
//             <div className="flex items-center gap-4 p-4">
//               <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 text-white shadow-lg">
//                 <Star className="h-6 w-6" />
//               </div>
//               <div className="flex-1">
//                 <h2 className="text-xl font-bold text-gray-800 mb-1">🧡 Mes Favoris</h2>
//                 <p className="text-gray-600 text-sm">
//                   Accédez rapidement à vos contenus enregistrés
//                 </p>
//               </div>
//               <div
//                 className={`p-2 rounded-full transition-all duration-300 ${
//                   favorisOuvert ? "bg-teal-100" : "bg-gray-100"
//                 }`}
//               >
//                 <ChevronRight
//                   className={`h-5 w-5 transition-all duration-300 ${
//                     favorisOuvert ? "rotate-90 text-teal-600" : "text-gray-400"
//                   }`}
//                 />
//               </div>
//             </div>

//             {favorisOuvert && (
//               <div className="border-t-2 border-teal-100 pt-4 px-4 pb-4 space-y-3 bg-gradient-to-br from-teal-50 to-blue-50 rounded-b-2xl">
//                 {favoris.length === 0 ? (
//                   <div className="text-center py-6">
//                     <div className="text-5xl mb-3">🔬</div>
//                     <p className="text-gray-500 text-base">
//                       Aucun favori enregistré pour le moment.
//                     </p>
//                     <p className="text-gray-400 text-sm mt-1">
//                       Commencez à explorer vos cours de chimie !
//                     </p>
//                   </div>
//                 ) : (
//                   favoris.map((favori, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center justify-between p-3 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer border border-gray-100"
//                     >
//                       <div className="text-gray-800 font-semibold break-all">
//                         <Link
//                           to={favori.chemin}
//                           className="hover:text-blue-600 transition-colors duration-200"
//                         >
//                           {favori.chemin}
//                         </Link>
//                       </div>
//                       <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold shadow-md">
//                         ⭐ Favori
//                       </span>
//                     </div>
//                   ))
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Simulation */}
//           <div className="w-[45%] rounded-2xl border-2 border-teal-400 bg-gradient-to-br from-white to-teal-50 shadow-md p-6 flex flex-col justify-between cursor-pointer hover:shadow-lg transition duration-300">
//             <div>
//               <h2 className="text-2xl font-bold text-teal-700 mb-2">🧪 Simulation</h2>
//               <p className="text-teal-900 mb-6">
//                 Accède à ta page de simulation pour t'entraîner en conditions réelles.
//               </p>
//             </div>
//             <Link
//               to="/simulations"
//               className="inline-block px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
//             >
//               Aller à la simulation
//             </Link>
//           </div>
//         </div>

//         {/* Contenu principal selon menu */}
//         {renderContent()}
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { ChevronRight, Star } from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";
import AjouterNote from "../pages/ajoutnotes";
import ListeNotes from "../pages/mesnotes";

export default function PageAccueilEleve() {
  const [userInitials, setUserInitials] = useState("");
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [showNotesSubmenu, setShowNotesSubmenu] = useState(false);
  const [favorisOuvert, setFavorisOuvert] = useState(false);
  const [favoris, setFavoris] = useState([]);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      const prenomInitial = user.prenom ? user.prenom[0].toUpperCase() : "";
      const nomInitial = user.nom ? user.nom[0].toUpperCase() : "";
      setUserInitials(prenomInitial + nomInitial);
    }

    const fetchFavoris = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const response = await axios.get("http://127.0.0.1:8000/api/mes-favoris", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavoris(response.data);
      } catch (error) {
        console.error("Erreur chargement favoris:", error);
      }
    };

    fetchFavoris();
  }, []);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "cours", label: "Cours", icon: "📚" },
    { id: "exercice", label: "Exercice", icon: "📝" },
    { id: "entrainement", label: "Je m'entraîne", icon: "🎯" },
    {
      id: "notes",
      label: "Notes",
      icon: "📋",
      hasSubmenu: true,
      submenu: [
        { id: "ajouter-note", label: "Ajouter note" },
        { id: "mes-notes", label: "Mes notes" },
      ],
    },
  ];

  const handleMenuClick = (menuId) => {
    if (menuId === "notes") {
      setShowNotesSubmenu(!showNotesSubmenu);
    } else {
      setActiveMenu(menuId);
      setShowNotesSubmenu(false);
    }
  };

  const renderContent = () => {
    switch (activeMenu) {
      case "cours":
        return (
          <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
            <div className="text-center">
              <div className="text-6xl mb-6">📚</div>
              <h2 className="text-3xl font-bold mb-4">Page Cours (placeholder)</h2>
              <p className="text-xl text-gray-600">Contenu des cours ici.</p>
            </div>
          </div>
        );
      case "exercice":
        return (
          <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
            <div className="text-center">
              <div className="text-6xl mb-6">📝</div>
              <h2 className="text-3xl font-bold mb-4">Page Exercice (placeholder)</h2>
              <p className="text-xl text-gray-600">Contenu des exercices ici.</p>
            </div>
          </div>
        );
      case "entrainement":
        return (
          <div className="p-8 text-gray-700 flex items-center justify-center min-h-full">
            <div className="text-center">
              <div className="text-6xl mb-6">🎯</div>
              <h2 className="text-3xl font-bold mb-4">Page Entraînement (placeholder)</h2>
              <p className="text-xl text-gray-600">Contenu des entraînements ici.</p>
            </div>
          </div>
        );
      case "ajouter-note":
        return <AjouterNote />;
      case "mes-notes":
        return <ListeNotes />;
      default:
        return null;
    }
  };

  const showDashboardContent = activeMenu === "dashboard";

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="w-72 bg-gradient-to-b from-white to-gray-50 shadow-2xl flex flex-col justify-between border-r border-gray-200">
        <div>
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-teal-600">
            <h2 className="text-xl font-bold text-white mb-1">🧪 ChimiLab</h2>
            <p className="text-blue-100 text-sm">Laboratoire Virtuel</p>
          </div>

          <nav className="mt-4 px-3">
            {menuItems.map((item) => (
              <div key={item.id} className="mb-2">
                <button
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full px-4 py-4 flex items-center text-left rounded-xl transition-all duration-200 font-medium ${
                    activeMenu === item.id
                      ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg transform scale-[1.02]"
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-teal-50 hover:text-blue-700 hover:shadow-md"
                  }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span className="text-base">{item.label}</span>
                  {item.hasSubmenu && (
                    <ChevronRight
                      className={`ml-auto h-5 w-5 transition-transform duration-200 ${
                        showNotesSubmenu ? "rotate-90" : ""
                      }`}
                    />
                  )}
                </button>

                {item.hasSubmenu && showNotesSubmenu && (
                  <div className="mt-2 ml-4 space-y-1">
                    {item.submenu.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => setActiveMenu(sub.id)}
                        className={`w-full px-4 py-3 text-left rounded-lg transition-all duration-200 text-sm ${
                          activeMenu === sub.id
                            ? "bg-gradient-to-r from-teal-400 to-blue-400 text-white shadow-md"
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                        }`}
                      >
                        <span className="ml-2">• {sub.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {userInitials || "E"}
            </div>
            <div>
              <p className="text-base font-bold text-gray-800">Élève</p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-sm text-gray-600">Connecté</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-6">
        {(activeMenu === "dashboard" || activeMenu === "") && (
          <div className="flex gap-6 ml-2">
            <div
              onClick={() => setFavorisOuvert(!favorisOuvert)}
              className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 w-[45%] max-h-[350px] overflow-hidden ${
                favorisOuvert
                  ? "border-teal-400 shadow-2xl shadow-teal-100 bg-gradient-to-br from-white to-teal-50"
                  : "border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-50 bg-white"
              }`}
            >
              <div className="flex items-center gap-4 p-4">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 text-white shadow-lg">
                  <Star className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800 mb-1">🧡 Mes Favoris</h2>
                  <p className="text-gray-600 text-sm">Accédez rapidement à vos contenus enregistrés</p>
                </div>
                <div className={`p-2 rounded-full transition-all duration-300 ${favorisOuvert ? "bg-teal-100" : "bg-gray-100"}`}>
                  <ChevronRight className={`h-5 w-5 transition-all duration-300 ${favorisOuvert ? "rotate-90 text-teal-600" : "text-gray-400"}`} />
                </div>
              </div>
              {favorisOuvert && (
                <div className="border-t-2 border-teal-100 pt-4 px-4 pb-4 space-y-3 bg-gradient-to-br from-teal-50 to-blue-50 rounded-b-2xl">
                  {favoris.length === 0 ? (
                    <div className="text-center py-6">
                      <div className="text-5xl mb-3">🔬</div>
                      <p className="text-gray-500 text-base">Aucun favori enregistré pour le moment.</p>
                      <p className="text-gray-400 text-sm mt-1">Commencez à explorer vos cours de chimie !</p>
                    </div>
                  ) : (
                    favoris.map((favori, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer border border-gray-100"
                      >
                        <div className="text-gray-800 font-semibold break-all">
                          <Link
                            to={favori.chemin}
                            className="hover:text-blue-600 transition-colors duration-200"
                          >
                            {favori.chemin}
                          </Link>
                        </div>
                        <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold shadow-md">
                          ⭐ Favori
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="w-[45%] rounded-2xl border-2 border-teal-400 bg-gradient-to-br from-white to-teal-50 shadow-md p-6 flex flex-col justify-between cursor-pointer hover:shadow-lg transition duration-300">
              <div>
                <h2 className="text-2xl font-bold text-teal-700 mb-2">🧪 Simulation</h2>
                <p className="text-teal-900 mb-6">
                  Accède à ta page de simulation pour t'entraîner en conditions réelles.
                </p>
              </div>
              <Link
                to="/simulations"
                className="inline-block px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
              >
                Aller à la simulation
              </Link>
            </div>
          </div>
        )}

        {renderContent()}
      </div>
    </div>
  );
}
