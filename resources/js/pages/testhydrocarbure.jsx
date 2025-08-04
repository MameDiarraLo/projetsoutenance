import React, { useState, useEffect, useRef } from "react";
import "../../css/app.css";
import AjouterFavorisButton from "../composants/boutonfavoris";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "phosphor-react";
import useTrackVisitor from "../pages/visiteur";



const nomsAlcanes = ["méthane", "éthane", "propane", "butane", "pentane", "hexane", "heptane", "octane", "nonane", "décane"];
const nomsAlcenes = ["éthène", "propène", "butène", "pentène", "hexène", "heptène", "octène", "nonène", "décène"];
const nomsAlcynes = ["éthyne", "propyne", "butyne", "pentyne", "hexyne", "heptyne", "octyne", "nonyne", "décyne"];

const nomsPubChem = {
  "méthane": "methane", "éthane": "ethane", "propane": "propane", "butane": "butane",
  "pentane": "pentane", "hexane": "hexane", "heptane": "heptane", "octane": "octane",
  "nonane": "nonane", "décane": "decane",
  "éthène": "ethene", "propène": "propene", "butène": "butene", "pentène": "pentene",
  "hexène": "hexene", "heptène": "heptene", "octène": "octene", "nonène": "nonene", "décène": "decene",
  "éthyne": "acetylene", "propyne": "propyne", "butyne": "butyne", "pentyne": "pentyne",
  "hexyne": "hexyne", "heptyne": "heptyne", "octyne": "octyne", "nonyne": "nonyne", "décyne": "decyne"
};

const donneesHydrocarbures = {
  "méthane": { masseVolumique: "0.656 g/L", densite: "0.55 (air = 1)", usage: "Combustible principal du gaz naturel." },
  "éthane": { masseVolumique: "1.26 g/L", densite: "1.04 (air = 1)", usage: "Utilisé pour produire de l'éthylène (plastiques)." },
  "propane": { masseVolumique: "1.88 g/L", densite: "1.52 (air = 1)", usage: "Gaz de chauffage, camping, barbecue." },
  "butane": { masseVolumique: "2.48 g/L", densite: "2.00 (air = 1)", usage: "Présent dans les briquets et gaz de cuisson." },
  "pentane": { masseVolumique: "0.626 g/cm³", densite: "0.63 (eau = 1)", usage: "Agent de gonflage pour mousse isolante, solvant." },
  "hexane": { masseVolumique: "0.659 g/cm³", densite: "0.66 (eau = 1)", usage: "Solvant pour extraction d’huile végétale." },
  "heptane": { masseVolumique: "0.684 g/cm³", densite: "0.68 (eau = 1)", usage: "Référence pour mesurer l’indice d’octane." },
  "octane": { masseVolumique: "0.703 g/cm³", densite: "0.70 (eau = 1)", usage: "Composant majeur de l’essence automobile." },
  "nonane": { masseVolumique: "0.718 g/cm³", densite: "0.72 (eau = 1)", usage: "Solvant industriel dans la pétrochimie." },
  "décane": { masseVolumique: "0.730 g/cm³", densite: "0.73 (eau = 1)", usage: "Présent dans le diesel et certains solvants." },

  "éthène": { masseVolumique: "1.26 g/L", densite: "1.05 (air = 1)", usage: "Gaz de mûrissement pour fruits ; fabrication du polyéthylène." },
  "propène": { masseVolumique: "1.81 g/L", densite: "1.52 (air = 1)", usage: "Précurseur du polypropylène (plastiques durs)." },
  "butène": { masseVolumique: "2.48 g/L", densite: "2.00 (air = 1)", usage: "Utilisé dans le caoutchouc synthétique et polymères." },
  "pentène": { masseVolumique: "2.53 g/L", densite: "2.05 (air = 1)", usage: "Intermédiaire dans la synthèse organique et polymères." },
  "hexène": { masseVolumique: "0.673 g/cm³", densite: "0.67 (eau = 1)", usage: "Utilisé comme monomère dans le polyéthylène linéaire." },
  "heptène": { masseVolumique: "0.697 g/cm³", densite: "0.70 (eau = 1)", usage: "Utilisé en chimie fine et synthèse organique." },
  "octène": { masseVolumique: "0.712 g/cm³", densite: "0.71 (eau = 1)", usage: "Composant dans les lubrifiants et additifs." },
  "nonène": { masseVolumique: "0.730 g/cm³", densite: "0.73 (eau = 1)", usage: "Précurseur de tensioactifs et détergents." },
  "décène": { masseVolumique: "0.743 g/cm³", densite: "0.74 (eau = 1)", usage: "Base pour polymères et huiles synthétiques." },

  "éthyne": { masseVolumique: "1.17 g/L", densite: "0.91 (air = 1)", usage: "Souvent utilisé pour les soudures (acétylène)." },
  "propyne": { masseVolumique: "1.94 g/L", densite: "1.67 (air = 1)", usage: "Utilisé dans les torches à haute température." },
  "butyne": { masseVolumique: "2.47 g/L", densite: "2.04 (air = 1)", usage: "Intermédiaire dans la synthèse organique de plastiques." },
  "pentyne": { masseVolumique: "2.51 g/L", densite: "2.06 (air = 1)", usage: "Réactif en chimie organique pour chaînes carbonées." },
  "hexyne": { masseVolumique: "0.693 g/cm³", densite: "0.69 (eau = 1)", usage: "Utilisé comme réactif de laboratoire." },
  "heptyne": { masseVolumique: "0.712 g/cm³", densite: "0.71 (eau = 1)", usage: "Utilisé pour créer des dérivés fonctionnels." },
  "octyne": { masseVolumique: "0.727 g/cm³", densite: "0.73 (eau = 1)", usage: "Matériau de départ pour la chimie organique." },
  "nonyne": { masseVolumique: "0.741 g/cm³", densite: "0.74 (eau = 1)", usage: "Réactif dans la création de chaînes longues." },
  "décyne": { masseVolumique: "0.755 g/cm³", densite: "0.75 (eau = 1)", usage: "Utilisé dans les lubrifiants et huiles fonctionnelles." }
};

