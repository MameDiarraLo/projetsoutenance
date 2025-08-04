
"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import CountUp from "react-countup"
import ListeUtilisateurs from "../pages/allUser"
import FormUser from "../pages/fromAjouUser"
import ListeSimulations from "../pages/allsimulation"
import FormSimul from "../pages/SimulationForm"
import Courform from "../pages/formajoutcourspdf"
import Allcours from "../pages/allcours"
import EditCours from "../pages/updatecours"
import Updatecours from "../pages/updatecours"
import { useNavigate } from "react-router-dom"
import { Doughnut } from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip as ChartTooltip, Legend as ChartLegend } from "chart.js"
ChartJS.register(ArcElement, ChartTooltip, ChartLegend)
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"

const COLORS = ["#8B5CF6", "#06B6D4", "#10B981", "#F59E0B", "#EF4444", "#EC4899"]

const DiagrammeEnLigne = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await axios.get("http://127.0.0.1:8000/api/favoris-stats", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setData(response.data)
      } catch (err) {
        setError("Erreur lors du chargement du graphique.")
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading)
    return (
      <div className="flex items-center justify-center h-80">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  if (error)
    return (
      <div className="flex items-center justify-center h-80">
        <p className="text-red-500 bg-red-50 px-4 py-2 rounded-lg">{error}</p>
      </div>
    )
  if (data.length === 0)
    return (
      <div className="flex items-center justify-center h-80">
        <p className="text-gray-500 bg-gray-50 px-4 py-2 rounded-lg">Aucune donnée à afficher.</p>
      </div>
    )

  return (
    <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 rounded-2xl p-6 shadow-xl border border-purple-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800 flex items-center">
          <div className="w-3 h-3 bg-purple-600 rounded-full mr-3"></div>
          Statistiques des Favoris
        </h3>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }} barGap={10} barCategoryGap="20%">
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity={1} />
              <stop offset="50%" stopColor="#A78BFA" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#C4B5FD" stopOpacity={0.8} />
            </linearGradient>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#8B5CF6" floodOpacity="0.3" />
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
          <XAxis
            dataKey="nom"
            tick={{ fontSize: 12, fill: "#374151", fontWeight: 600 }}
            interval={0}
            angle={-35}
            textAnchor="end"
            height={70}
            axisLine={{ stroke: "#D1D5DB", strokeWidth: 2 }}
            tickLine={{ stroke: "#9CA3AF" }}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "#374151", fontWeight: 600 }}
            axisLine={{ stroke: "#D1D5DB", strokeWidth: 2 }}
            tickLine={{ stroke: "#9CA3AF" }}
            label={{
              value: "Nombre de favoris",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle", fill: "#6B7280", fontWeight: 700, fontSize: 14 },
            }}
          />
          <Tooltip
            content={({ active, payload, label }) =>
              active && payload && payload.length ? (
                <div className="bg-white border-2 border-purple-200 rounded-xl shadow-2xl px-4 py-3 text-sm">
                  <p className="font-bold text-gray-800 mb-1">{label}</p>
                  <p className="text-purple-600 font-semibold flex items-center">
                    <span className="w-3 h-3 bg-purple-600 rounded-full mr-2"></span>
                    Favoris : {payload[0].value}
                  </p>
                </div>
              ) : null
            }
          />
          <Bar dataKey="nombre" fill="url(#barGradient)" radius={[8, 8, 0, 0]} barSize={45} filter="url(#shadow)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

