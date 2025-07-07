

// import React, { useState } from "react"
// import { useNavigate } from "react-router-dom"


// export default function Inscription() {
//     const navigate = useNavigate(); // ✅ cette ligne manquait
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
//     profil: "",
//   })

//   const handleInputChange = (e) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }

// //   const handleSubmit = async (e) => {
// //     e.preventDefault()
// //     setErrors({})
// //     setSuccessMessage("")

// //     // Exemple de validation simple côté client
// //     const newErrors = {}
// //     if (!formData.nom.trim()) newErrors.nom = "Le nom est requis"
// //     if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis"
// //     if (!formData.email.trim()) newErrors.email = "L'email est requis"
// //     else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide"
// //     if (!formData.profil) newErrors.profil = "Le profil est requis"
// //     if (formData.motpass.length < 6) newErrors.motpass = "Mot de passe trop court"
// //     if (formData.motpass !== formData.motpass_confirmation) newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas"

// //     if (Object.keys(newErrors).length > 0) {
// //       setErrors(newErrors)
// //       return
// //     }

  
   
// //     try {
// //   const response = await fetch("/api/register", {
// //     method: "POST",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(formData),
// //   })

// //   const data = await response.json()

// //   if (!response.ok) {
// //     setErrors(data.errors || { general: data.message || "Erreur inconnue" })
// //   } else {
// //     setSuccessMessage("Inscription réussie !")
// //     setFormData({
// //       nom: "",
// //       prenom: "",
// //       adresse: "",
// //       telephone: "",
// //       email: "",
// //       datenaiss: "",
// //       motpass: "",
// //       motpass_confirmation: "",
// //       profil: "",
// //     })
// //     setTimeout(() => {
// //       navigate("/connexion")
// //     }, 2000)
// //   }
// // } catch {
// //   setErrors({ general: "Erreur réseau, veuillez réessayer." })
// // }

// //   }
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setErrors({});
//   setSuccessMessage("");

//   // Validation simple côté client
//   const newErrors = {};
//   if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
//   if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
//   if (!formData.email.trim()) newErrors.email = "L'email est requis";
//   else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide";
//   if (!formData.profil) newErrors.profil = "Le profil est requis";
//   if (formData.motpass.length < 6) newErrors.motpass = "Mot de passe trop court";
//   if (formData.motpass !== formData.motpass_confirmation) newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas";

//   if (Object.keys(newErrors).length > 0) {
//     setErrors(newErrors);
//     return;
//   }

//   try {
//     // Obligatoire si tu utilises Sanctum
//     await fetch("/sanctum/csrf-cookie", {
//       credentials: "include",
//     });

//     const response = await fetch("/api/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include", // pour les cookies Laravel
//       body: JSON.stringify(formData),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       setErrors(data.errors || { general: data.message || "Erreur inconnue" });
//     } else {
//       // ✅ Utilisateur connecté automatiquement => on sauvegarde les infos
//       localStorage.setItem("user", JSON.stringify(data.user));

//       // ✅ Redirection selon le profil
//       const profil = data.user.profil;
//       if (profil === "eleve") {
//         navigate("/acceuiluser");
//       } else if (profil === "prof") {
//         navigate("/profeseurpage");
//       } else if (profil === "admin") {
//         navigate("/adminpage");
//       } else {
//         navigate("/");
//       }
//     }
//   } catch {
//     setErrors({ general: "Erreur réseau, veuillez réessayer." });
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
//       <div className="w-full max-w-2xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-2xl p-8">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4">
//             {/* Simple SVG graduation cap icon */}
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               stroke="white"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//               className="w-8 h-8"
//             >
//               <path d="M12 14l9-5-9-5-9 5 9 5z" />
//               <path d="M12 14v7" />
//               <path d="M21 9v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5" />
//             </svg>
//           </div>
//           <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//             Créer un compte
//           </h1>
//           <p className="text-gray-600 mt-1">Rejoignez notre plateforme éducative</p>
//           {errors.general && <p className="text-red-600 font-semibold mt-3">{errors.general}</p>}
//           {successMessage && <p className="text-green-600 font-semibold mt-3">{successMessage}</p>}
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Nom et prénom */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label htmlFor="nom" className="block mb-2 font-medium text-gray-700">
//                 Nom *
//               </label>
//               <input
//                 id="nom"
//                 name="nom"
//                 type="text"
//                 placeholder="Votre nom"
//                 value={formData.nom}
//                 onChange={handleInputChange}
//                 className={`w-full h-12 px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                   errors.nom ? "border-red-500" : "border-gray-300"
//                 }`}
//                 required
//               />
//               {errors.nom && <p className="text-red-600 text-sm mt-1">{errors.nom}</p>}
//             </div>

