// "use client"

// import { useState } from "react"
// import { useNavigate } from "react-router-dom"

// export default function Inscription() {
//   const navigate = useNavigate()
//   const [showPassword, setShowPassword] = useState(false)
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
//   const [errors, setErrors] = useState({})
//   const [successMessage, setSuccessMessage] = useState("")
//   const [formData, setFormData] = useState({
//     nom: "",
//     prenom: "",
//     adresse: "",
//     telephone: "",
//     email: "",
//     datenaiss: "",
//     motpass: "",
//     motpass_confirmation: "",
//   })

//   const handleInputChange = (e) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }


//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   setErrors({});
//   //   setSuccessMessage("");

//   //   const newErrors = {};
//   //   const regexNomPrenom = /^[A-Za-zÀ-ÿ\s\-]+$/u;

//   //   // 🔎 Validation du nom
//   //   if (!formData.nom.trim()) {
//   //     newErrors.nom = "Le nom est requis";
//   //   } else if (!regexNomPrenom.test(formData.nom)) {
//   //     newErrors.nom = "Le nom ne doit contenir que des lettres, des espaces ou des tirets";
//   //   }

//   //   // 🔎 Validation du prénom
//   //   if (!formData.prenom.trim()) {
//   //     newErrors.prenom = "Le prénom est requis";
//   //   } else if (!regexNomPrenom.test(formData.prenom)) {
//   //     newErrors.prenom = "Le prénom ne doit contenir que des lettres, des espaces ou des tirets";
//   //   }

//   //   // 🔎 Validation de l'email
//   //   if (!formData.email.trim()) {
//   //     newErrors.email = "L'email est requis";
//   //   }

//   //   // 🔎 Validation du mot de passe
//   //   if (formData.motpass.length < 6) {
//   //     newErrors.motpass = "Mot de passe trop court (6 caractères minimum)";
//   //   }

//   //   // 🔎 Confirmation du mot de passe
//   //   if (formData.motpass !== formData.motpass_confirmation) {
//   //     newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas";
//   //   }

//   //   // ❌ S'il y a des erreurs, on les affiche
//   //   if (Object.keys(newErrors).length > 0) {
//   //     setErrors(newErrors);
//   //     return;
//   //   }

//   //   // ✅ Si tout est bon, on envoie les données
//   //   try {
//   //     const response = await fetch("http://127.0.0.1:8000/api/register", {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify(formData),
//   //     });

//   //     const data = await response.json();

//   //     if (!response.ok) {
//   //       setErrors(data.errors || { general: data.message || "Erreur inconnue" });
//   //     } else {
//   //       setSuccessMessage("Inscription réussie !");
//   //       localStorage.setItem("token", data.token);
//   //       localStorage.setItem("user", JSON.stringify(data.user));

//   //       const profil = data.user.profil;
//   //       if (profil === "eleve") {
//   //         navigate("/acceuiluser");
//   //       } else if (profil === "admin") {
//   //         navigate("/adminpage");
//   //       } else {
//   //         navigate("/");
//   //       }
//   //     }
//   //   } catch (error) {
//   //     setErrors({ general: "Erreur réseau, veuillez réessayer." });
//   //   }
//   // };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   setErrors({});
//   //   setSuccessMessage("");

//   //   const newErrors = {};
//   //   const regexNomPrenom = /^[A-Za-zÀ-ÿ\s\-]+$/u;
//   //   const regexTelephone = /^[0-9]+$/;

//   //   // 🔎 Validation du nom
//   //   if (!formData.nom.trim()) {
//   //     newErrors.nom = "Le nom est requis";
//   //   } else if (!regexNomPrenom.test(formData.nom)) {
//   //     newErrors.nom = "Le nom ne doit contenir que des lettres, des espaces ou des tirets";
//   //   }

//   //   // 🔎 Validation du prénom
//   //   if (!formData.prenom.trim()) {
//   //     newErrors.prenom = "Le prénom est requis";
//   //   } else if (!regexNomPrenom.test(formData.prenom)) {
//   //     newErrors.prenom = "Le prénom ne doit contenir que des lettres, des espaces ou des tirets";
//   //   }

