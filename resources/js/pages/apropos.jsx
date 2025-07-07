import { Link } from "react-router-dom"
import { BookOpen, Shield, Target, Users, Lightbulb, Award, Globe, Microscope, ChevronRight } from "lucide-react"

export default function Apropos() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Microscope className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">VirtuLab 3ème</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600">Accueil</Link>
            <Link to="/simulations" className="text-gray-600 hover:text-blue-600">Expériences</Link>
            <Link to="/apropos" className="text-blue-600 font-semibold">À propos</Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600">Contact</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full mb-4">Éducation Innovante</div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">À propos de VirtuLab 3ème</h2>
          <p className="text-lg text-gray-600 mb-8">Une plateforme interactive pour expérimenter les sciences sans danger, à distance, à tout moment.</p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <Link to="/simulations" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-flex items-center">
              Découvrir nos expériences <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50">Demander une démo</button>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Notre mission</h3>
            <p className="text-lg text-gray-600 mb-6">Offrir à tous les élèves un accès facile et sûr à un laboratoire scientifique virtuel conforme au programme.</p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Target className="text-blue-600 mt-1" />
                <div>
                  <h4 className="font-semibold">Accessibilité</h4>
                  <p className="text-gray-600">Disponible 24h/24 sur tous vos appareils</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="text-blue-600 mt-1" />
                <div>
                  <h4 className="font-semibold">Sécurité</h4>
                  <p className="text-gray-600">Sans danger pour les élèves</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="text-blue-600 mt-1" />
                <div>
                  <h4 className="font-semibold">Conformité</h4>
                  <p className="text-gray-600">Respect total du programme scolaire de 3ème</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/placeholder.svg"
              alt="Illustration élève"
              className="rounded-lg shadow-lg w-full max-w-md"
            />
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white px-4 py-3 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm">de satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-8">VirtuLab en chiffres</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-4xl font-bold">15 000+</div>
              <div className="text-blue-200">Élèves actifs</div>
            </div>
            <div>
              <div className="text-4xl font-bold">800+</div>
              <div className="text-blue-200">Établissements</div>
            </div>
            <div>
              <div className="text-4xl font-bold">50+</div>
              <div className="text-blue-200">Expériences</div>
            </div>
            <div>
              <div className="text-4xl font-bold">98%</div>
              <div className="text-blue-200">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Rejoignez la révolution scientifique</h3>
          <p className="text-gray-600 mb-8">Commencez gratuitement ou contactez notre équipe pour une démo personnalisée.</p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">Commencer</button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50">Nous contacter</button>
          </div>
        </div>
      </section>
    </div>
  )
}
