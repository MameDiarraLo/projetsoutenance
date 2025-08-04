
// "use client"

// import { useState } from "react"
// import axios from "axios"

// const AjouterUtilisateur = ({ onSuccess }) => {
//     const [form, setForm] = useState({
//         nom: "",
//         prenom: "",
//         email: "",
//         motpass: "",
//         adresse: "",
//         telephone: "",
//         datenaiss: "",
//     })
//     const [loading, setLoading] = useState(false)
//     const [erreur, setErreur] = useState(null)
//     const [success, setSuccess] = useState(null)

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value })
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault()
//         setLoading(true)
//         setErreur(null)
//         setSuccess(null)
//         try {
//             const res = await axios.post("http://127.0.0.1:8000/api/registerAdmin", form)
//             setSuccess(res.data.message || "Utilisateur créé avec succès !")
//             if (onSuccess) onSuccess(res.data.user)
//             setForm({
//                 nom: "",
//                 prenom: "",
//                 email: "",
//                 motpass: "",
//                 adresse: "",
//                 telephone: "",
//                 datenaiss: "",
//             })
//         } catch (error) {
//             console.error(error)
//             if (error.response?.data?.errors) {
//                 const firstError = Object.values(error.response.data.errors)[0]
//                 setErreur(firstError[0])
//             } else if (error.response?.data?.message) {
//                 setErreur(error.response.data.message)
//             } else {
//                 setErreur("Une erreur est survenue lors de la création de l'utilisateur.")
//             }
//         } finally {
//             setLoading(false)
//         }
//     }

//     // Helper function to render an input field
//     const renderInputField = (type, name, placeholder, label, required = false, minLength = null) => (
//         <div>
//             <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
//                 {label}
//             </label>
//             <input
//                 type={type}
//                 id={name}
//                 name={name}
//                 placeholder={placeholder}
//                 value={form[name]}
//                 onChange={handleChange}
//                 required={required}
//                 minLength={minLength}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 ease-in-out bg-gray-50"
//             />
//         </div>
//     )

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6 sm:p-8 lg:p-12">
//             <div className="max-w-4xl w-full bg-white rounded-xl shadow-2xl p-8 sm:p-10 lg:p-12 border border-blue-200">
//                 <h2 className="text-4xl font-extrabold text-gray-800 mb-8 text-center leading-tight">
//                     Enregistrer un nouvel utilisateur
//                 </h2>

//                 {erreur && (
//                     <div
//                         className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6 shadow-sm"
//                         role="alert"
//                     >
//                         <strong className="font-bold">Erreur:</strong>
//                         <span className="block sm:inline"> {erreur}</span>
//                     </div>
//                 )}

//                 {success && (
//                     <div
//                         className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative mb-6 shadow-sm"
//                         role="alert"
//                     >
//                         <strong className="font-bold">Succès:</strong>
//                         <span className="block sm:inline"> {success}</span>
//                     </div>
//                 )}

//                 <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
//                     {renderInputField("text", "nom", "NOM", "Nom", true)}
//                     {renderInputField("text", "prenom", "Prénom", "Prénom", true)}
//                     {renderInputField("email", "email", "Email", "Email", true)}
//                     {renderInputField("password", "motpass", "Minimum 6 caractères", "Mot de passe", true, 6)}
//                     {renderInputField("text", "adresse", "adresse", "Adresse")}
//                     {renderInputField("tel", "telephone", "Téléphone", "Téléphone")}
//                     {renderInputField("date", "datenaiss", "Date de naissance", "Date de naissance")}

//                     <div className="md:col-span-2 mt-4">
//                         <button
//                             type="submit"
//                             disabled={loading}
//                             className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
//                         >
//                             {loading ? "Enregistrement en cours..." : "Ajouter l'utilisateur"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     )
// }

// export default AjouterUtilisateur

"use client"

import { useState } from "react"
import axios from "axios"