//             <div>
//               <label htmlFor="prenom" className="block mb-2 font-medium text-gray-700">
//                 Prénom *
//               </label>
//               <input
//                 id="prenom"
//                 name="prenom"
//                 type="text"
//                 placeholder="Votre prénom"
//                 value={formData.prenom}
//                 onChange={handleInputChange}
//                 className={`w-full h-12 px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                   errors.prenom ? "border-red-500" : "border-gray-300"
//                 }`}
//                 required
//               />
//               {errors.prenom && <p className="text-red-600 text-sm mt-1">{errors.prenom}</p>}
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <label htmlFor="email" className="block mb-2 font-medium text-gray-700">
//               Email *
//             </label>
//             <input
//               id="email"
//               name="email"
//               type="email"
//               placeholder="votre.email@exemple.com"
//               value={formData.email}
//               onChange={handleInputChange}
//               className={`w-full h-12 px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 errors.email ? "border-red-500" : "border-gray-300"
//               }`}
//               required
//             />
//             {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
//           </div>

//           {/* Téléphone et date de naissance */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label htmlFor="telephone" className="block mb-2 font-medium text-gray-700">
//                 Téléphone
//               </label>
//               <input
//                 id="telephone"
//                 name="telephone"
//                 type="tel"
//                 placeholder="+221 "
//                 value={formData.telephone}
//                 onChange={handleInputChange}
//                 className={`w-full h-12 px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                   errors.telephone ? "border-red-500" : "border-gray-300"
//                 }`}
//               />
//               {errors.telephone && <p className="text-red-600 text-sm mt-1">{errors.telephone}</p>}
//             </div>

//             <div>
//               <label htmlFor="datenaiss" className="block mb-2 font-medium text-gray-700">
//                 Date de naissance
//               </label>
//               <input
//                 id="datenaiss"
//                 name="datenaiss"
//                 type="date"
//                 value={formData.datenaiss}
//                 onChange={handleInputChange}
//                 className={`w-full h-12 px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                   errors.datenaiss ? "border-red-500" : "border-gray-300"
//                 }`}
//               />
//               {errors.datenaiss && <p className="text-red-600 text-sm mt-1">{errors.datenaiss}</p>}
//             </div>
//           </div>

//           {/* Adresse */}
//           <div>
//             <label htmlFor="adresse" className="block mb-2 font-medium text-gray-700">
//               Adresse
//             </label>
//             <textarea
//               id="adresse"
//               name="adresse"
//               placeholder="Votre adresse complète"
//               value={formData.adresse}
//               onChange={handleInputChange}
//               rows={3}
//               className={`w-full px-4 py-2 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 errors.adresse ? "border-red-500" : "border-gray-300"
//               }`}
//             ></textarea>
//             {errors.adresse && <p className="text-red-600 text-sm mt-1">{errors.adresse}</p>}
//           </div>

//           {/* Profil */}
//           <div>
//             <label htmlFor="profil" className="block mb-2 font-medium text-gray-700">
//               Profil *
//             </label>
//             <select
//               id="profil"
//               name="profil"
//               value={formData.profil}
//               onChange={handleInputChange}
//               className={`w-full h-12 px-4 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 errors.profil ? "border-red-500" : "border-gray-300"
//               }`}
//               required
//             >
//               <option value="" disabled>
//                 Sélectionnez votre profil
//               </option>
//               <option value="eleve">Élève</option>
//               <option value="prof">Professeur</option>
//             </select>
//             {errors.profil && <p className="text-red-600 text-sm mt-1">{errors.profil}</p>}
//           </div>

