

"use client"

import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { BookOpen, Shield, Target, Users, Lightbulb, Award, Microscope, ChevronRight } from "lucide-react"

export default function Apropos() {
  const [commentaires, setCommentaires] = useState([])
  const navigate = useNavigate()

  const handleCommencer = () => {
    const token = localStorage.getItem("token")
    if (token) {
      navigate("/simulations")
    } else {
      navigate("/connexion")
    }
  }
  const handleContact = () => {
    const token = localStorage.getItem("token")
    if (token) {
      navigate("/message")
    } else {
      navigate("/connexion")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-sans text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg">
              <Microscope className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">ChimieLab</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
            >
              Accueil
            </Link>
            <Link
              to="/simulations"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
            >
              Expériences
            </Link>
            <Link to="/apropos" className="text-blue-600 font-bold text-lg">
              À propos
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center px-4 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-5 py-2 text-sm font-semibold bg-blue-200 text-blue-800 rounded-full mb-6 shadow-sm">
            Éducation Innovante
          </div>
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Découvrez l'univers de <span className="text-blue-600">ChimieLab</span>
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            Une plateforme interactive pour apprendre, expérimenter et réussir en sciences depuis chez soi, avec des
            outils modernes et intuitifs.
          </p>
          <div className="flex justify-center gap-6 flex-col sm:flex-row">
            <button
              onClick={handleCommencer}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full inline-flex items-center justify-center text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Commencer l'aventure <ChevronRight className="ml-2 h-5 w-5" />
            </button>

            <button
              onClick={handleContact}
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full inline-flex items-center justify-center text-lg font-semibold hover:bg-blue-50 transition-all duration-300"
            >
              Nous contacter
            </button>

          </div>
        </div>
      </section>

      {/* C’est quoi ChimiLab */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-blue-50 rounded-3xl p-10 shadow-xl border border-blue-100">
            <h3 className="text-4xl font-bold text-gray-900 mb-8 text-center">C’est quoi ChimieLab ?</h3>
            <p className="text-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                ChimieLab est une application web qui sert de{" "}
                <strong className="text-blue-700">laboratoire virtuel de chimie</strong>, spécialement conçue pour les
                élèves de <strong className="text-blue-700">classe de 3ème</strong>.
              </p>
              <p>
                Elle propose des <strong className="text-blue-700">simulations interactives</strong> basées sur les
                différentes parties du programme officiel de chimie. Chaque expérience est accompagnée de{" "}
                <strong className="text-blue-700">quiz pédagogiques</strong> permettant aux élèves de tester leur
                compréhension en temps réel.
              </p>
              <p>
                La plateforme inclut également des <strong className="text-blue-700">résumés de cours</strong>, des
                rappels essentiels, et de nombreuses fonctionnalités innovantes pour rendre l’apprentissage{" "}
                <strong className="text-blue-700">plus engageant, moderne et accessible</strong>, grâce aux{" "}
                <strong className="text-blue-700">nouvelles technologies</strong>.
              </p>
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-gradient-to-br from-white to-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
            <h3 className="text-4xl font-bold text-gray-900 mb-8 text-center">Notre mission</h3>
            <p className="text-xl text-gray-700 mb-10 text-center max-w-3xl mx-auto">
              Offrir à chaque élève un environnement d’apprentissage stimulant, interactif et sécurisé pour renforcer sa
              compréhension scientifique et éveiller sa curiosité.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <Target className="text-blue-600 h-12 w-12 mb-4" />
                <h4 className="font-bold text-xl mb-2 text-gray-900">Accessibilité</h4>
                <p className="text-gray-700">
                  Accessible 24h/24 sur web, pour apprendre à votre rythme, où que vous soyez.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <Shield className="text-blue-600 h-12 w-12 mb-4" />
                <h4 className="font-bold text-xl mb-2 text-gray-900">Sécurité</h4>
                <p className="text-gray-700">
                  Sans produits chimiques, sans risques, mais avec les bons réflexes scientifiques et une approche
                  pédagogique sûre.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-blue-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <BookOpen className="text-blue-600 h-12 w-12 mb-4" />
                <h4 className="font-bold text-xl mb-2 text-gray-900">Valeurs éducatives</h4>
                <p className="text-gray-700">
                  Favoriser l’autonomie, la curiosité et la rigueur scientifique à travers des activités engageantes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir ? */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold text-gray-900 mb-12">Pourquoi nous choisir ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100">
              <Lightbulb className="text-blue-600 h-10 w-10 mb-5" />
              <h4 className="text-2xl font-bold mb-3 text-gray-900">Apprentissage actif</h4>
              <p className="text-base text-gray-700">
                Des expériences à réaliser, pas juste à regarder. Plongez au cœur de la chimie avec des simulations
                interactives.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100">
              <Award className="text-blue-600 h-10 w-10 mb-5" />
              <h4 className="text-2xl font-bold mb-3 text-gray-900">Suivi des compétences</h4>
              <p className="text-base text-gray-700">
                Suivi détaillé des progrès, des notes et des réussites pour une meilleure compréhension de votre
                parcours.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100">
              <Users className="text-blue-600 h-10 w-10 mb-5" />
              <h4 className="text-2xl font-bold mb-3 text-gray-900">Pensé pour les élèves</h4>
              <p className="text-base text-gray-700">
                Simple à utiliser, même pour les débutants. Une interface intuitive pour une expérience d'apprentissage
                fluide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Activités Récentes</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {[
              { img: "/images/v1.jpg" },
              { img: "/images/s.jpg" },
              { img: "/images/v2.jpg" },
            ].map((person, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-4 transition duration-300 hover:shadow-2xl transform hover:scale-105"
              >
                <img
                  src={person.img || "/placeholder.svg"}
                  alt={`Membre ${index + 1}`}
                  className="w-full h-[350px] object-cover rounded-xl mb-4 border border-gray-200"
                />
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Final */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-gray-900 mb-6">Prêt à faire un pas vers la science ?</h3>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            Explore nos expériences interactives ou contacte-nous pour découvrir comment ChimieLab peut enrichir
            l'apprentissage dans ton établissement.
          </p>
          <div className="flex justify-center gap-6 flex-col sm:flex-row">
            <Link
              to="/simulations"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Voir les simulations
            </Link>
            <Link
              to="/message"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-all duration-300"
            >
              Nous écrire
            </Link>
          </div>
        </div>
      </section>


    </div>
  )
}
