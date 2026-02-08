import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../components/homepage/Home";
import Login from "../components/login/Login";
import Contact from "../components/contact/Contact";
import Register from "../components/register/Register";
import DashboardLayout from "../components/layout/DashboardLayout";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
  {
    path: "/admin",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <h2>This is dash page</h2>,
      },
    ],
  },
]);
export default router;
