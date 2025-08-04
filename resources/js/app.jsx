import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layouts acidebase
import MainLayout from "./layout";

import LayoutAcideBase from "./layoutacidebase";
import ChapitreAcideBase from './pages/chpitreAB';
import QuizAcideBase from './pages/pagesdesquizAB';
import Experiences from './pages/pagesimutionsAB';
import CoursAciddebase from './pages/coursacidebase';
// layout metuac
import Layoutmetaux from "./layoutmetaux";
import ChapitreMetaux from './pages/chiptremetaux';
import Expmetaux from './pages/expMetaux';
import Quizmetaux from './pages/pagequizmetaux';
import Courmetaux from './pages/coursmetaux';

// laout aqueuse
import LayouAqueuse from "./layoutAqueuse";
import ChapitreAqueuse from "./pages/chpAqueuse";
import Solution from "./pages/simulAqueuse";
import QuizAqueuse from "./pages/pagequizAqueuse";
import CoursAqueuse from "./pages/coursAqueuese";
// layout carbure
import LayoutCarbure from "./layoutcarbure";
import Chapitrecarbure from "./pages/chapitreHydro";
import Quizcarbure from "./pages/pagequizcarbure";
import Courscarbure from './pages/courshydrocarbure';
// Pages
import Accueil from "./pages/acceuil";
import Simulation from "./pages/simulations";
import Apropos from "./pages/apropos";
import Explorer from "./pages/alldirectio";
import Inscription from "./pages/register";
import Login from "./pages/login";
import UnitySimulationPage from "./pages/unitysimulation";
import Simulmetaux from "./pages/simulmetaux";
import Adminpage from "./pages/adminacceuil";
import AcceuilUser from "./pages/accuilUser";
import ProfilUser from "./pages/profile";
import Ajouternotes from "./pages/ajoutnotes";
import ListeNoyes from "./pages/mesnotes";
import Parametre from "./pages/parametre";
import Testca from "./pages/testhydrocarbure";
import Formessage from "./pages/messageform"
import SimulCarbure from "./pages/testhydrocarbure";
// import UpdateUser from "./pages/updateUser";
// import Visites from "./pages/visiteur";
import ProtectedRoute from "./pages/protec";
import Upadatecours from "./pages/updatecours";


function App() {
  return (
    <>
      {/* Style global pour la barre de scroll */}
      <style>{`
        /* Scrollbar Chrome, Edge, Safari */
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: #f0f0f0;
        }
        ::-webkit-scrollbar-thumb {
          background-color: white;
          border-radius: 6px;
          border: 3px solid #f0f0f0;
        }

        /* Scrollbar Firefox */
        * {
          scrollbar-width: thin;
          scrollbar-color: white #f0f0f0;
        }
      `}</style>

      <Router>
        <Routes>
          {/* Pages avec Navbar/Footer */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Accueil />} />
            <Route path="/simulations" element={<Simulation />} />
            <Route path="/apropos" element={<Apropos />} />
            <Route path="/explorer" element={<Explorer />} />
            <Route
              path="/message"
              element={
                <ProtectedRoute allowedRoles={["eleve"]}>
                  <Formessage />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="/chapitreacidebase" element={<LayoutAcideBase />}>
            <Route index element={<ChapitreAcideBase />} />
            <Route path="quiz" element={<QuizAcideBase />} />
            <Route path="experience" element={<Experiences />} />
            <Route path="coursacidebase" element={<CoursAciddebase />} />
          </Route>

          {/* pour metaux */}
          <Route path="/chapitreMetaux" element={<Layoutmetaux />}>
            <Route index element={<ChapitreMetaux />} />
            <Route path="exeperiencemetuax" element={<Expmetaux />} />
            <Route path="quizMeatauxusuel" element={<Quizmetaux />} />
            <Route path="courmetaux" element={<Courmetaux />} />
          </Route>

          {/* pour aqueuse */}
          <Route path="/chapitreAqueuse" element={<LayouAqueuse />}>
            <Route index element={<ChapitreAqueuse />} />
            <Route path="quizAqueuse" element={<QuizAqueuse />} />
            <Route path="simulsolution" element={<Solution />} />
            <Route path="coursaqueuse" element={<CoursAqueuse />} />
          </Route>

          {/* pour hydrocarbure */}
          <Route path="/chapitrecarbure" element={<LayoutCarbure />}>
            <Route index element={<Chapitrecarbure />} />
            <Route path="quizCarbure" element={<Quizcarbure />} />
            <Route path="courscarbure" element={<Courscarbure />} />
            <Route path="experiencehydorcabure" element={<SimulCarbure />} />
          </Route>

          {/* Pages sans Navbar/Footer */}
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/unitysimulation" element={<UnitySimulationPage />} />
          <Route path="/simulmetaux" element={<Simulmetaux />} />
          <Route path="/profil" element={<ProfilUser />} />
          {/* <Route path="/adminpage" element={<Adminpage />} /> */}
          {/* <Route path="/acceuiluser" element={<AcceuilUser />} /> */}
          {/* <Route path="/ajoutnotes" element={<Ajouternotes />} /> */}
          {/* <Route path="/voirsnotes" element={<ListeNoyes />} /> */}
          {/* <Route path="/coursform" element={<FromPdf />} /> */}
          {/* <Route path="/para" element={<Parametre />} /> */}
          <Route path="/testcarbure" element={<Testca />} />
          {/* <Route path="/visites" element={<Visites />} /> */}
          <Route path="/apdatecours" element={<Upadatecours />} />


          <Route
            path="/adminpage"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Adminpage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/para"
            element={
              <ProtectedRoute allowedRoles={["admin", "eleve"]}>
                <Parametre />
              </ProtectedRoute>
            }
          />

          <Route
            path="/acceuiluser"
            element={
              <ProtectedRoute allowedRoles={["eleve"]}>
                <AcceuilUser />
              </ProtectedRoute>
            }
          />


          <Route
            path="/ajoutnotes"
            element={
              <ProtectedRoute allowedRoles={["eleve"]}>
                <Ajouternotes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/voirsnotes"
            element={
              <ProtectedRoute allowedRoles={["eleve"]}>
                <ListeNoyes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/coursform"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AcceuilUser />
              </ProtectedRoute>
            }
          />

          {/* <Route
            path="/para"
            element={
              <ProtectedRoute allowedRoles={["eleve"]}>
                <AcceuilUser />
              </ProtectedRoute>
            }
          /> */}
          <Route
            path="/donut"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AcceuilUser />
              </ProtectedRoute>
            }
          />


        </Routes>
      </Router>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("react-root"));
root.render(<App />);