//           {/* Mot de passe et confirmation */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="relative">
//               <label htmlFor="motpass" className="block mb-2 font-medium text-gray-700">
//                 Mot de passe *
//               </label>
//               <input
//                 id="motpass"
//                 name="motpass"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Minimum 6 caractères"
//                 value={formData.motpass}
//                 onChange={handleInputChange}
//                 minLength={6}
//                 className={`w-full h-12 px-4 pr-12 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                   errors.motpass ? "border-red-500" : "border-gray-300"
//                 }`}
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
//                 tabIndex={-1}
//                 aria-label={showPassword ? "Cacher le mot de passe" : "Afficher le mot de passe"}
//               >
//                 {showPassword ? "🙈" : "👁️"}
//               </button>
//               {errors.motpass && <p className="text-red-600 text-sm mt-1">{errors.motpass}</p>}
//             </div>

//             <div className="relative">
//               <label htmlFor="motpass_confirmation" className="block mb-2 font-medium text-gray-700">
//                 Confirmer le mot de passe *
//               </label>
//               <input
//                 id="motpass_confirmation"
//                 name="motpass_confirmation"
//                 type={showConfirmPassword ? "text" : "password"}
//                 placeholder="Répétez votre mot de passe"
//                 value={formData.motpass_confirmation}
//                 onChange={handleInputChange}
//                 className={`w-full h-12 px-4 pr-12 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                   errors.motpass_confirmation ? "border-red-500" : "border-gray-300"
//                 }`}
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
//                 tabIndex={-1}
//                 aria-label={showConfirmPassword ? "Cacher le mot de passe" : "Afficher le mot de passe"}
//               >
//                 {showConfirmPassword ? "🙈" : "👁️"}
//               </button>
//               {errors.motpass_confirmation && <p className="text-red-600 text-sm mt-1">{errors.motpass_confirmation}</p>}
//             </div>
//           </div>

//           {/* Bouton submit */}
//           <button
//             type="submit"
//             className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg rounded-md shadow-lg hover:from-blue-700 hover:to-purple-700 transition"
//           >
//             Créer mon compte
//           </button>
//         </form>

//         <p className="mt-6 text-center text-gray-600 text-sm">
//           Déjà un compte ?{" "}
//           <a href="/connexion" className="text-blue-600 hover:underline">
//             Se connecter
//           </a>
//         </p>
//       </div>
//     </div>
//   )
// }



// RegisterForm.jsx sans forme 
// import React, { useState } from 'react';

