

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FlaskConical, Target, Brain, BookOpen, Settings } from 'lucide-react';

export default function sideMetaux() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState(false);
  const [active, setActive] = React.useState('metaux');

  const navItems = [
    { title: "Résumé", icon: FlaskConical, key: "Propriétés chimiques des métaux usuels", path: "/chapitreMetaux" },
    { title: "Expérience interactive", icon: Target, key: "experience", path: "/chapitreMetaux/exeperiencemetuax" },
    { title: "Quiz", icon: Brain, key: "quiz", path: "/chapitreMetaux/quizMeatauxusuel" },
     { title: "Exercices", icon: BookOpen, key: "entrainement", path: "/coursacidebase" },
     { title: "Paramètres", icon: Settings, key: "parametres", path: "/parametres" },
  ];

  return (
    <aside className={`flex flex-col bg-gradient-to-b from-blue-600 to-purple-600 text-white transition-all duration-300 ease-in-out ${collapsed ? "w-16" : "w-64"} shadow-xl min-h-screen`}>

      {/* ENCORE PLUS DE HAUTEUR EN HAUT */}
      <div className="pt-20 pb-4 px-4 flex-shrink-0">
        {!collapsed && <h2 className="text-lg font-bold">Chapitre C3 : Propriétés chimiques des métaux usuels</h2>}
      </div>

      {/* AJOUT DE MARGIN-TOP SUR LA NAV */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-2 mt-10">
        {navItems.map(item => (
          <button
            key={item.key}
            onClick={() => {
              navigate(item.path);
              setActive(item.key);
            }}
            className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition ${
              active === item.key ? "bg-white/20 font-semibold" : "hover:bg-white/10"
            }`}
          >
            <item.icon className="w-5 h-5" />
            {!collapsed && <span>{item.title}</span>}
          </button>
        ))}
      </nav>

      <div className="p-2 border-t border-white/20 flex-shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center text-white hover:bg-white/10 p-2 rounded transition"
        >
          {collapsed ? ">>" : "<<"}
        </button>
      </div>
    </aside>
  );
}
