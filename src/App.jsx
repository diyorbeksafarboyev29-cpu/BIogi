import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import Home from "./pages/public/Home";
import Posts from "./pages/public/Posts";
import Posdetail from "./pages/public/Posdetail";
import AuthLayouts from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import ProtectedRouter from "./components/ProtectedRouter";
import AdminLayouts from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/posts",
        element: <Posts />,
      },
      {
        path: "/post/:id",
        element: <Posdetail />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayouts />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRouter>
        <AdminLayouts />
      </ProtectedRouter>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
]);
function App() {
  return <RouterProvider router={routes} />;
}

export default App;
