import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AjouterSimulation() {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [zipFile, setZipFile] = useState(null);
  const [message, setMessage] = useState('');
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setUserId(user.id);
      } catch (err) {
        console.error("Erreur parsing user localStorage :", err);
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!titre.trim() || !zipFile || !userId) {
      setMessage('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const formData = new FormData();
    formData.append('titre', titre);
    formData.append('description', description);
    formData.append('zip', zipFile);
    formData.append('utilisateur_id', userId);

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:8000/api/simulations', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          
        },
        
      });
console.log("Envoi des données :", formData);

      setMessage('✅ Simulation ajoutée avec succès !');
      setTitre('');
      setDescription('');
      setZipFile(null);
   } catch (error) {
  if (error.response) {
    console.error("Erreur Laravel :", error.response.data);
    setMessage(`❌ ${error.response.data.message || 'Erreur Laravel.'}`);
  } else if (error.request) {
    console.error("Aucune réponse reçue du serveur :", error.request);
    setMessage("❌ Aucune réponse du serveur.");
  } else {
    console.error("Erreur pendant la requête :", error.message);
    setMessage("❌ Erreur inconnue : " + error.message);
  }
}

  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-4">Ajouter une simulation</h2>
      {message && <p className="mb-4 text-red-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Titre *</label>
          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded"
            rows={3}
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Fichier ZIP *</label>
          <input
            type="file"
            accept=".zip"
            onChange={(e) => setZipFile(e.target.files[0])}
            className="w-full"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          {loading ? 'Envoi...' : 'Ajouter la simulation'}
        </button>
      </form>
    </div>
  );
}
