export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        {/* Logo / Nom */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold text-white">ChimieLab 3ème</h2>
          <p className="text-sm text-gray-400">Apprentissage interactif de la chimie</p>
        </div>

        {/* Navigation */}
        <nav className="flex space-x-6 mb-4 md:mb-0">
          <a href="/" className="hover:text-gray-200 transition">Accueil</a>
          <a href="/apropos" className="hover:text-gray-200 transition">À propos</a>
          <a href="/message" className="hover:text-gray-200 transition">Donnez_votre_avis</a>
          <a href="/simulations" className="hover:text-gray-200 transition">Simulations</a>
        </nav>
      </div>

      {/* Copyright personnalisé */}
      <div className="mt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ChimieLab 3ème – Réalisé par Mame Diarra & Aissatiou. Tous droits réservés.
      </div>
    </footer>
  );
}
