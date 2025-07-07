import { Outlet } from 'react-router-dom';
import Navbar from './composants/navbar';
import Footer from './composants/footer';
// import SidebarMeatux from './composants/sideMetaux'; // <-- importe bien ici

export default function LayoutMeatux() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex flex-grow ">
        {/* Sidebar spécifique au chapitre */}
        {/* <SidebarMeatux /> */}

        {/* Contenu central de la page */}
           <main className="flex-grow bg-gray-50 p-6 pt-24"> {/* padding top ici si besoin */}
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}
