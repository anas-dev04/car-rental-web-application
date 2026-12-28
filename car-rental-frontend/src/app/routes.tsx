import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetailPage from "./pages/CarDetailPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Reservation from "./pages/Reservation";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import ProtectedRoute from "./pages/auth/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "cars", Component: Cars },
      { path: "cars/:id", Component: CarDetailPage },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "reservation", Component: Reservation },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
  {
  path: "/admin",
  element: (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  ),
},
]);
