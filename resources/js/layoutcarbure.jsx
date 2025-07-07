import { Outlet } from 'react-router-dom';
import Navbar from './composants/navbar';
import Footer from './composants/footer';
// import SidebarCarbure from './composants/sideHydrocarbure'; // <-- importe bien ici

export default function LayoutCarbure() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex flex-grow ">
        {/* Sidebar spécifique au chapitre */}
        {/* <SidebarCarbure /> */}

        {/* Contenu central de la page */}
           <main className="flex-grow bg-gray-50 p-6 pt-24"> {/* padding top ici si besoin */}
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}
