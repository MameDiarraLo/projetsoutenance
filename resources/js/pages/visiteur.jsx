// src/hooks/useTrackVisitor.js
import { useEffect } from 'react';
import axios from 'axios';

const useTrackVisitor = (route) => {
    useEffect(() => {
        axios.post('http://localhost:8000/api/visiteurs/track', {
            route: route,
        }, {
            withCredentials: true
        })
            .catch((error) => {
                console.error("Erreur lors du tracking visiteur :", error);
            });
    }, [route]);
};

export default useTrackVisitor;