//   //   // 🔎 Validation du téléphone
//   //   // 🔎 Validation du téléphone
//   //   if (!formData.telephone.trim()) {
//   //     newErrors.telephone = "Le numéro de téléphone est requis";
//   //   } else if (!regexTelephone.test(formData.telephone)) {
//   //     newErrors.telephone = "Le numéro de téléphone ne doit contenir que des chiffres";
//   //   } else if (formData.telephone.length > 9) {
//   //     newErrors.telephone = "Le numéro de téléphone doit etre 9 chiffres";
//   //   }


//   //   // 🔎 Validation de l'email
//   //   if (!formData.email.trim()) {
//   //     newErrors.email = "L'email est requis";
//   //   }

//   //   // 🔎 Validation du mot de passe
//   //   if (formData.motpass.length < 6) {
//   //     newErrors.motpass = "Mot de passe trop court (6 caractères minimum)";
//   //   }

//   //   // 🔎 Confirmation du mot de passe
//   //   if (formData.motpass !== formData.motpass_confirmation) {
//   //     newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas";
//   //   }

//   //   // ❌ S'il y a des erreurs, on les affiche
//   //   if (Object.keys(newErrors).length > 0) {
//   //     setErrors(newErrors);
//   //     return;
//   //   }

//   //   // ✅ Si tout est bon, on envoie les données
//   //   try {
//   //     const response = await fetch("http://127.0.0.1:8000/api/register", {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify(formData),
//   //     });

//   //     const data = await response.json();

//   //     if (!response.ok) {
//   //       setErrors(data.errors || { general: data.message || "Erreur inconnue" });
//   //     } else {
//   //       setSuccessMessage("Inscription réussie !");
//   //       localStorage.setItem("token", data.token);
//   //       localStorage.setItem("user", JSON.stringify(data.user));

//   //       const profil = data.user.profil;
//   //       if (profil === "eleve") {
//   //         navigate("/acceuiluser");
//   //       } else if (profil === "admin") {
//   //         navigate("/adminpage");
//   //       } else {
//   //         navigate("/");
//   //       }
//   //     }
//   //   } catch (error) {
//   //     setErrors({ general: "Erreur réseau, veuillez réessayer." });
//   //   }
//   // };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrors({});
//     setSuccessMessage("");

//     const newErrors = {};
//     const regexNomPrenom = /^[A-Za-zÀ-ÿ\s\-]+$/u;
//     const regexTelephone = /^\d{9}$/; // exactement 9 chiffres

//     // 🔎 Nom
//     if (!formData.nom.trim()) {
//       newErrors.nom = "Le nom est requis";
//     } else if (!regexNomPrenom.test(formData.nom)) {
//       newErrors.nom = "Le nom ne doit contenir que des lettres, des espaces ou des tirets";
//     }

//     // 🔎 Prénom
//     if (!formData.prenom.trim()) {
//       newErrors.prenom = "Le prénom est requis";
//     } else if (!regexNomPrenom.test(formData.prenom)) {
//       newErrors.prenom = "Le prénom ne doit contenir que des lettres, des espaces ou des tirets";
//     }

//     // 🔎 Téléphone
//     if (!formData.telephone.trim()) {
//       newErrors.telephone = "Le numéro de téléphone est requis";
//     } else if (!regexTelephone.test(formData.telephone)) {
//       newErrors.telephone = "Le numéro de téléphone doit contenir exactement 9 chiffres";
//     }

//     // 🔎 Adresse
//     if (!formData.adresse.trim()) {
//       newErrors.adresse = "L'adresse est requise";
//     }

//     // 🔎 Date de naissance
//     if (!formData.datenaiss.trim()) {
//       newErrors.datenaiss = "La date de naissance est requise";
//     }

//     // 🔎 Email
//     if (!formData.email.trim()) {
//       newErrors.email = "L'email est requis";
//     }

//     // 🔎 Mot de passe
//     if (!formData.motpass.trim()) {
//       newErrors.motpass = "Le mot de passe est requis";
//     } else if (formData.motpass.length < 6) {
//       newErrors.motpass = "Mot de passe trop court (6 caractères minimum)";
//     }

