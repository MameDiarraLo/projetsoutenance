
// // export default RegisterForm;
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Inscription() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [successMessage, setSuccessMessage] = useState("");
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
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrors({});
//     setSuccessMessage("");

//     // Validation simple
//     const newErrors = {};
//     if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
//     if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
//     if (!formData.email.trim()) newErrors.email = "L'email est requis";
//     if (!formData.profil) newErrors.profil = "Le profil est requis";
//     if (formData.motpass.length < 6) newErrors.motpass = "Mot de passe trop court";
//     if (formData.motpass !== formData.motpass_confirmation) {
//       newErrors.motpass_confirmation = "Les mots de passe ne correspondent pas";
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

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
//         } else if (profil === "prof") {
//           navigate("/profeseurpage");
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
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
//       <div className="w-full max-w-2xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-2xl p-8">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4">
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
//           {/* Nom / Prénom */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block mb-1 text-sm font-medium">Nom *</label>
//               <input
//                 type="text"
//                 name="nom"
//                 value={formData.nom}
//                 onChange={handleInputChange}
//                 className="w-full border rounded px-3 h-10"
//               />
//               {errors.nom && <p className="text-red-600 text-sm">{errors.nom}</p>}
//             </div>
//             <div>
//               <label className="block mb-1 text-sm font-medium">Prénom *</label>
//               <input
//                 type="text"
//                 name="prenom"
//                 value={formData.prenom}
//                 onChange={handleInputChange}
//                 className="w-full border rounded px-3 h-10"
//               />
//               {errors.prenom && <p className="text-red-600 text-sm">{errors.prenom}</p>}
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">Email *</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               className="w-full border rounded px-3 h-10"
//             />
//             {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
//           </div>

//           {/* Téléphone / Naissance */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block mb-1 text-sm font-medium">Téléphone</label>
//               <input
//                 type="tel"
//                 name="telephone"
//                 value={formData.telephone}
//                 onChange={handleInputChange}
//                 className="w-full border rounded px-3 h-10"
//               />
//             </div>
//             <div>
//               <label className="block mb-1 text-sm font-medium">Date de naissance</label>
//               <input
//                 type="date"
//                 name="datenaiss"
//                 value={formData.datenaiss}
//                 onChange={handleInputChange}
//                 className="w-full border rounded px-3 h-10"
//               />
//             </div>
//           </div>

//           {/* Adresse */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">Adresse</label>
//             <textarea
//               name="adresse"
//               rows="2"
//               value={formData.adresse}
//               onChange={handleInputChange}
//               className="w-full border rounded px-3 py-2"
//             />
//           </div>

//           {/* Profil */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">Profil *</label>
//             <select
//               name="profil"
//               value={formData.profil}
//               onChange={handleInputChange}
//               className="w-full border rounded px-3 h-10"
//               required
//             >
//               <option value="">-- Sélectionnez --</option>
//               <option value="eleve">Élève</option>
//               <option value="prof">Professeur</option>
//               <option value="admin">Administrateur</option>
//             </select>
//             {errors.profil && <p className="text-red-600 text-sm">{errors.profil}</p>}
//           </div>

//           {/* Mots de passe */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="relative">
//               <label className="block mb-1 text-sm font-medium">Mot de passe *</label>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="motpass"
//                 value={formData.motpass}
//                 onChange={handleInputChange}
//                 className="w-full border rounded px-3 h-10"
//                 required
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-8 text-gray-500"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? "🙈" : "👁️"}
//               </button>
//               {errors.motpass && <p className="text-red-600 text-sm">{errors.motpass}</p>}
//             </div>

//             <div className="relative">
//               <label className="block mb-1 text-sm font-medium">Confirmation *</label>
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="motpass_confirmation"
//                 value={formData.motpass_confirmation}
//                 onChange={handleInputChange}
//                 className="w-full border rounded px-3 h-10"
//                 required
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-8 text-gray-500"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//               >
//                 {showConfirmPassword ? "🙈" : "👁️"}
//               </button>
//               {errors.motpass_confirmation && <p className="text-red-600 text-sm">{errors.motpass_confirmation}</p>}
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg rounded-md shadow-lg hover:from-blue-700 hover:to-purple-700 transition"
//           >
//             Créer mon compte
//           </button>

//           <p className="mt-6 text-center text-sm text-gray-600">
//             Déjà un compte ?{" "}
//             <a href="/connexion" className="text-blue-600 hover:underline">
//               Se connecter
//             </a>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      {/* Cadre réduit en largeur et padding */}
      <div className="w-full max-w-xl bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-2xl p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="white"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="w-7 h-7"
            >
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14v7" />
              <path d="M21 9v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5" />
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Créer un compte
          </h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Rejoignez notre plateforme éducative
          </p>
          {errors.general && <p className="text-red-600 font-semibold mt-3">{errors.general}</p>}
          {successMessage && <p className="text-green-600 font-semibold mt-3">{successMessage}</p>}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nom / Prénom */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Nom *</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-9"
              />
              {errors.nom && <p className="text-red-600 text-xs">{errors.nom}</p>}
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Prénom *</label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-9"
              />
              {errors.prenom && <p className="text-red-600 text-xs">{errors.prenom}</p>}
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
              className="w-full border rounded px-3 h-9"
            />
            {errors.email && <p className="text-red-600 text-xs">{errors.email}</p>}
          </div>

          {/* Téléphone / Naissance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Téléphone</label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-9"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Date de naissance</label>
              <input
                type="date"
                name="datenaiss"
                value={formData.datenaiss}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-9"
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
              className="w-full border rounded px-3 py-1.5 text-sm"
            />
          </div>

          {/* Profil (juste élève et admin) */}
          <div>
            <label className="block mb-1 text-sm font-medium">Profil *</label>
            <select
              name="profil"
              value={formData.profil}
              onChange={handleInputChange}
              className="w-full border rounded px-3 h-9"
              required
            >
              <option value="">-- Sélectionnez --</option>
              <option value="eleve">Élève</option>
              <option value="admin">Administrateur</option>
            </select>
            {errors.profil && <p className="text-red-600 text-xs">{errors.profil}</p>}
          </div>

          {/* Mots de passe */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <label className="block mb-1 text-sm font-medium">Mot de passe *</label>
              <input
                type={showPassword ? "text" : "password"}
                name="motpass"
                value={formData.motpass}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-9"
                required
              />
              <button
                type="button"
                className="absolute right-2 top-7 text-gray-500 text-sm"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
              {errors.motpass && <p className="text-red-600 text-xs">{errors.motpass}</p>}
            </div>

            <div className="relative">
              <label className="block mb-1 text-sm font-medium">Confirmation *</label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="motpass_confirmation"
                value={formData.motpass_confirmation}
                onChange={handleInputChange}
                className="w-full border rounded px-3 h-9"
                required
              />
              <button
                type="button"
                className="absolute right-2 top-7 text-gray-500 text-sm"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
              {errors.motpass_confirmation && <p className="text-red-600 text-xs">{errors.motpass_confirmation}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-base rounded-md shadow-lg hover:from-blue-700 hover:to-purple-700 transition"
          >
            Créer mon compte
          </button>

          <p className="mt-5 text-center text-sm text-gray-600">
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