export default function GenerateurHydrocarbures() {
  useTrackVisitor("/chapitrecarbure/experiencehydorcabure") // 👈 TRACKING
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [nbCarbone, setNbCarbone] = useState(3);
  const [type, setType] = useState("alcane");
  const [nom, setNom] = useState("");
  const [formule, setFormule] = useState("");
  const [infosPedagogiques, setInfosPedagogiques] = useState([]);
  const [erreur, setErreur] = useState("");
  const viewerRef = useRef(null);
  const viewerInstance = useRef(null);

  useEffect(() => {
    if (!window.$3Dmol) {
      const script = document.createElement("script");
      script.src = "https://3Dmol.csb.pitt.edu/build/3Dmol-min.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  function generer() {
    setErreur("");
    let nb = parseInt(nbCarbone);
    if (isNaN(nb)) return setErreur("Veuillez entrer un nombre valide pour le carbone.");
    let nbH = 0, nomHydrocarbure = "";

    if (type === "alcane") {
      if (nb < 1 || nb > nomsAlcanes.length) return setErreur("Aucun alcane pour ce nombre.");
      nbH = 2 * nb + 2; nomHydrocarbure = nomsAlcanes[nb - 1];
    } else if (type === "alcene") {
      if (nb < 2 || nb - 2 >= nomsAlcenes.length) return setErreur("Nombre invalide pour un alcène.");
      nbH = 2 * nb; nomHydrocarbure = nomsAlcenes[nb - 2];
    } else if (type === "alcyne") {
      if (nb < 2 || nb - 2 >= nomsAlcynes.length) return setErreur("Nombre invalide pour un alcyne.");
      nbH = 2 * nb - 2; nomHydrocarbure = nomsAlcynes[nb - 2];
    }

    setNom(nomHydrocarbure);
    setFormule(`C${nb}H${nbH}`);
    genererInfosPedagogiques(nomHydrocarbure, type, nb);
    chargerModele3D(nomHydrocarbure);
  }

  function genererInfosPedagogiques(nom, type, nb) {
    const data = donneesHydrocarbures[nom];
    let infos = [];

    if (type === "alcane") infos.push("Les alcanes sont saturés.", nb <= 4 ? "Gaz à température ambiante." : "Liquide ou solide.");
    if (type === "alcene") infos.push("Les alcènes ont une double liaison.", "Utilisés en plasturgie.");
    if (type === "alcyne") infos.push("Les alcynes ont une triple liaison.", "Très réactifs en chimie organique.");

    infos.push(`Formule : C${nb}${type === "alcane" ? 2 * nb + 2 : type === "alcene" ? 2 * nb : 2 * nb - 2}`);
    if (data) infos.push(`Masse volumique : ${data.masseVolumique}`, `Densité : ${data.densite}`, `Usage : ${data.usage}`);
    setInfosPedagogiques(infos);
  }

  function chargerModele3D(nom) {
    if (!window.$3Dmol) return setErreur("Librairie 3Dmol non chargée.");
    const viewerDiv = viewerRef.current;
    if (!viewerDiv) return;
    viewerDiv.innerHTML = "";

    viewerInstance.current = window.$3Dmol.createViewer(viewerDiv, {
      backgroundColor: "white", disableMouse: false
    });

    const nomPubChem = nomsPubChem[nom] || nom;
    const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(nomPubChem)}/SDF?record_type=3d`;

    fetch(url)
      .then(res => res.ok ? res.text() : Promise.reject())
      .then(data => {
        viewerInstance.current.addModel(data, "sdf");
        viewerInstance.current.setStyle({}, { stick: {}, sphere: { scale: 0.3 } });
        viewerInstance.current.zoomTo();
        viewerInstance.current.render();
        viewerInstance.current.resize();
      })
      .catch(() => {
        setErreur("⚠️ Modèle 3D introuvable."); viewerDiv.innerHTML = "";
      });
  }

  function reinitialiser() {
    setNbCarbone(3); setType("alcane"); setNom(""); setFormule("");
    setInfosPedagogiques([]); setErreur("");
    if (viewerRef.current) viewerRef.current.innerHTML = "";
  }

  function telechargerImage() {
    const canvas = viewerRef.current?.querySelector("canvas");
    if (!canvas) return alert("Aucun modèle généré !");
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "hydrocarbure.png";
    link.click();
  }

  return (

    <>
      {/* Bouton retour fixe en haut à gauche */}
      <button
        onClick={() => window.history.back()}
        className="fixed top-20 left-4 p-3 bg-white bg-opacity-80 text-blue-700 rounded-full shadow-lg hover:shadow-xl hover:text-blue-900 hover:bg-opacity-100 transition-all duration-300 transform hover:scale-110 border border-blue-200 z-50"

        aria-label="Retour"
      >
        <ArrowLeft size={24} />
      </button>
      <div className="container mx-auto p-6">

        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          {/* <AjouterFavorisButton className="mb-4 md:mb-0 md:mr-4 bg-pink-100 text-pink-700 px-4 py-2 rounded-full hover:bg-pink-200 transition" /> */}
          {isLoggedIn && (
            <AjouterFavorisButton className="..." />
          )}

          <h1 className="text-3xl font-bold text-center text-gray-800">
            Visualisation 3D des molécules d&apos;Hydrocarbures
          </h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="formulaire-hydro">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de carbones (C)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={nbCarbone}
                onChange={(e) => setNbCarbone(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type d&apos;hydrocarbure</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="alcane">Alcane</option>
                <option value="alcene">Alcène</option>
                <option value="alcyne">Alcyne</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={generer}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Générer
              </button>
              <button
                onClick={reinitialiser}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
              >
                Réinitialiser
              </button>
              <button
                onClick={telechargerImage}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Télécharger
              </button>
            </div>

            {erreur && <p className="text-red-600">{erreur}</p>}

            {(nom || formule) && !erreur && (
              <div className="bg-gray-100 p-4 rounded-lg shadow-inner">
                <p><strong>Nom :</strong> {nom}</p>
                <p><strong>Formule :</strong> {formule}</p>
              </div>
            )}
            {infosPedagogiques.length > 0 && (
              <div id="bloc-infos-pedagogiques" className="bloc-pedagogique">
                <h2><span>📘</span> Informations pédagogiques</h2>
                <ul>
                  {infosPedagogiques.map((info, i) => (
                    <li key={i}>{info}</li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          {/* 🔬 Bloc de droite : visualisation 3D */}

          {/* <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 flex items-center justify-center min-h-[400px] max-h-[500px] overflow-hidden"> */}
          <div className="bloc-visualisation">

            <div
              className="w-full h-full"
              ref={viewerRef}
              id="viewer"
            ></div>
          </div>
        </div>
      </div>
    </>
  );

}







// "use client"

// import { useState, useMemo, useRef } from "react"
// import { Canvas, useFrame } from "@react-three/fiber"
// import { OrbitControls, Environment, Sphere, Cylinder } from "@react-three/drei"
// import * as THREE from "three"

// // Styles CSS intégrés avec design moderne
// const styles = {
//   container: {
//     width: "100%",
//     height: "100vh",
//     background: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",

//     position: "relative",
//     fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//     overflow: "hidden",
//   },
//   backgroundPattern: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
//                       radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
//     pointerEvents: "none",
//   },
//   card: {
//     backgroundColor: "rgba(255, 255, 255, 0.15)",
//     backdropFilter: "blur(20px)",
//     borderRadius: "20px",
//     padding: "24px",
//     boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2)",
//     border: "1px solid rgba(255, 255, 255, 0.3)",
//     transition: "all 0.3s ease",
//   },
//   controlPanel: {
//     position: "absolute",
//     top: "24px",
//     left: "24px",
//     zIndex: 10,
//     width: "350px",
//     animation: "slideInLeft 0.6s ease-out",
//   },
//   legend: {
//     position: "absolute",
//     top: "24px",
//     right: "24px",
//     zIndex: 10,
//     width: "280px",
//     animation: "slideInRight 0.6s ease-out",
//   },
//   bottomInfo: {
//     position: "absolute",
//     bottom: "24px",
//     left: "50%",
//     transform: "translateX(-50%)",
//     zIndex: 10,
//     animation: "slideInUp 0.6s ease-out",
//   },
//   title: {
//     fontSize: "24px",
//     fontWeight: "700",
//     marginBottom: "20px",
//     color: "white",
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//     textShadow: "0 2px 4px rgba(0,0,0,0.3)",
//   },
//   subtitle: {
//     fontSize: "18px",
//     fontWeight: "600",
//     marginBottom: "16px",
//     color: "white",
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     textShadow: "0 1px 2px rgba(0,0,0,0.3)",
//   },
//   label: {
//     fontSize: "14px",
//     fontWeight: "600",
//     marginBottom: "8px",
//     display: "block",
//     color: "white",
//     textShadow: "0 1px 2px rgba(0,0,0,0.3)",
//   },
//   input: {
//     width: "100%",
//     padding: "12px 16px",
//     border: "2px solid rgba(255, 255, 255, 0.3)",
//     borderRadius: "12px",
//     fontSize: "16px",
//     outline: "none",
//     transition: "all 0.3s ease",
//     backgroundColor: "rgba(255, 255, 255, 0.9)",
//     color: "#2d3748",
//     fontWeight: "500",
//     boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
//   },
//   select: {
//     width: "100%",
//     padding: "12px 16px",
//     border: "2px solid rgba(255, 255, 255, 0.3)",
//     borderRadius: "12px",
//     fontSize: "16px",
//     outline: "none",
//     backgroundColor: "rgba(255, 255, 255, 0.9)",
//     color: "#2d3748",
//     cursor: "pointer",
//     fontWeight: "500",
//     boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
//     transition: "all 0.3s ease",
//   },
//   button: {
//     width: "100%",
//     padding: "14px 20px",
//     borderRadius: "12px",
//     fontSize: "16px",
//     fontWeight: "600",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//     border: "none",
//     outline: "none",
//     position: "relative",
//     overflow: "hidden",
//     textTransform: "uppercase",
//     letterSpacing: "0.5px",
//   },
//   buttonActive: {
//     background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
//     color: "white",
//     boxShadow: "0 8px 16px rgba(79, 172, 254, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2)",
//     transform: "translateY(-2px)",
//   },
//   buttonInactive: {
//     backgroundColor: "rgba(255, 255, 255, 0.9)",
//     color: "#4a5568",
//     border: "2px solid rgba(255, 255, 255, 0.3)",
//     boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
//   },
//   infoSection: {
//     paddingTop: "20px",
//     borderTop: "1px solid rgba(255, 255, 255, 0.3)",
//     marginTop: "20px",
//   },
//   moleculeName: {
//     fontSize: "20px",
//     fontWeight: "700",
//     color: "white",
//     marginBottom: "8px",
//     textShadow: "0 2px 4px rgba(0,0,0,0.3)",
//   },
//   formula: {
//     fontSize: "18px",
//     fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
//     marginBottom: "12px",
//     color: "rgba(255, 255, 255, 0.9)",
//     backgroundColor: "rgba(0, 0, 0, 0.2)",
//     padding: "8px 12px",
//     borderRadius: "8px",
//     textAlign: "center",
//   },
//   atomLegend: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//     marginBottom: "12px",
//     padding: "8px 12px",
//     borderRadius: "10px",
//     backgroundColor: "rgba(255, 255, 255, 0.1)",
//     transition: "all 0.3s ease",
//   },
//   atomSphere: {
//     width: "24px",
//     height: "24px",
//     borderRadius: "50%",
//     boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
//     border: "2px solid rgba(255, 255, 255, 0.4)",
//   },
//   carbonSphere: {
//     background: "linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%)",
//   },
//   hydrogenSphere: {
//     background: "linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)",
//   },
//   controls: {
//     fontSize: "13px",
//     color: "rgba(255, 255, 255, 0.8)",
//     lineHeight: "1.6",
//   },
//   controlItem: {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     marginBottom: "6px",
//     padding: "4px 8px",
//     borderRadius: "6px",
//     transition: "all 0.3s ease",
//   },
//   bottomCard: {
//     background: "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.6) 100%)",
//     color: "white",
//     borderRadius: "16px",
//     padding: "16px 24px",
//     textAlign: "center",
//     border: "1px solid rgba(255, 255, 255, 0.2)",
//     backdropFilter: "blur(10px)",
//     boxShadow: "0 8px 16px rgba(0, 0, 0, 0.3)",
//   },
//   formGroup: {
//     marginBottom: "20px",
//   },
//   statsGrid: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: "12px",
//     marginTop: "8px",
//   },
//   statItem: {
//     backgroundColor: "rgba(255, 255, 255, 0.1)",
//     padding: "8px 12px",
//     borderRadius: "8px",
//     textAlign: "center",
//     fontSize: "13px",
//     fontWeight: "600",
//     color: "rgba(255, 255, 255, 0.9)",
//   },
//   glowEffect: {
//     position: "absolute",
//     top: "-2px",
//     left: "-2px",
//     right: "-2px",
//     bottom: "-2px",
//     background: "linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57)",
//     borderRadius: "14px",
//     zIndex: -1,
//     opacity: 0,
//     transition: "opacity 0.3s ease",
//   },
// }

// // Keyframes CSS pour les animations
// const keyframes = `
//   @keyframes slideInLeft {
//     from { transform: translateX(-100px); opacity: 0; }
//     to { transform: translateX(0); opacity: 1; }
//   }
  
//   @keyframes slideInRight {
//     from { transform: translateX(100px); opacity: 0; }
//     to { transform: translateX(0); opacity: 1; }
//   }
  
//   @keyframes slideInUp {
//     from { transform: translate(-50%, 100px); opacity: 0; }
//     to { transform: translate(-50%, 0); opacity: 1; }
//   }
  
//   @keyframes pulse {
//     0%, 100% { transform: scale(1); }
//     50% { transform: scale(1.05); }
//   }
  
//   @keyframes float {
//     0%, 100% { transform: translateY(0px); }
//     50% { transform: translateY(-10px); }
//   }
// `

// // Composant pour un atome avec animation
// function AnimatedAtom({ atom, isAnimated }) {
//   const meshRef = useRef(null)

//   useFrame((state) => {
//     if (meshRef.current && isAnimated) {
//       meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 2 + atom.position[0]) * 0.01
//       meshRef.current.rotation.y += 0.01
//     }
//   })

//   return (
//     <group position={atom.position}>
//       <Sphere ref={meshRef} args={[atom.radius, 32, 32]}>
//         <meshPhysicalMaterial
//           color={atom.color}
//           metalness={0.2}
//           roughness={0.1}
//           clearcoat={1}
//           clearcoatRoughness={0.1}
//           transmission={0.1}
//           thickness={0.5}
//         />
//       </Sphere>
//     </group>
//   )
// }

// // Composant pour une liaison améliorée
// function EnhancedBond({ bond }) {
//   const from = new THREE.Vector3(...bond.from)
//   const to = new THREE.Vector3(...bond.to)
//   const direction = new THREE.Vector3().subVectors(to, from)
//   const length = direction.length()
//   const center = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5)

//   const quaternion = new THREE.Quaternion()
//   quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize())

//   const bondCount = bond.type === "simple" ? 1 : bond.type === "double" ? 2 : 3
//   const bondRadius = 0.1
//   const bondSpacing = 0.25

//   return (
//     <group>
//       {Array.from({ length: bondCount }).map((_, i) => {
//         const offset = bondCount > 1 ? (i - (bondCount - 1) / 2) * bondSpacing : 0
//         const perpendicular = new THREE.Vector3(1, 0, 0)
//         if (Math.abs(direction.x) > 0.9) {
//           perpendicular.set(0, 1, 0)
//         }
//         perpendicular.cross(direction).normalize()

//         const pos = center.clone().add(perpendicular.multiplyScalar(offset))

//         return (
//           <Cylinder
//             key={i}
//             position={pos.toArray()}
//             rotation={[quaternion.x, quaternion.y, quaternion.z]}
//             args={[bondRadius, bondRadius, length, 16]}
//           >
//             <meshPhysicalMaterial color="#555555" metalness={0.4} roughness={0.2} clearcoat={0.8} />
//           </Cylinder>
//         )
//       })}
//     </group>
//   )
// }

// // Fonction pour générer la structure moléculaire
// function generateRealisticMolecule(carbonCount, type) {
//   const atoms = []
//   const bonds = []

//   if (carbonCount < 1) {
//     return { atoms, bonds, formula: "" }
//   }

//   let hydrogenCount
//   let formula

//   switch (type) {
//     case "alcane":
//       hydrogenCount = 2 * carbonCount + 2
//       formula = `C${carbonCount}H${hydrogenCount}`
//       break
//     case "alcene":
//       hydrogenCount = 2 * carbonCount
//       formula = `C${carbonCount}H${hydrogenCount}`
//       break
//     case "alcyne":
//       hydrogenCount = 2 * carbonCount - 2
//       formula = `C${carbonCount}H${hydrogenCount}`
//       break
//   }

//   const carbonPositions = []
//   const bondLength = 1.5
//   const bondAngle = (Math.PI * 109.47) / 180

//   for (let i = 0; i < carbonCount; i++) {
//     if (i === 0) {
//       carbonPositions.push([0, 0, 0])
//     } else if (i === 1) {
//       carbonPositions.push([bondLength, 0, 0])
//     } else {
//       const prevPos = carbonPositions[i - 1]
//       const prevPrevPos = carbonPositions[i - 2]

//       const prevDirection = new THREE.Vector3()
//         .subVectors(new THREE.Vector3(...prevPos), new THREE.Vector3(...prevPrevPos))
//         .normalize()

//       const rotationAxis = new THREE.Vector3(0, 1, 0)
//       const rotationAngle = i % 2 === 0 ? bondAngle : -bondAngle

//       const newDirection = prevDirection.clone().applyAxisAngle(rotationAxis, rotationAngle)
//       const newPos = new THREE.Vector3(...prevPos).add(newDirection.multiplyScalar(bondLength))

//       carbonPositions.push([newPos.x, newPos.y, newPos.z])
//     }
//   }

//   carbonPositions.forEach((pos, i) => {
//     atoms.push({
//       id: `C${i}`,
//       element: "C",
//       position: pos,
//       color: "#2C2C2C",
//       radius: 0.35,
//     })
//   })

//   for (let i = 0; i < carbonCount - 1; i++) {
//     let bondType = "simple"

//     if (type === "alcene" && i === Math.floor((carbonCount - 1) / 2)) {
//       bondType = "double"
//     }

//     if (type === "alcyne" && i === Math.floor((carbonCount - 1) / 2)) {
//       bondType = "triple"
//     }

//     bonds.push({
//       id: `CC${i}`,
//       from: carbonPositions[i],
//       to: carbonPositions[i + 1],
//       type: bondType,
//     })
//   }

//   let hydrogenIndex = 0
//   carbonPositions.forEach((carbonPos, carbonIndex) => {
//     let hydrogensForThisCarbon = 4

//     if (carbonIndex > 0) hydrogensForThisCarbon--
//     if (carbonIndex < carbonCount - 1) hydrogensForThisCarbon--

//     if (
//       type === "alcene" &&
//       (carbonIndex === Math.floor((carbonCount - 1) / 2) || carbonIndex === Math.floor((carbonCount - 1) / 2) + 1)
//     ) {
//       hydrogensForThisCarbon--
//     }
//     if (
//       type === "alcyne" &&
//       (carbonIndex === Math.floor((carbonCount - 1) / 2) || carbonIndex === Math.floor((carbonCount - 1) / 2) + 1)
//     ) {
//       hydrogensForThisCarbon -= 2
//     }

//     const chBondLength = 1.0

//     for (let h = 0; h < hydrogensForThisCarbon && hydrogenIndex < hydrogenCount; h++) {
//       const tetraAngles = [
//         [0, 0, 1],
//         [0.816, 0.577, -0.333],
//         [-0.816, 0.577, -0.333],
//         [0, -1.155, -0.333],
//       ]

//       const direction = tetraAngles[h] || [Math.cos((h * Math.PI) / 2), Math.sin((h * Math.PI) / 2), 0]
//       const hydrogenPos = [
//         carbonPos[0] + direction[0] * chBondLength,
//         carbonPos[1] + direction[1] * chBondLength,
//         carbonPos[2] + direction[2] * chBondLength,
//       ]

//       atoms.push({
//         id: `H${hydrogenIndex}`,
//         element: "H",
//         position: hydrogenPos,
//         color: "#FFFFFF",
//         radius: 0.25,
//       })

//       bonds.push({
//         id: `CH${carbonIndex}_${h}`,
//         from: carbonPos,
//         to: hydrogenPos,
//         type: "simple",
//       })

//       hydrogenIndex++
//     }
//   })

//   return { atoms, bonds, formula }
// }

// // Composant de la scène 3D
// function MoleculeScene({ atoms, bonds, isAnimated }) {
//   return (
//     <>
//       <Environment preset="sunset" />

//       <ambientLight intensity={0.3} />
//       <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
//       <pointLight position={[-10, -10, -10]} intensity={0.6} color="#4facfe" />
//       <spotLight position={[0, 10, 0]} intensity={1} angle={0.3} penumbra={0.5} color="#00f2fe" />

//       {bonds.map((bond) => (
//         <EnhancedBond key={bond.id} bond={bond} />
//       ))}

//       {atoms.map((atom) => (
//         <AnimatedAtom key={atom.id} atom={atom} isAnimated={isAnimated} />
//       ))}

//       <OrbitControls
//         enablePan={true}
//         enableZoom={true}
//         enableRotate={true}
//         autoRotate={isAnimated}
//         autoRotateSpeed={0.5}
//         enableDamping={true}
//         dampingFactor={0.05}
//       />
//     </>
//   )
// }

// // Composant principal
// export default function MoleculeGenerator3D() {
//   const [carbonCount, setCarbonCount] = useState(2)
//   const [moleculeType, setMoleculeType] = useState("alcane")
//   const [isAnimated, setIsAnimated] = useState(false)

//   const { atoms, bonds, formula } = useMemo(() => {
//     return generateRealisticMolecule(carbonCount, moleculeType)
//   }, [carbonCount, moleculeType])

//   const moleculeNames = {
//     alcane: {
//       1: "Méthane",
//       2: "Éthane",
//       3: "Propane",
//       4: "Butane",
//       5: "Pentane",
//       6: "Hexane",
//       7: "Heptane",
//       8: "Octane",
//       9: "Nonane",
//       10: "Décane",
//     },
//     alcene: {
//       2: "Éthène",
//       3: "Propène",
//       4: "Butène",
//       5: "Pentène",
//       6: "Hexène",
//       7: "Heptène",
//       8: "Octène",
//       9: "Nonène",
//       10: "Décène",
//     },
//     alcyne: {
//       2: "Éthyne",
//       3: "Propyne",
//       4: "Butyne",
//       5: "Pentyne",
//       6: "Hexyne",
//       7: "Heptyne",
//       8: "Octyne",
//       9: "Nonyne",
//       10: "Décyne",
//     },
//   }

//   const moleculeName = moleculeNames[moleculeType][carbonCount] || `${moleculeType} à ${carbonCount} carbones`

//   return (
//     <>
//       <style>{keyframes}</style>
//       <div style={styles.container}>
//         <div style={styles.backgroundPattern}></div>

//         {/* Interface de contrôle */}
//         <div style={styles.controlPanel}>
//           <div style={styles.card}>
//             <div style={styles.title}>🧪 Visualisation 3D des molécules d'hydrocarbure</div>

//             <div style={styles.formGroup}>
//               <label style={styles.label}>⚛️ Nombre de carbones</label>
//               <input
//                 type="number"
//                 min="1"
//                 max="10"
//                 value={carbonCount}
//                 onChange={(e) => setCarbonCount(Math.max(1, Number.parseInt(e.target.value) || 1))}
//                 style={styles.input}
//                 onFocus={(e) => (e.target.style.borderColor = "#4facfe")}
//                 onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.3)")}
//               />
//             </div>

//             <div style={styles.formGroup}>
//               <label style={styles.label}>🔬 Type de molécule</label>
//               <select
//                 value={moleculeType}
//                 onChange={(e) => setMoleculeType(e.target.value)}
//                 style={styles.select}
//                 onFocus={(e) => (e.target.style.borderColor = "#4facfe")}
//                 onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.3)")}
//               >
//                 <option value="alcane">🔗 Alcane (liaison simple)</option>
//                 <option value="alcene">⚡ Alcène (liaison double)</option>
//                 <option value="alcyne">⚡⚡ Alcyne (liaison triple)</option>
//               </select>
//             </div>

//             <div style={styles.formGroup}>
//               <button
//                 onClick={() => setIsAnimated(!isAnimated)}
//                 style={{
//                   ...styles.button,
//                   ...(isAnimated ? styles.buttonActive : styles.buttonInactive),
//                 }}
//                 onMouseEnter={(e) => {
//                   if (!isAnimated) {
//                     e.target.style.backgroundColor = "rgba(255, 255, 255, 1)"
//                     e.target.style.transform = "translateY(-2px)"
//                   }
//                 }}
//                 onMouseLeave={(e) => {
//                   if (!isAnimated) {
//                     e.target.style.backgroundColor = "rgba(255, 255, 255, 0.9)"
//                     e.target.style.transform = "translateY(0)"
//                   }
//                 }}
//               >
//                 {isAnimated ? "🔄 Animation Activée" : "⏸️ Animation Désactivée"}
//               </button>
//             </div>

//             <div style={styles.infoSection}>
//               <div style={styles.moleculeName}>{moleculeName}</div>
//               <div style={styles.formula}>{formula}</div>
//               <div style={styles.statsGrid}>
//                 <div style={styles.statItem}>⚛️ {atoms.length} Atomes</div>
//                 <div style={styles.statItem}>🔗 {bonds.length} Liaisons</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Légende */}
//         <div style={styles.legend}>
//           <div style={styles.card}>
//             <div style={styles.subtitle}>🎨 Guide Visuel</div>

//             <div style={{ marginBottom: "16px" }}>
//               <div
//                 style={styles.atomLegend}
//                 onMouseEnter={(e) => (e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)")}
//                 onMouseLeave={(e) => (e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)")}
//               >
//                 <div style={{ ...styles.atomSphere, ...styles.carbonSphere }}></div>
//                 <span style={{ fontSize: "14px", fontWeight: "600", color: "white" }}>Carbone (C)</span>
//               </div>
//               <div
//                 style={styles.atomLegend}
//                 onMouseEnter={(e) => (e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)")}
//                 onMouseLeave={(e) => (e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)")}
//               >
//                 <div style={{ ...styles.atomSphere, ...styles.hydrogenSphere }}></div>
//                 <span style={{ fontSize: "14px", fontWeight: "600", color: "white" }}>Hydrogène (H)</span>
//               </div>
//             </div>

//             <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.3)", paddingTop: "12px" }}>
//               <div style={styles.controls}>
//                 <div style={styles.controlItem}>
//                   <span>🖱️</span>
//                   <span>Glisser pour rotation</span>
//                 </div>
//                 <div style={styles.controlItem}>
//                   <span>🔍</span>
//                   <span>Molette pour zoom</span>
//                 </div>
//                 <div style={styles.controlItem}>
//                   <span>⌨️</span>
//                   <span>Clic droit pour déplacer</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Scène 3D */}
//         <Canvas
//           camera={{ position: [6, 4, 6], fov: 60 }}
//           shadows
//           gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
//         >
//           <MoleculeScene atoms={atoms} bonds={bonds} isAnimated={isAnimated} />
//         </Canvas>


//       </div>
//     </>
//   )
// }