//     // 🔎 Confirmation du mot de passe
//     if (!formData.motpass_confirmation.trim()) {
//       newErrors.motpass_confirmation = "Veuillez confirmer votre mot de passe";
//     } else if (formData.motpass !== formData.motpass_confirmation) {
//       newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas";
//     }

//     // ❌ Affichage des erreurs
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     // ✅ Envoi des données au backend
//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setErrors(data.errors || { general: data.message || "Erreur inconnue" });
//       } else {
//         setSuccessMessage("Inscription réussie !");
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));

//         const profil = data.user.profil;
//         if (profil === "eleve") {
//           navigate("/acceuiluser");
//         } else if (profil === "admin") {
//           navigate("/adminpage");
//         } else {
//           navigate("/");
//         }
//       }
//     } catch (error) {
//       setErrors({ general: "Erreur réseau, veuillez réessayer." });
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-2">
//       <div className="w-full max-w-4xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden h-[95vh]">
//         <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
//           <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center p-4">
//             <div className="text-center text-white max-w-xs">
//               <div className="mb-4">
//                 <img
//                   src="/images/ac.jpg"
//                   alt="Inscription"
//                   className="w-64 h-48 mx-auto rounded-2xl object-cover border-4 border-white/30 shadow-xl"
//                 />
//               </div>
//               <h2 className="text-xl font-bold mb-3">Bienvenue !</h2>
//               <p className="text-sm opacity-90">
//                 Rejoignez notre communauté éducative et commencez votre parcours d'apprentissage
//               </p>
//             </div>
//             <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
//               <div className="absolute top-10 left-10 w-12 h-12 border-2 border-white rounded-full"></div>
//               <div className="absolute bottom-20 right-10 w-10 h-10 border-2 border-white rounded-full"></div>
//               <div className="absolute top-1/2 left-5 w-8 h-8 border-2 border-white rounded-full"></div>
//             </div>
//           </div>
//           <div className="p-3 lg:p-4 flex flex-col justify-center h-full">
//             <div className="text-center mb-4 flex-shrink-0">
//               <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-2">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   stroke="white"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                   className="w-6 h-6"
//                 >
//                   <path d="M12 14l9-5-9-5-9 5 9 5z" />
//                   <path d="M12 14v7" />
//                   <path d="M21 9v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5" />
//                 </svg>
//               </div>
//               <h1 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//                 Créer un compte
//               </h1>
//               <p className="text-gray-600 mt-1 text-xs sm:text-sm">Remplissez le formulaire ci-dessous</p>
//               {errors.general && <p className="text-red-600 font-semibold mt-2 text-xs">{errors.general}</p>}
//               {successMessage && <p className="text-green-600 font-semibold mt-2 text-xs">{successMessage}</p>}
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-2 text-sm">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 <div>
//                   <label className="block mb-0.5 font-medium text-xs">Nom *</label>
//                   <input
//                     type="text"
//                     name="nom"
//                     value={formData.nom}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                   />
//                   {errors.nom && <p className="text-red-600 text-xs">{errors.nom}</p>}
//                 </div>
//                 <div>
//                   <label className="block mb-0.5 font-medium text-xs">Prénom *</label>
//                   <input
//                     type="text"
//                     name="prenom"
//                     value={formData.prenom}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                   />
//                   {errors.prenom && <p className="text-red-600 text-xs">{errors.prenom}</p>}
//                 </div>
//               </div>

//               <div>
//                 <label className="block mb-0.5 font-medium text-xs">Email *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                 />
//                 {errors.email && <p className="text-red-600 text-xs">{errors.email}</p>}
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 {/* <div>
//                   <label className="block mb-0.5 font-medium text-xs">Téléphone</label>
//                   <input
//                     type="tel"
//                     name="telephone"
//                     value={formData.telephone}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                   />
//                   {errors.telephone && <p className="text-red-600 text-xs">{errors.telephone}</p>}
//                 </div> */}
//                 <div>
//                   <label className="block mb-0.5 font-medium text-xs">Téléphone</label>
//                   <input
//                     type="tel"
//                     name="telephone"
//                     value={formData.telephone}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                   />
//                   {errors.telephone && <p className="text-red-600 text-xs">{errors.telephone}</p>}
//                 </div>


