import React, { useState } from "react";

export default function AjouterCours() {
  const [matiere, setMatiere] = useState("");
  const [nom, setNom] = useState("");
  const [fichier, setFichier] = useState(null);
  const [message, setMessage] = useState("");
  const [erreurs, setErreurs] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setErreurs({});

    if (!fichier) {
      setErreurs({ fichier: "Veuillez choisir un fichier PDF." });
      return;
    }

    const formData = new FormData();
    formData.append("matiere", matiere);
    formData.append("nom", nom);
    formData.append("fichier", fichier);

    const token = localStorage.getItem("token"); // Récupération du token JWT

    try {
      const response = await fetch("/api/courspdf", {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`, // Envoi du token dans le header
          // Ne pas définir Content-Type, fetch gère ça automatiquement avec FormData
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMessage(data.message);
        setMatiere("");
        setNom("");
        setFichier(null);
      } else if (response.status === 422) {
        const data = await response.json();
        setErreurs(data.errors || {});
      } else if (response.status === 409) {
        const data = await response.json();
        setErreurs({ fichier: data.message });
      } else if (response.status === 401) {
        setMessage("Utilisateur non authentifié. Veuillez vous reconnecter.");
      } else {
        setMessage("Erreur inattendue, réessayez.");
      }
  } catch (error) {
  if (error.response) {
    // erreur côté serveur avec message
    const data = await error.response.json();
    setMessage(data.message || "Erreur serveur inconnue.");
  } else {
    setMessage("Erreur réseau, vérifiez votre connexion.");
  }
}

  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center">Ajouter un cours PDF</h2>

        {message && (
          <div className="mb-4 text-green-600 font-medium text-center">{message}</div>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-5">
          <div>
            <label htmlFor="matiere" className="block mb-1 font-medium text-gray-700">
              Matière
            </label>
            <input
              type="text"
              id="matiere"
              value={matiere}
              onChange={(e) => setMatiere(e.target.value)}
              required
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                erreurs.matiere ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Exemple : Physique"
            />
            {erreurs.matiere && (
              <p className="mt-1 text-red-600 text-sm">{erreurs.matiere[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="nom" className="block mb-1 font-medium text-gray-700">
              Nom du cours
            </label>
            <input
              type="text"
              id="nom"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                erreurs.nom ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Exemple : Chapitre 1 - Introduction"
            />
            {erreurs.nom && (
              <p className="mt-1 text-red-600 text-sm">{erreurs.nom[0]}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="fichier"
              className="block mb-1 font-medium text-gray-700"
            >
              Fichier PDF
            </label>
            <input
              type="file"
              id="fichier"
              accept="application/pdf"
              onChange={(e) => setFichier(e.target.files[0])}
              required
              className={`w-full text-gray-700 ${
                erreurs.fichier ? "border-red-500" : ""
              }`}
            />
            {erreurs.fichier && (
              <p className="mt-1 text-red-600 text-sm">{erreurs.fichier}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
          >
            Ajouter
          </button>
        </form>
      </div>
    </div>
  );
}
