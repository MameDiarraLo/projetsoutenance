import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", motpass: "" });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ general: data.message || "Erreur d’authentification" });
      } else {
        setSuccessMessage("Connexion réussie !");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        const profil = data.user.profil;
        if (profil === "eleve") navigate("/acceuiluser");
        else if (profil === "admin") navigate("/adminpage");
        else navigate("/");
      }
    } catch (error) {
      console.error("Erreur:", error);
      setErrors({ general: "Erreur réseau, veuillez réessayer." });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
      {/* Cadre blanc contenant image + formulaire */}
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Cadre image */}
        <div className="flex items-center justify-center p-4 bg-blue-100">
          <div className="w-full h-full flex items-center justify-center">
            <img
              src="/images/ac.jpg" // ou ton lien d'image externe
              alt="Élève"
              className="object-cover rounded-lg w-full h-80 md:h-full"
            />
          </div>
        </div>

        {/* Cadre formulaire */}
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-blue-700 text-center mb-2">Connexion</h2>
          <p className="text-gray-600 text-center mb-6">Accédez à votre espace personnel</p>

          {errors.general && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">
              {errors.general}
            </div>
          )}
          {successMessage && (
            <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-center">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="votre.email@exemple.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-12 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="motpass" className="block text-sm font-medium text-gray-700 mb-1">
                Mot de passe *
              </label>
              <input
                type="password"
                name="motpass"
                id="motpass"
                placeholder="••••••••"
                value={formData.motpass}
                onChange={handleChange}
                className="w-full h-12 px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-md hover:from-blue-700 hover:to-purple-700 transition"
            >
              Se connecter
            </button>

            <p className="text-sm text-center text-gray-600 mt-4">
              Pas encore de compte ?{" "}
              <a href="/inscription" className="text-blue-600 hover:underline">
                Créer un compte
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
