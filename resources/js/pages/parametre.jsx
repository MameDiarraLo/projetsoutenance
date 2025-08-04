
"use client"

import { useEffect, useState } from "react"
import axios from "axios"

export default function Parametre() {
  const [infos, setInfos] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    telephone: "",
    email: "",
    datenaiss: "",
    profil: "",
  })

  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState("")
  const [passwordForm, setPasswordForm] = useState({
    ancien_password: "",
    nouveau_password: "",
    nouveau_password_confirmation: "",
  })
  const [passwordMessage, setPasswordMessage] = useState("")
  const [showPasswordForm, setShowPasswordForm] = useState(false)

  useEffect(() => {
    const fetchInfos = async () => {
      try {
        const token = localStorage.getItem("token")
        const res = await axios.get("http://127.0.0.1:8000/api/utilisateur/infos", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setInfos(res.data)
      } catch (err) {
        console.error("Erreur lors du chargement des infos:", err)
      }
    }
    fetchInfos()
  }, [])

  const handleChange = (e) => {
    setInfos({ ...infos, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token")
      await axios.put("http://127.0.0.1:8000/api/utilisateur/update-infos", infos, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setMessage("Informations mises à jour !")
      setEditing(false)
    } catch (err) {
      setMessage("Erreur lors de la mise à jour.")
    }
  }

  const handlePasswordChange = (e) => {
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value })
  }

  const handlePasswordSubmit = async () => {
    try {
      const token = localStorage.getItem("token")
      await axios.put("http://127.0.0.1:8000/api/utilisateur/update-password", passwordForm, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setPasswordMessage("Mot de passe changé avec succès !")
      setPasswordForm({
        ancien_password: "",
        nouveau_password: "",
        nouveau_password_confirmation: "",
      })
      setShowPasswordForm(false)
    } catch (err) {
      setPasswordMessage("Erreur : mot de passe incorrect ou autre.")
    }
  }

  const fieldLabels = {
    nom: "Nom",
    prenom: "Prénom",
    adresse: "Adresse",
    telephone: "Téléphone",
    email: "Email",
    datenaiss: "Date de naissance",
    profil: "Profil",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        {/* <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-3">
            <span className="text-lg text-white">⚙️</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Paramètres du compte</h1>
          <p className="text-gray-600 text-sm">Gérez vos informations personnelles et votre sécurité</p>
        </div> */}

        {/* Section unique - Informations personnelles et sécurité */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg">👤</span>
              <h2 className="text-lg font-semibold text-white">Informations personnelles et sécurité</h2>
            </div>
          </div>

          <div className="p-4">
            {/* Formulaire de modification des informations */}
            {editing ? (
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  {Object.keys(fieldLabels).map((field) => (
                    <div key={field} className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">{fieldLabels[field]}</label>
                      <input
                        type={
                          field === "datenaiss"
                            ? "date"
                            : field === "email"
                              ? "email"
                              : field === "telephone"
                                ? "tel"
                                : "text"
                        }
                        name={field}
                        value={infos[field] || ""}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white text-sm"
                        placeholder={`Entrez votre ${fieldLabels[field].toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-gray-200">
                  <button
                    onClick={handleSave}
                    className="flex-1 sm:flex-none px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-md text-sm"
                  >
                    ✅ Enregistrer
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="flex-1 sm:flex-none px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-all duration-200 text-sm"
                  >
                    ❌ Annuler
                  </button>
                </div>
              </div>
            ) : showPasswordForm ? (
              /* Formulaire de modification du mot de passe */
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Ancien mot de passe</label>
                    <input
                      type="password"
                      name="ancien_password"
                      placeholder="Entrez votre ancien mot de passe"
                      value={passwordForm.ancien_password}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
                    <input
                      type="password"
                      name="nouveau_password"
                      placeholder="Entrez votre nouveau mot de passe"
                      value={passwordForm.nouveau_password}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Confirmer le nouveau mot de passe</label>
                    <input
                      type="password"
                      name="nouveau_password_confirmation"
                      placeholder="Confirmez votre nouveau mot de passe"
                      value={passwordForm.nouveau_password_confirmation}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white text-sm"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-gray-200">
                  <button
                    onClick={handlePasswordSubmit}
                    className="flex-1 sm:flex-none px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-md text-sm"
                  >
                    ✅ Valider le changement
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordForm(false)
                      setPasswordForm({
                        ancien_password: "",
                        nouveau_password: "",
                        nouveau_password_confirmation: "",
                      })
                      setPasswordMessage("")
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-all duration-200 text-sm"
                  >
                    ❌ Annuler
                  </button>
                </div>
              </div>
            ) : (
              /* Affichage des informations avec les deux boutons */
              <div className="space-y-3">
                <div className="grid gap-3 md:grid-cols-2">
                  {Object.keys(fieldLabels).map((field) => (
                    <div key={field} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <dt className="text-xs font-medium text-gray-600 mb-1">{fieldLabels[field]}</dt>
                      <dd className="text-gray-900 font-medium text-sm">
                        {infos[field] || <span className="text-gray-400 italic">Non renseigné</span>}
                      </dd>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center gap-4">
                      <button
                        onClick={() => setEditing(true)}
                        className="px-4 py-2 flex-1 sm:flex-none bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-md text-sm"
                      >
                        ✏️ Modifier les informations
                      </button>
                      <button
                        onClick={() => setShowPasswordForm(true)}
                        className="px-4 py-2 flex-1 sm:flex-none bg-gradient-to-r from-purple-500 to-pink-600 text-white font-medium rounded-lg hover:from-purple-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-md text-sm"
                      >
                        🔑 Modifier le mot de passe
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* Messages de confirmation */}
            {message && (
              <div
                className={`mt-3 p-3 rounded-lg border text-sm ${message.includes("Erreur")
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-green-50 border-green-200 text-green-700"
                  }`}
              >
                <div className="flex items-center space-x-2">
                  <span>{message.includes("Erreur") ? "❌" : "✅"}</span>
                  <span className="font-medium">{message}</span>
                </div>
              </div>
            )}

            {passwordMessage && (
              <div
                className={`mt-3 p-3 rounded-lg border text-sm ${passwordMessage.includes("Erreur")
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-green-50 border-green-200 text-green-700"
                  }`}
              >
                <div className="flex items-center space-x-2">
                  <span>{passwordMessage.includes("Erreur") ? "❌" : "✅"}</span>
                  <span className="font-medium">{passwordMessage}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
