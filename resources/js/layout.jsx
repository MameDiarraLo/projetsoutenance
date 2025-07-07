// MainLayout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "./composants/navbar";
import Footer from "./composants/footer";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