// function RegisterForm() {
//   const [formData, setFormData] = useState({
//     nom: '',
//     prenom: '',
//     email: '',
//     motpass: '',
//     motpass_confirmation: '',
//     profil: 'eleve', // par défaut
//   });

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch('http://127.0.0.1:8000/api/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         localStorage.setItem('token', data.token); // stocke le token
//         alert('Inscription réussie');
//         window.location.href = getRedirectURL(data.user.profil);
//       } else {
//         alert(data.message || 'Erreur');
//       }
//     } catch (err) {
//       alert('Erreur réseau');
//       console.error(err);
//     }
//   };

//   const getRedirectURL = (profil) => {
//     if (profil === 'admin') return '/admin';
//     if (profil === 'prof') return '/prof';
//     return '/simulation';
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input name="nom" placeholder="Nom" onChange={handleChange} />
//       <input name="prenom" placeholder="Prénom" onChange={handleChange} />
//       <input name="email" placeholder="Email" type="email" onChange={handleChange} />
//       <input name="motpass" placeholder="Mot de passe" type="password" onChange={handleChange} />
//       <input name="motpass_confirmation" placeholder="Confirmer mot de passe" type="password" onChange={handleChange} />
//       <select name="profil" onChange={handleChange}>
//         <option value="eleve">Élève</option>
//         <option value="prof">Professeur</option>
//         <option value="admin">Administrateur</option>
//       </select>
//       <button type="submit">S'inscrire</button>
//     </form>
//   );
// }

// export default RegisterForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Inscription() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    telephone: "",
    email: "",
    datenaiss: "",
    motpass: "",
    motpass_confirmation: "",
    profil: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    // Validation simple
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
    if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
    if (!formData.email.trim()) newErrors.email = "L'email est requis";
    if (!formData.profil) newErrors.profil = "Le profil est requis";
    if (formData.motpass.length < 6) newErrors.motpass = "Mot de passe trop court";
    if (formData.motpass !== formData.motpass_confirmation) {
      newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || { general: data.message || "Erreur inconnue" });
      } else {
        setSuccessMessage("Inscription réussie !");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        const profil = data.user.profil;
        if (profil === "eleve") {
          navigate("/acceuiluser");
        } else if (profil === "prof") {
          navigate("/profeseurpage");
        } else if (profil === "admin") {
          navigate("/adminpage");
        } else {
          navigate("/");
        }
      }
    } catch (error) {
      setErrors({ general: "Erreur réseau, veuillez réessayer." });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="white"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="w-8 h-8"
            >
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14v7" />
              <path d="M21 9v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Créer un compte
          </h1>
          <p className="text-gray-600 mt-1">Rejoignez notre plateforme éducative</p>
          {errors.general && <p className="text-red-600 font-semibold mt-3">{errors.general}</p>}
          {successMessage && <p className="text-green-600 font-semibold mt-3">{successMessage}</p>}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nom / Prénom */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 text-sm font-medium">Nom *</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-10"
              />
              {errors.nom && <p className="text-red-600 text-sm">{errors.nom}</p>}
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Prénom *</label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-10"
              />
              {errors.prenom && <p className="text-red-600 text-sm">{errors.prenom}</p>}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border rounded px-3 h-10"
            />
            {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
          </div>

          {/* Téléphone / Naissance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 text-sm font-medium">Téléphone</label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-10"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Date de naissance</label>
              <input
                type="date"
                name="datenaiss"
                value={formData.datenaiss}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-10"
              />
            </div>
          </div>

          {/* Adresse */}
          <div>
            <label className="block mb-1 text-sm font-medium">Adresse</label>
            <textarea
              name="adresse"
              rows="2"
              value={formData.adresse}
              onChange={handleInputChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Profil */}
          <div>
            <label className="block mb-1 text-sm font-medium">Profil *</label>
            <select
              name="profil"
              value={formData.profil}
              onChange={handleInputChange}
              className="w-full border rounded px-3 h-10"
              required
            >
              <option value="">-- Sélectionnez --</option>
              <option value="eleve">Élève</option>
              <option value="prof">Professeur</option>
              <option value="admin">Administrateur</option>
            </select>
            {errors.profil && <p className="text-red-600 text-sm">{errors.profil}</p>}
          </div>

          {/* Mots de passe */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <label className="block mb-1 text-sm font-medium">Mot de passe *</label>
              <input
                type={showPassword ? "text" : "password"}
                name="motpass"
                value={formData.motpass}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-10"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-8 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
              {errors.motpass && <p className="text-red-600 text-sm">{errors.motpass}</p>}
            </div>

            <div className="relative">
              <label className="block mb-1 text-sm font-medium">Confirmation *</label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="motpass_confirmation"
                value={formData.motpass_confirmation}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-10"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-8 text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
              {errors.motpass_confirmation && <p className="text-red-600 text-sm">{errors.motpass_confirmation}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg rounded-md shadow-lg hover:from-blue-700 hover:to-purple-700 transition"
          >
            Créer mon compte
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Déjà un compte ?{" "}
            <a href="/connexion" className="text-blue-600 hover:underline">
              Se connecter
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
