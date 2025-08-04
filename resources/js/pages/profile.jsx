// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const UserProfile = () => {
//   const [user, setUser] = useState(null);
//   const [erreur, setErreur] = useState('');

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const token = localStorage.getItem('token'); // récupère le token JWT
//         const response = await axios.get('http://127.0.0.1:8000/api/me', {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setUser(response.data.user);
//       } catch (error) {
//         console.error(error);
//         setErreur("Erreur lors de la récupération de l'utilisateur.");
//       }
//     };

//     fetchUser();
//   }, []);


//   if (erreur) return <div>{erreur}</div>;

//   return (
//     <div>
//       <h2>Profil utilisateur</h2>
//       {user ? (
//        <ul>
//   <li><strong>ID :</strong> {user.id}</li>
//   <li><strong>Nom :</strong> {user.nom}</li>
//   <li><strong>Prénom :</strong> {user.prenom}</li>
//   <li><strong>Email :</strong> {user.email}</li>
//   <li><strong>Profil :</strong> {user.profil}</li>
// </ul>

//       ) : (
//         <p>Chargement...</p>
//       )}
//     </div>
//   );
// };

// export default UserProfile;

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [sessionId, setSessionId] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token'); // récupère le token JWT
        const response = await axios.get('http://127.0.0.1:8000/api/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,  // Important si tu veux envoyer les cookies
        });
        setUser(response.data.user);
        setSessionId(response.data.session_id); // stocke session_id
      } catch (error) {
        console.error(error);
        setErreur("Erreur lors de la récupération de l'utilisateur.");
      }
    };

    fetchUser();
  }, []);

  if (erreur) return <div>{erreur}</div>;

  return (
    <div>
      <h2>Profil utilisateur</h2>
      {user ? (
        <ul>
          <li><strong>ID :</strong> {user.id}</li>
          <li><strong>Nom :</strong> {user.nom}</li>
          <li><strong>Prénom :</strong> {user.prenom}</li>
          <li><strong>Email :</strong> {user.email}</li>
          <li><strong>Profil :</strong> {user.profil}</li>
          <li><strong>Session ID :</strong> {sessionId}</li>  {/* Affichage session_id */}
        </ul>
      ) : (
        <p>Chargement...</p>
      )}
    </div>
  );
};

export default UserProfile;