//                 <div>
//                   <label className="block mb-0.5 font-medium text-xs">Date de naissance</label>
//                   <input
//                     type="date"
//                     name="datenaiss"
//                     value={formData.datenaiss}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block mb-0.5 font-medium text-xs">Adresse</label>
//                 <textarea
//                   name="adresse"
//                   rows="1"
//                   value={formData.adresse}
//                   onChange={handleInputChange}
//                   className="w-full border rounded px-2 py-0.5 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent resize-none"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 <div className="relative">
//                   <label className="block mb-0.5 font-medium text-xs">Mot de passe *</label>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="motpass"
//                     value={formData.motpass}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="absolute right-1 top-5 text-gray-500 text-xs hover:text-gray-700"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? "🙈" : "👁️"}
//                   </button>
//                   {errors.motpass && <p className="text-red-600 text-xs">{errors.motpass}</p>}
//                 </div>
//                 <div className="relative">
//                   <label className="block mb-0.5 font-medium text-xs">Confirmation *</label>
//                   <input
//                     type={showConfirmPassword ? "text" : "password"}
//                     name="motpass_confirmation"
//                     value={formData.motpass_confirmation}
//                     onChange={handleInputChange}
//                     className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="absolute right-1 top-5 text-gray-500 text-xs hover:text-gray-700"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   >
//                     {showConfirmPassword ? "🙈" : "👁️"}
//                   </button>
//                   {errors.motpass_confirmation && <p className="text-red-600 text-xs">{errors.motpass_confirmation}</p>}
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 className="w-full h-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm rounded-md shadow-lg hover:from-blue-700 hover:to-purple-700 transition duration-200 transform hover:scale-[1.02]"
//               >
//                 Créer mon compte
//               </button>

