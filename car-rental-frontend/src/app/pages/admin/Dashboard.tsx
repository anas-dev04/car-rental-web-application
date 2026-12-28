import { useState } from "react";
import {
  Car,
  ShoppingCart,
  CheckCircle,
  XCircle,
  DollarSign,
  Menu,
  X,
  Home,
  Settings,
  MessageSquare,
  LogOut,
  Calendar
} from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import advancedLogo from "@/imports/LOGO-ADVENCY-oregine.png";
import TableauDeBord from "../../components/admin/TableauDeBord";
import VehiculesPage from "../../components/admin/VehiculesPage";
import ReservationsPage from "../../components/admin/ReservationsPage";
import HistoriqueReservationsPage from "../../components/admin/HistoriqueReservationsPage";
import MessagesPage from "../../components/admin/MessagesPage";
import ParametresPage from "../../components/admin/ParametresPage";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("tableau-de-bord");

  const menuItems = [
    {
      id: "tableau-de-bord",
      icon: Home,
      label: "Tableau de bord",
    },
    {
      id: "vehicules",
      icon: Car,
      label: "Véhicules",
    },
    {
      id: "reservations",
      icon: Calendar,
      label: "Réservations",
    },
    {
      id: "historique",
      icon: Calendar,
      label: "Historique",
    },
    {
      id: "messages",
      icon: MessageSquare,
      label: "Messages",
    },
    {
      id: "parametres",
      icon: Settings,
      label: "Paramètres",
    },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case "tableau-de-bord":
        return <TableauDeBord />;
      case "vehicules":
        return <VehiculesPage />;
      case "reservations":
        return <ReservationsPage />;
      case "historique":
        return <HistoriqueReservationsPage />;
      case "messages":
        return <MessagesPage />;
      case "parametres":
        return <ParametresPage />;
      default:
        return <TableauDeBord />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-white shadow-lg transition-all duration-300 flex flex-col fixed h-full z-50`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <ImageWithFallback
                src={advancedLogo}
                alt="Advanced Agency"
                className="h-9 w-auto object-contain"
              />
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5 text-gray-600" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center ${
                sidebarOpen ? "px-4" : "justify-center px-2"
              } py-3 rounded-lg transition-all ${
                currentPage === item.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => (window.location.href = "/login")}
            className={`w-full flex items-center ${
              sidebarOpen ? "px-4" : "justify-center px-2"
            } py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all`}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3">Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${sidebarOpen ? "ml-64" : "ml-20"} transition-all duration-300`}>
        {/* Top Navbar */}
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  {menuItems.find((item) => item.id === currentPage)?.label || "Tableau de bord"}
                </h2>
                <p className="text-gray-600 mt-1">Bienvenue, Administrateur</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
