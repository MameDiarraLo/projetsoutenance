

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const EditCours = ({ coursId, onBack }) => {
//   const [form, setForm] = useState({
//     // matiere: "",
//     nom: "",
//   });
//   const [fichier, setFichier] = useState(null); // Nouveau fichier PDF
//   const [loading, setLoading] = useState(true);
//   const [erreur, setErreur] = useState(null);

//   useEffect(() => {
//     const fetchCours = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await axios.get(`http://127.0.0.1:8000/api/cours/${coursId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setForm({
//           // matiere: res.data.matiere || "",
//           nom: res.data.nom || "",
//         });
//       } catch (error) {
//         setErreur("Erreur lors du chargement du cours");
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCours();
//   }, [coursId]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e) => {
//     setFichier(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const token = localStorage.getItem("token");

//     const formData = new FormData();
//     formData.append("matiere", form.matiere);
//     formData.append("nom", form.nom);
//     if (fichier) {
//       formData.append("chemin", fichier); // le nom du champ DOIT être "chemin"
//     }

//     try {
//       await axios.post(
//         `http://127.0.0.1:8000/api/cours/${coursId}?_method=PUT`, // simule un PUT
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       alert("Cours mis à jour !");
//       onBack();
//     } catch (error) {
//       console.error("Erreur mise à jour", error.response?.data || error);
//       setErreur("Erreur lors de la mise à jour");
//     }
//   };

//   if (loading) return <p>Chargement...</p>;
//   if (erreur) return <p className="text-red-500">{erreur}</p>;

//   return (
//     <div className="p-8 max-w-xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4">Modifier le cours</h2>
//       <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">

//         <div>
//           <label>Nom du fichier</label>
//           <input
//             type="text"
//             name="nom"
//             value={form.nom}
//             onChange={handleChange}
//             className="w-full border p-2 rounded"
//           />
//         </div>
//         <div>
//           <label>Remplacer le fichier PDF</label>
//           <input
//             type="file"
//             accept=".pdf"
//             onChange={handleFileChange}
//             className="w-full border p-2 rounded"
//           />
//         </div>
//         <div className="flex space-x-4 mt-4">
//           <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
//             Enregistrer
//           </button>
//           <button type="button" onClick={onBack} className="bg-gray-300 px-4 py-2 rounded">
//             Annuler
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default EditCours;



import React, { useEffect, useState } from "react";
import axios from "axios";

const EditCours = ({ coursId, onBack }) => {
  const [form, setForm] = useState({
    nom: "",
  });
  const [fichier, setFichier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const fetchCours = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://127.0.0.1:8000/api/cours/${coursId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setForm({
          nom: res.data.nom || "",
        });
      } catch (error) {
        setErreur("Erreur lors du chargement du cours");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCours();
  }, [coursId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFichier(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("nom", form.nom);
    if (fichier) {
      formData.append("chemin", fichier);
    }

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/cours/${coursId}?_method=PUT`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Cours mis à jour !");
      onBack();
    } catch (error) {
      console.error("Erreur mise à jour", error.response?.data || error);
      setErreur("Erreur lors de la mise à jour");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <p className="text-blue-700 text-xl font-semibold">Chargement...</p>
      </div>
    );

  if (erreur)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-red-50 to-red-100">
        <p className="text-red-600 text-lg font-semibold">{erreur}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="bg-white rounded-xl shadow-lg p-10 w-full max-w-3xl"
      >
        <h2 className="text-3xl font-extrabold mb-8 text-center text-indigo-700">
          Modifier le cours
        </h2>

        <div className="mb-6">
          <label
            htmlFor="nom"
            className="block text-gray-700 font-semibold mb-2 select-none"
          >
            Nom du fichier
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            className="w-full border border-indigo-300 rounded-md px-4 py-3 placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            placeholder="Entrez le nom du cours"
            required
          />
        </div>

        <div className="mb-8">
          <label
            htmlFor="fichier"
            className="block text-gray-700 font-semibold mb-2 select-none"
          >
            Remplacer le fichier PDF
          </label>
          <input
            type="file"
            id="fichier"
            accept=".pdf"
            onChange={handleFileChange}
            className="w-full border border-indigo-300 rounded-md px-4 py-2 cursor-pointer text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>

        <div className="flex justify-center space-x-6">
          <button
            type="button"
            onClick={onBack}
            className="px-8 py-3 rounded-md bg-gray-300 text-gray-700 font-semibold hover:bg-gray-400 transition focus:outline-none focus:ring-4 focus:ring-gray-300"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-8 py-3 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition focus:outline-none focus:ring-4 focus:ring-indigo-400"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCours;