const AjouterUtilisateur = ({ onSuccess }) => {
    const [form, setForm] = useState({
        nom: "",
        prenom: "",
        email: "",
        motpass: "",
        adresse: "",
        telephone: "",
        datenaiss: "",
    })

    const [loading, setLoading] = useState(false)
    const [erreur, setErreur] = useState(null)
    const [success, setSuccess] = useState(null)
    const [fieldErrors, setFieldErrors] = useState({}) // Pour afficher erreurs sous chaque champ

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        setFieldErrors({ ...fieldErrors, [e.target.name]: null }) // Réinitialise l'erreur du champ modifié
    }

    const validateForm = () => {
        const errors = {}
        const regexNomPrenom = /^[A-Za-zÀ-ÿ\s\-]+$/u
        const regexTelephone = /^\d{9}$/ // 9 chiffres

        if (!form.nom.trim()) {
            errors.nom = "Le nom est requis"
        } else if (!regexNomPrenom.test(form.nom)) {
            errors.nom = "Le nom ne doit contenir que des lettres"
        }

        if (!form.prenom.trim()) {
            errors.prenom = "Le prénom est requis"
        } else if (!regexNomPrenom.test(form.prenom)) {
            errors.prenom = "Le prénom ne doit contenir que des lettres"
        }

        if (!form.email.trim()) {
            errors.email = "L'email est requis"
        }

        if (!form.motpass || form.motpass.length < 6) {
            errors.motpass = "Mot de passe trop court (6 caractères minimum)"
        }

        if (!form.adresse.trim()) {
            errors.adresse = "L'adresse est requise"
        }

        if (!form.telephone.trim()) {
            errors.telephone = "Le téléphone est requis"
        } else if (!regexTelephone.test(form.telephone)) {
            errors.telephone = "Le téléphone doit contenir exactement 9 chiffres"
        }

        if (!form.datenaiss.trim()) {
            errors.datenaiss = "La date de naissance est requise"
        }

        return errors
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErreur(null)
        setSuccess(null)

        const errors = validateForm()
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors)
            return
        }

        try {
            setLoading(true)
            const res = await axios.post("http://127.0.0.1:8000/api/registerAdmin", form)
            setSuccess(res.data.message || "Utilisateur créé avec succès !")
            setForm({
                nom: "",
                prenom: "",
                email: "",
                motpass: "",
                adresse: "",
                telephone: "",
                datenaiss: "",
            })
            setFieldErrors({})
            if (onSuccess) onSuccess(res.data.user)
        } catch (error) {
            if (error.response?.data?.errors) {
                const backendErrors = error.response.data.errors
                const fieldErrs = {}
                for (const key in backendErrors) {
                    fieldErrs[key] = backendErrors[key][0]
                }
                setFieldErrors(fieldErrs)
            } else if (error.response?.data?.message) {
                setErreur(error.response.data.message)
            } else {
                setErreur("Une erreur est survenue lors de la création de l'utilisateur.")
            }
        } finally {
            setLoading(false)
        }
    }

    const renderInputField = (type, name, placeholder, label) => (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                {label}
            </label>
            <input
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                value={form[name]}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 ease-in-out bg-gray-50 ${fieldErrors[name] ? "border-red-500" : "border-gray-300"
                    }`}
            />
            {fieldErrors[name] && <p className="text-red-600 text-xs mt-1">{fieldErrors[name]}</p>}
        </div>
    )

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6 sm:p-8 lg:p-12">
            <div className="max-w-4xl w-full bg-white rounded-xl shadow-2xl p-8 sm:p-10 lg:p-12 border border-blue-200">
                <h2 className="text-4xl font-extrabold text-gray-800 mb-8 text-center leading-tight">
                    Enregistrer un nouvel utilisateur
                </h2>

                {erreur && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 shadow-sm" role="alert">
                        <strong className="font-bold">Erreur: </strong>
                        <span className="block sm:inline">{erreur}</span>
                    </div>
                )}

                {success && (
                    <div
                        className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 shadow-sm"
                        role="alert"
                    >
                        <strong className="font-bold">Succès: </strong>
                        <span className="block sm:inline">{success}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {renderInputField("text", "nom", "NOM", "Nom")}
                    {renderInputField("text", "prenom", "Prénom", "Prénom")}
                    {renderInputField("email", "email", "Email", "Email")}
                    {renderInputField("password", "motpass", "Minimum 6 caractères", "Mot de passe")}
                    {renderInputField("text", "adresse", "Adresse", "Adresse")}
                    {renderInputField("tel", "telephone", "Téléphone", "Téléphone")}
                    {renderInputField("date", "datenaiss", "Date de naissance", "Date de naissance")}

                    <div className="md:col-span-2 mt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {loading ? "Enregistrement en cours..." : "Ajouter l'utilisateur"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AjouterUtilisateur
