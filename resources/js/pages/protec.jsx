// ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/connexion" />;
    }

    // on vérifie le bon profil (admin, eleve, etc.)
    if (!allowedRoles.includes(user.profil)) {
        return <Navigate to="/connexion" />; // ou vers "/acceuiluser"
    }

    return children;
};

export default ProtectedRoute;
