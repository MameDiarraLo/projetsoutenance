import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        {/* Logo / Nom */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold text-white">VirtuLab 3ème</h2>
          <p className="text-sm text-gray-400">Apprentissage interactif de la chimie</p>
        </div>

        {/* Navigation */}
        <nav className="flex space-x-6 mb-4 md:mb-0">
        <a href="/" className="hover:text-gray-200 transition">Accueil</a>
        <a href="/apropos" className="hover:text-gray-200 transition">À propos</a>
        <a href="/contact" className="hover:text-gray-200 transition">Contact</a>
        <a href="/simulations" className="hover:text-gray-200 transition">Simulations</a>
        </nav>

        {/* Réseaux sociaux */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-white transition" aria-label="Facebook">
            <Facebook size={20} />
          </a>
          <a href="#" className="hover:text-white transition" aria-label="Twitter">
            <Twitter size={20} />
          </a>
          <a href="#" className="hover:text-white transition" aria-label="Instagram">
            <Instagram size={20} />
          </a>
          <a href="#" className="hover:text-white transition" aria-label="Linkedin">
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} VirtuLab 3ème. Tous droits réservés.
      </div>
    </footer>
  );
}