//               <p className="mt-3 text-center text-xs text-gray-600">
//                 Déjà un compte ?{" "}
//                 <a href="/connexion" className="text-blue-600 hover:underline font-medium">
//                   Se connecter
//                 </a>
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Inscription() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState("")
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    telephone: "",
    email: "",
    datenaiss: "",
    motpass: "",
    motpass_confirmation: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setSuccessMessage("")

    const newErrors = {}
    const regexNomPrenom = /^[A-Za-zÀ-ÿ\s\-]+$/u
    const regexTelephone = /^\d{9}$/ // exactement 9 chiffres

    if (!formData.nom.trim()) {
      newErrors.nom = "Le nom est requis"
    } else if (!regexNomPrenom.test(formData.nom)) {
      newErrors.nom = "Le nom ne doit contenir que des lettres, des espaces ou des tirets"
    }

    if (!formData.prenom.trim()) {
      newErrors.prenom = "Le prénom est requis"
    } else if (!regexNomPrenom.test(formData.prenom)) {
      newErrors.prenom = "Le prénom ne doit contenir que des lettres, des espaces ou des tirets"
    }

    if (!formData.telephone.trim()) {
      newErrors.telephone = "Le numéro de téléphone est requis"
    } else if (!regexTelephone.test(formData.telephone)) {
      newErrors.telephone = "Le numéro de téléphone doit contenir exactement 9 chiffres"
    }

    if (!formData.adresse.trim()) {
      newErrors.adresse = "L'adresse est requise"
    }

    if (!formData.datenaiss.trim()) {
      newErrors.datenaiss = "La date de naissance est requise"
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis"
    }

    if (!formData.motpass.trim()) {
      newErrors.motpass = "Le mot de passe est requis"
    } else if (formData.motpass.length < 6) {
      newErrors.motpass = "Mot de passe trop court (6 caractères minimum)"
    }

    if (!formData.motpass_confirmation.trim()) {
      newErrors.motpass_confirmation = "Veuillez confirmer votre mot de passe"
    } else if (formData.motpass !== formData.motpass_confirmation) {
      newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        setErrors(data.errors || { general: data.message || "Erreur inconnue" })
      } else {
        setSuccessMessage("Inscription réussie !")
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))

        const profil = data.user.profil
        if (profil === "eleve") {
          navigate("/acceuiluser")
        } else if (profil === "admin") {
          navigate("/adminpage")
        } else {
          navigate("/")
        }
      }
    } catch (error) {
      setErrors({ general: "Erreur réseau, veuillez réessayer." })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-2">
      <div className="w-full max-w-4xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden h-[95vh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center p-4">
            <div className="text-center text-white max-w-xs">
              <div className="mb-4">
                <img
                  src="/images/ac.jpg"
                  alt="Inscription"
                  className="w-64 h-48 mx-auto rounded-2xl object-cover border-4 border-white/30 shadow-xl"
                />
              </div>
              <h2 className="text-xl font-bold mb-3">Bienvenue !</h2>
              <p className="text-sm opacity-90">
                Rejoignez notre communauté éducative et commencez votre parcours d'apprentissage
              </p>
            </div>
          </div>

          <div className="p-3 lg:p-4 flex flex-col justify-center h-full">
            <div className="text-center mb-4">
              <h1 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Créer un compte
              </h1>
              <p className="text-gray-600 mt-1 text-xs sm:text-sm">Remplissez le formulaire ci-dessous</p>
              {errors.general && <p className="text-red-600 font-semibold mt-2 text-xs">{errors.general}</p>}
              {successMessage && <p className="text-green-600 font-semibold mt-2 text-xs">{successMessage}</p>}
            </div>

            <form onSubmit={handleSubmit} className="space-y-2 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block mb-0.5 font-medium text-xs">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.nom && <p className="text-red-600 text-xs">{errors.nom}</p>}
                </div>
                <div>
                  <label className="block mb-0.5 font-medium text-xs">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.prenom && <p className="text-red-600 text-xs">{errors.prenom}</p>}
                </div>
              </div>

              <div>
                <label className="block mb-0.5 font-medium text-xs">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.email && <p className="text-red-600 text-xs">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block mb-0.5 font-medium text-xs">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.telephone && <p className="text-red-600 text-xs">{errors.telephone}</p>}
                </div>
                <div>
                  <label className="block mb-0.5 font-medium text-xs">Date de naissance *</label>
                  <input
                    type="date"
                    name="datenaiss"
                    value={formData.datenaiss}
                    onChange={handleInputChange}
                    className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.datenaiss && <p className="text-red-600 text-xs">{errors.datenaiss}</p>}
                </div>
              </div>

              <div>
                <label className="block mb-0.5 font-medium text-xs">Adresse *</label>
                <textarea
                  name="adresse"
                  rows="1"
                  value={formData.adresse}
                  onChange={handleInputChange}
                  className="w-full border rounded px-2 py-0.5 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                {errors.adresse && <p className="text-red-600 text-xs">{errors.adresse}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="relative">
                  <label className="block mb-0.5 font-medium text-xs">Mot de passe *</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="motpass"
                    value={formData.motpass}
                    onChange={handleInputChange}
                    className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    className="absolute right-1 top-5 text-gray-500 text-xs hover:text-gray-700"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                  {errors.motpass && <p className="text-red-600 text-xs">{errors.motpass}</p>}
                </div>
                <div className="relative">
                  <label className="block mb-0.5 font-medium text-xs">Confirmation *</label>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="motpass_confirmation"
                    value={formData.motpass_confirmation}
                    onChange={handleInputChange}
                    className="w-full border rounded px-2 h-7 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    className="absolute right-1 top-5 text-gray-500 text-xs hover:text-gray-700"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? "🙈" : "👁️"}
                  </button>
                  {errors.motpass_confirmation && <p className="text-red-600 text-xs">{errors.motpass_confirmation}</p>}
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm rounded-md shadow-lg hover:from-blue-700 hover:to-purple-700 transition duration-200 transform hover:scale-[1.02]"
              >
                Créer mon compte
              </button>

              <p className="mt-3 text-center text-xs text-gray-600">
                Déjà un compte ?{" "}
                <a href="/connexion" className="text-blue-600 hover:underline font-medium">
                  Se connecter
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
