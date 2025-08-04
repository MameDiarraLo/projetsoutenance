// import { useState, useEffect } from "react";
// import axios from "axios";

// function UpdateUtilisateur({ userToEdit, onBack }) {
//     const [form, setForm] = useState({
//         nom: "",
//         prenom: "",
//         email: "",
//         adresse: "",
//         telephone: "",
//         datenaiss: "",
//         profil: "",
//     });

//     useEffect(() => {
//         if (userToEdit) {
//             setForm({
//                 nom: userToEdit.nom || "",
//                 prenom: userToEdit.prenom || "",
//                 email: userToEdit.email || "",
//                 adresse: userToEdit.adresse || "",
//                 telephone: userToEdit.telephone || "",
//                 datenaiss: userToEdit.datenaiss || "",
//                 profil: userToEdit.profil || "",
//             });
//         }
//     }, [userToEdit]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setForm((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleUpdate = async () => {
//         try {
//             const token = localStorage.getItem("token");
//             await axios.put(`http://127.0.0.1:8000/api/admin/utilisateurs/${userToEdit.id}`, form, {
//                 headers: { Authorization: `Bearer ${token}` },
//             });
//             alert("Utilisateur mis à jour avec succès !");
//             onBack(); // Retour à la liste
//         } catch (error) {
//             console.error("Erreur update:", error);
//             alert("Échec de la mise à jour !");
//         }
//     };

//     return (
//         <div className="p-8 max-w-2xl mx-auto bg-white shadow-md rounded-lg mt-10">
//             <h2 className="text-2xl font-bold mb-6 text-gray-800">Modifier un utilisateur</h2>
//             <div className="space-y-4">
//                 <input
//                     name="nom"
//                     value={form.nom}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                     placeholder="Nom"
//                 />
//                 <input
//                     name="prenom"
//                     value={form.prenom}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                     placeholder="Prénom"
//                 />
//                 <input
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                     placeholder="Email"
//                 />
//                 <input
//                     name="adresse"
//                     value={form.adresse}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                     placeholder="Adresse"
//                 />
//                 <input
//                     name="telephone"
//                     value={form.telephone}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                     placeholder="Téléphone"
//                 />
//                 <input
//                     type="date"
//                     name="datenaiss"
//                     value={form.datenaiss}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                 />
//                 <select
//                     name="profil"
//                     value={form.profil}
//                     onChange={handleChange}
//                     className="w-full p-2 border rounded"
//                 >
//                     <option value="">Choisir un profil</option>
//                     <option value="admin">Administrateur</option>
//                     <option value="prof">Professeur</option>
//                     <option value="eleve">Élève</option>
//                 </select>
//             </div>

//             <div className="mt-6 flex justify-between">
//                 <button
//                     onClick={onBack}
//                     className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
//                 >
//                     Retour
//                 </button>
//                 <button
//                     onClick={handleUpdate}
//                     className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//                 >
//                     Sauvegarder
//                 </button>
//             </div>
//         </div>
//     );
// }

// export default UpdateUtilisateur;

import { useState, useEffect } from "react";
import axios from "axios";

function UpdateUtilisateur({ userToEdit, onBack }) {
    const [form, setForm] = useState({
        nom: "",
        prenom: "",
        email: "",
        adresse: "",
        telephone: "",
        datenaiss: "",
        profil: "",
    });

    useEffect(() => {
        if (userToEdit) {
            setForm({
                nom: userToEdit.nom || "",
                prenom: userToEdit.prenom || "",
                email: userToEdit.email || "",
                adresse: userToEdit.adresse || "",
                telephone: userToEdit.telephone || "",
                datenaiss: userToEdit.datenaiss || "",
                profil: userToEdit.profil || "",
            });
        }
    }, [userToEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async () => {
        try {
            const token = localStorage.getItem("token");
            await axios.put(
                `http://127.0.0.1:8000/api/admin/utilisateurs/${userToEdit.id}`,
                form,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            alert("Utilisateur mis à jour avec succès !");
            onBack(); // Retour à la liste
        } catch (error) {
            console.error("Erreur update:", error);
            alert("Échec de la mise à jour !");
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-12 p-8 bg-white rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">
                Modifier un utilisateur
            </h2>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleUpdate();
                }}
                className="grid grid-cols-1 gap-6"
            >
                {[
                    { label: "Nom", name: "nom", type: "text", placeholder: "Nom" },
                    { label: "Prénom", name: "prenom", type: "text", placeholder: "Prénom" },
                    { label: "Email", name: "email", type: "email", placeholder: "Email" },
                    { label: "Adresse", name: "adresse", type: "text", placeholder: "Adresse" },
                    { label: "Téléphone", name: "telephone", type: "tel", placeholder: "Téléphone" },
                    { label: "Date de naissance", name: "datenaiss", type: "date", placeholder: "" },
                ].map(({ label, name, type, placeholder }) => (
                    <div key={name} className="flex flex-col">
                        <label
                            htmlFor={name}
                            className="mb-1 font-medium text-gray-700 select-none"
                        >
                            {label}
                        </label>
                        <input
                            id={name}
                            name={name}
                            type={type}
                            value={form[name]}
                            placeholder={placeholder}
                            onChange={handleChange}
                            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            required={name !== "adresse"} // Adresse peut être optionnelle
                        />
                    </div>
                ))}

                <div className="flex flex-col">
                    <label
                        htmlFor="profil"
                        className="mb-1 font-medium text-gray-700 select-none"
                    >
                        Profil
                    </label>
                    <select
                        id="profil"
                        name="profil"
                        value={form.profil}
                        onChange={handleChange}
                        className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        required
                    >
                        <option value="" disabled>
                            Choisir un profil
                        </option>
                        <option value="admin">Administrateur</option>
                        <option value="prof">Professeur</option>
                        <option value="eleve">Élève</option>
                    </select>
                </div>

                <div className="flex justify-between mt-8">
                    <button
                        type="button"
                        onClick={onBack}
                        className="px-6 py-3 rounded-md bg-gray-300 text-gray-700 hover:bg-gray-400 transition focus:outline-none focus:ring-4 focus:ring-gray-300"
                    >
                        Retour
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition focus:outline-none focus:ring-4 focus:ring-blue-300"
                    >
                        Sauvegarder
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UpdateUtilisateur;