const DiagrammeCirculaire = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await axios.get("http://127.0.0.1:8000/api/chapitres-telechargements", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setData(response.data)
      } catch (err) {
        setError("Erreur lors du chargement du graphique.")
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading)
    return (
      <div className="flex items-center justify-center h-80">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
      </div>
    )
  if (error)
    return (
      <div className="flex items-center justify-center h-80">
        <p className="text-red-500 bg-red-50 px-4 py-2 rounded-lg">{error}</p>
      </div>
    )
  if (data.length === 0)
    return (
      <div className="flex items-center justify-center h-80">
        <p className="text-gray-500 bg-gray-50 px-4 py-2 rounded-lg">Aucune donnée à afficher.</p>
      </div>
    )

  return (
    <div className="bg-gradient-to-br from-cyan-50 via-white to-teal-50 rounded-2xl p-6 shadow-xl border border-cyan-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800 flex items-center">
          <div className="w-3 h-3 bg-cyan-600 rounded-full mr-3"></div>
          Nombre de téléchargement par chapitres
        </h3>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <defs>
            {COLORS.map((color, index) => (
              <linearGradient key={index} id={`pieGradient${index}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={1} />
                <stop offset="100%" stopColor={color} stopOpacity={0.7} />
              </linearGradient>
            ))}
          </defs>
          <Pie
            data={data}
            dataKey="nombre"
            nameKey="nom"
            cx="50%"
            cy="50%"
            outerRadius={120}
            innerRadius={40}
            paddingAngle={2}
            label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
          // labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={`url(#pieGradient${index % COLORS.length})`}
                stroke="#ffffff"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) =>
              active && payload && payload.length ? (
                <div className="bg-white border-2 border-cyan-200 rounded-xl shadow-2xl px-4 py-3">
                  <p className="font-bold text-gray-800">{payload[0].name}</p>
                  <p className="text-cyan-600 font-semibold">Nombre: {payload[0].value}</p>
                </div>
              ) : null
            }
          />
          <Legend
            verticalAlign="bottom"
            height={50}
            wrapperStyle={{
              paddingTop: "20px",
              fontSize: "14px",
              fontWeight: "600",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

const DonutStat = () => {
  const [chartData, setChartData] = useState(null)
  const [error, setError] = useState("")
  const routeGroups = {
    "Acide-Base": ["/unitysimulation"],
    "Propriétés chimiques des métaux": ["/simulmetaux"],
    Hydrocarbures: ["/chapitrecarbure/experiencehydorcabure"],
    "Solution Aqueuse": ["/chapitreAqueuse/simulsolution"],
  }
  const themeColors = [
    "#4091c7ff", // Violet
    "#e76e1dff", // Cyan
    "#17bb1cff", // Emerald
    "#d82f8cff", // Amber
  ]

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await axios.get("http://localhost:8000/api/visiteurs/count-by-route", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const data = response.data
        const chapterCounts = {
          "Acide-Base": 0,
          "Propriétés chimiques des métaux": 0,
          Hydrocarbures: 0,
          "Solution Aqueuse": 0,
        }
        data.forEach((item) => {
          const route = item.route
          for (const [chapter, routes] of Object.entries(routeGroups)) {
            if (routes.includes(route)) {
              chapterCounts[chapter] += item.total_visits
            }
          }
        })
        const labels = Object.keys(chapterCounts)
        const visits = Object.values(chapterCounts)
        setChartData({
          labels,
          datasets: [
            {
              label: "Nombre de visites",
              data: visits,
              backgroundColor: themeColors,
              borderColor: "#ffffff",
              borderWidth: 3,
              hoverBorderWidth: 4,
              hoverBorderColor: "#ffffff",
            },
          ],
        })
      } catch (err) {
        setError("Erreur lors du chargement des données.")
        console.error(err)
      }
    }
    fetchVisits()
  }, [])

  if (error)
    return (
      <div className="flex items-center justify-center h-80">
        <p className="text-red-500 bg-red-50 px-4 py-2 rounded-lg">{error}</p>
      </div>
    )
  if (!chartData)
    return (
      <div className="flex items-center justify-center h-80">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    )

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-white to-green-50 rounded-2xl p-8 shadow-xl border border-emerald-100 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center">
          <div className="w-4 h-4 bg-emerald-600 rounded-full mr-3"></div>
          Nombre de visite par Simulations
        </h3>
      </div>
      <div className="relative" style={{ height: "400px" }}>
        <Doughnut
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            cutout: "60%",
            plugins: {
              legend: {
                position: "right",
                align: "center",
                labels: {
                  color: "#374151",
                  font: {
                    size: 14,
                    weight: "600",
                  },
                  boxWidth: 20,
                  boxHeight: 20,
                  padding: 20,
                  usePointStyle: true,
                  pointStyle: "circle",
                },
              },
              tooltip: {
                backgroundColor: "#ffffff",
                titleColor: "#1F2937",
                bodyColor: "#6B7280",
                borderColor: "#E5E7EB",
                borderWidth: 2,
                cornerRadius: 12,
                displayColors: true,
                callbacks: {
                  label: (context) => {
                    const label = context.label || ""
                    const value = context.raw
                    const total = context.dataset.data.reduce((a, b) => a + b, 0)
                    const percentage = ((value / total) * 100).toFixed(1)
                    return `${label} : ${value} visite(s) (${percentage}%)`
                  },
                },
              },
            },
            animation: {
              animateRotate: true,
              animateScale: true,
              duration: 2000,
            },
            elements: {
              arc: {
                borderWidth: 3,
                hoverBorderWidth: 4,
              },
            },
          }}
        />
        {/* Centre du donut avec statistiques */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800">
              {chartData.datasets[0].data.reduce((a, b) => a + b, 0)}
            </div>
            <div className="text-sm text-gray-600 font-medium">Total</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const AdminDashboard = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard")
  const [userToEdit, setUserToEdit] = useState(null)
  const [coursToEdit, setCoursToEdit] = useState(null)
  const [showUserSubmenu, setShowUserSubmenu] = useState(false)
  const [showSimulationSubmenu, setShowSimulationSubmenu] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const [showCourseSubmenu, setShowCourseSubmenu] = useState(false)
  const user = JSON.parse(localStorage.getItem("user"))
  const userInitials = user && user.prenom && user.nom ? (user.prenom[0] + user.nom[0]).toUpperCase() : ""
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const token = localStorage.getItem("token")
    axios
      .get("/api/admin/commentaires", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setNotifications(res.data)
        console.log("Notifications reçues :", res.data)
      })
      .catch((err) => console.error("Erreur fetch notifications :", err))
    axios
      .get("/api/admin/commentaires/count", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUnreadCount(res.data.non_lus)
        console.log("Unread count :", res.data.non_lus)
      })
      .catch((err) => console.error("Erreur fetch count:", err))
  }, [])

  const markCommentAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token")
      await axios.patch(`/api/admin/commentaires/${id}/lu`, null, {
        headers: { Authorization: `Bearer ${token}` },
      })
      // Mettre à jour localement la notif marquée comme lue
      setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, lu: true } : notif)))
      setUnreadCount((count) => count - 1)
    } catch (error) {
      console.error("Erreur lors du marquage comme lu:", error)
    }
  }

  const markAllCommentsAsRead = async () => {
    try {
      const token = localStorage.getItem("token")
      await axios.patch("/api/admin/commentaires/lu/tout", null, {
        headers: { Authorization: `Bearer ${token}` },
      })
      // Mettre à jour localement tout en "lu"
      setNotifications((prev) => prev.map((notif) => ({ ...notif, lu: true })))
      setUnreadCount(0)
    } catch (error) {
      console.error("Erreur lors du marquage de tous comme lus:", error)
    }
  }

  const navigate = useNavigate()

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "📊",
      hasSubmenu: false,
    },
    {
      id: "users",
      label: "Gestion Utilisateur",
      icon: "👥",
      hasSubmenu: true,
      submenu: [
        { id: "users-list", label: "Liste Users", icon: "📋" },
        { id: "users-add", label: "Ajouter", icon: "➕" },
      ],
    },
    {
      id: "simulations",
      label: "Gestion Simulation",
      icon: "🧪",
      hasSubmenu: true,
      submenu: [
        { id: "simulations-list", label: "Lister", icon: "📝" },
        { id: "simulations-edit", label: "Ajouter", icon: "✏️" },
      ],
    },
    {
      id: "courses",
      label: "Gestion des Cours",
      icon: "📚",
      hasSubmenu: true,
      submenu: [
        { id: "courses-list", label: "Lister les cours", icon: "📋" },
        { id: "courses-add", label: "Ajouter un cours", icon: "➕" },
      ],
    },
    {
      id: "notifications",
      label: (
        <div className="flex items-center gap-2">
          🔔 Notifications
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{unreadCount}</span>
          )}
        </div>
      ),
      icon: "",
      hasSubmenu: false,
    },
    {
      id: "accueil",
      label: "🏠 Accueil",
      // icon: "🏠",
      hasSubmenu: false,
    },
  ]

  const [userCount, setUserCount] = useState(0)
  const [simulationCount, setSimulationCount] = useState(0)
  const [accueilCount, setAccueilCount] = useState(0)

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const token = localStorage.getItem("token")
        const [userRes, simulationRes] = await Promise.all([
          axios.get("http://127.0.0.1:8000/api/utilisateurs/count", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://127.0.0.1:8000/api/simulations", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ])
        setUserCount(userRes.data.count)
        setSimulationCount(simulationRes.data.length)
      } catch (error) {
        console.error("Erreur lors du chargement des données :", error)
      }
    }
    fetchCounts()
  }, [])

  useEffect(() => {
    const fetchAccueilVisits = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await axios.get("http://127.0.0.1:8000/api/visites-accueil", {
          headers: { Authorization: `Bearer ${token}` },
        })
        setAccueilCount(response.data.total)
      } catch (error) {
        console.error("Erreur lors du chargement des visites d'accueil :", error)
      }
    }
    fetchAccueilVisits()
  }, [])

  const handleMenuClick = (menuId) => {
    if (menuId === "users") {
      setShowUserSubmenu(!showUserSubmenu)
      setShowSimulationSubmenu(false)
      setShowCourseSubmenu(false)
      // Ne pas activer ce menu
    } else if (menuId === "simulations") {
      setShowSimulationSubmenu(!showSimulationSubmenu)
      setShowUserSubmenu(false)
      setShowCourseSubmenu(false)
      // Ne pas activer ce menu
    } else if (menuId === "courses") {
      setShowCourseSubmenu(!showCourseSubmenu)
      setShowUserSubmenu(false)
      setShowSimulationSubmenu(false)

    } else {

      setActiveMenu(menuId)
      setShowUserSubmenu(false)
      setShowSimulationSubmenu(false)
      setShowCourseSubmenu(false)
    }
  }

  const handleSubmenuClick = (submenuId) => {
    setActiveMenu(submenuId)
  }

  const renderContent = () => {
    switch (activeMenu) {
      case "dashboard":
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-8">
            {/* Header avec animation */}
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-gray-800 mb-4 animate-fade-in">Dashboard Administrateur</h1>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></div>
            </div>
            {/* Cartes statistiques améliorées */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <div className="group bg-gradient-to-br from-blue-500 to-blue-600 p-8 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-100 text-sm font-medium">Totals</div>
                  </div>
                </div>
                <h2 className="text-lg font-semibold mb-2 opacity-90">Utilisateurs Inscrits</h2>
                <p className="text-4xl font-bold mb-2">
                  <CountUp start={0} end={userCount} duration={2.5} separator=" " />
                </p>
                <div className="flex items-center text-blue-100 text-sm">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 01-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-emerald-500 to-emerald-600 p-8 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-100 text-sm font-medium">Disponibles</div>
                  </div>
                </div>
                <h2 className="text-lg font-semibold mb-2 opacity-90">Simulations Créées</h2>
                <p className="text-4xl font-bold mb-2">
                  <CountUp start={0} end={simulationCount} duration={2.5} separator=" " />
                </p>
                <div className="flex items-center text-emerald-100 text-sm">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-purple-500 to-purple-600 p-8 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                    </svg>
                  </div>
                  <div className="text-right">
                    <div className="text-purple-100 text-sm font-medium">Totals</div>
                  </div>
                </div>
                <h2 className="text-lg font-semibold mb-2 opacity-90">Visiteurs</h2>
                <div className="flex items-center text-purple-100 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                </div>
                <div className="mt-4 text-4xl font-extrabold text-white text-center">{accueilCount}</div>
              </div>
            </div>
            {/* Section des graphiques avec layout amélioré */}
            <div className="space-y-8">
              {/* Première ligne - 2 graphiques côte à côte */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="transform hover:scale-[1.02] transition-all duration-300">
                  <DiagrammeEnLigne />
                </div>
                <div className="transform hover:scale-[1.02] transition-all duration-300">
                  <DiagrammeCirculaire />
                </div>
              </div>
              {/* Deuxième ligne - Graphique donut centré */}
              <div className="flex justify-center">
                <div className="w-full max-w-5xl transform hover:scale-[1.02] transition-all duration-300">
                  <DonutStat />
                </div>
              </div>
            </div>
          </div>
        )
      case "users-list":
        return <ListeUtilisateurs setUserToEdit={setUserToEdit} setActiveMenu={setActiveMenu} />
      // case "updateuser":
      //   return <Parametre user={userToEdit} onBack={() => setActiveMenu("users-list")} />
      case "users-add":
        return <FormUser />
      case "simulations-list":
        return <ListeSimulations />
      case "simulations-edit":
        return <FormSimul />
      case "courses-list":
        return coursToEdit ? (
          <EditCours coursId={coursToEdit} onBack={() => setCoursToEdit(null)} />
        ) : (
          <Allcours onEditCours={(id) => setCoursToEdit(id)} />
        )
      case "courses-add":
        return <Courform />
      case "courses-edit":
        return <Updatecours coursId={coursToEdit} onBack={() => setActiveMenu("courses-list")} />
      case "accueil":
        navigate("/")
        return null
      case "notifications":
        return (
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4 flex justify-between items-center">
              Notifications
              {unreadCount > 0 && (
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  onClick={markAllCommentsAsRead}
                >
                  Tout marquer comme lu
                </button>
              )}
            </h2>
            {notifications.length === 0 ? (
              <p className="text-gray-500 italic">Aucune notification.</p>
            ) : (
              <ul className="space-y-2">
                {notifications.map((notif, index) => (
                  <li
                    key={notif.id}
                    className={`p-4 rounded shadow ${notif.lu ? "bg-gray-100" : "bg-blue-100 font-semibold"
                      } flex justify-between items-center`}
                  >
                    <div>
                      <p className="text-sm text-gray-700">
                        <span className="font-bold">{notif.utilisateur?.nom || "Inconnu"} :</span> {notif.message}
                      </p>
                      <p className="text-xs text-gray-500">{new Date(notif.created_at).toLocaleString()}</p>
                    </div>
                    {!notif.lu && (
                      <button
                        onClick={() => markCommentAsRead(notif.id)}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Marquer comme lu
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      default:
        return <div className="p-8">Contenu non trouvé</div>
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar améliorée */}
      <div className="w-72 bg-white shadow-2xl flex flex-col border-r border-gray-200">
        {/* Header avec gradient */}
        <div className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <h2 className="text-2xl font-bold flex items-center">
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
            Administrateur ChimieLab
          </h2>
          <p className="text-purple-100 text-sm mt-1">Tableau de bord</p>
        </div>
        {/* Menu Items avec animations */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <div key={item.id} className="group">
              <button
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all duration-200 ${activeMenu === item.id ||
                  (
                    item.hasSubmenu &&
                    ((item.id === "users" && showUserSubmenu) ||
                      (item.id === "simulations" && showSimulationSubmenu) ||
                      (item.id === "courses" && showCourseSubmenu))
                  )
                  ? "bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 shadow-md"
                  : "text-gray-700 hover:bg-gray-50 hover:shadow-sm"
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{item.icon}</span>
                  {/* Ici on remplace span par div */}
                  <div className="font-medium">{item.label}</div>
                </div>
                {item.hasSubmenu && (
                  <svg
                    className={`w-5 h-5 transition-transform duration-200 ${(item.id === "users" && showUserSubmenu) ||
                      (item.id === "simulations" && showSimulationSubmenu) ||
                      (item.id === "courses" && showCourseSubmenu)
                      ? "rotate-180"
                      : ""
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
              {/* Submenu avec animation */}
              {item.hasSubmenu && (
                <div
                  className={`ml-4 mt-2 space-y-1 transition-all duration-200 ${(item.id === "users" && showUserSubmenu) ||
                    (item.id === "simulations" && showSimulationSubmenu) ||
                    (item.id === "courses" && showCourseSubmenu)
                    ? "block opacity-100 max-h-96"
                    : "hidden opacity-0 max-h-0"
                    }`}
                >
                  {item.submenu?.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => handleSubmenuClick(subItem.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 text-left rounded-lg transition-all duration-200 ${activeMenu === subItem.id
                        ? "bg-purple-50 text-purple-600 shadow-sm"
                        : "text-gray-600 hover:bg-gray-50"
                        }`}
                    >
                      <span className="text-sm">{subItem.icon}</span>
                      <span className="text-sm font-medium">{subItem.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        {/* Profile Section améliorée */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200 focus:outline-none group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {userInitials}
            </div>
            <div className="flex-1 text-left">
              <p className="text-gray-800 font-semibold">
                {user?.prenom} {user?.nom}
              </p>
              <p className="text-gray-500 text-sm">Administrateur</p>
            </div>
            <svg
              className={`w-5 h-5 transition-transform duration-200 ${showProfileMenu ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showProfileMenu && (
            <div className="absolute bottom-20 left-4 right-4 bg-white shadow-2xl rounded-xl p-2 border border-gray-200 z-10 animate-fade-in">
              <button
                className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors duration-200 font-medium"
                onClick={() => {
                  localStorage.clear()
                  navigate("/")
                }}
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  <span>Se déconnecter</span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contenu principal et Footer */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-auto bg-gray-50">{renderContent()}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-blue-600 py-6 px-8 text-center shadow-inner border-t border-gray-200">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm">© {new Date().getFullYear()} ChimieLab 3ème – Réalisé par Mame Diarra & Aissatiou. Tous droits réservés..</p>
            <div className="flex space-x-6 text-sm">

            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

export default AdminDashboard
