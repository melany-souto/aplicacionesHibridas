import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoutes.jsx"

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css"

import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Logout from "./pages/Logout.jsx";

import StudiesList from "./pages/StudiesList.jsx";
import StudyDetail from "./pages/StudyDetail.jsx";
import { SessionProvider } from "./contexts/SessionContext.jsx";
import CreateStudy from "./pages/createStudy.jsx";
import EditStudy from "./pages/EditStudy.jsx";
import MedicalCenterList from "./pages/MedicalCentersList.jsx";
import CreateMedicalCenter from "./pages/CreateMedicalCenter.jsx";
import StudiesByUser from "./pages/StudiesByUser.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "studies",
        element: (
          <ProtectedRoute>
            <StudiesList />
          </ProtectedRoute>
        )
      },
      {
        path: "studies/:id",
        element: (
          <ProtectedRoute>
            <StudyDetail />
          </ProtectedRoute>
        )
      },
      {
        path: "studies/new",
        element: (
          <ProtectedRoute>
            <CreateStudy />
          </ProtectedRoute>
        )
      },
      {
        path: "studies/:id/edit",
        element: (
          <ProtectedRoute>
            <EditStudy />
          </ProtectedRoute>
        )
      },
      {
        path: "medicalCenters",
        element: (
          <ProtectedRoute>
            <MedicalCenterList />
          </ProtectedRoute>
        )
      },
      {
        path: "medicalCenters/new",
        element: (
          <ProtectedRoute>
            <CreateMedicalCenter />
          </ProtectedRoute>
        )
      },
      {
        path: "studies/users/:userId",
        element: (
          <ProtectedRoute>
            <StudiesByUser />
          </ProtectedRoute>
        )
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/logout",
        element: <Logout />
      }
    ]
  },
  // {
  //   path: "/login",
  //   element: <Login />
  // },
  // {
  //   path: "/register",
  //   element: <Register />
  // },
  // {
  //   path: "/logout",
  //   element: <Logout />
  // }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SessionProvider>
      <RouterProvider router={router} />
    </SessionProvider>
  </StrictMode>
);