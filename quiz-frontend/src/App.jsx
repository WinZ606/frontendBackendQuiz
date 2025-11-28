import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "./App.css";
import PublicPage from "./pages/PublicPage";
import AdminPage from "./pages/AdminPage";
import Layout from "./pages/Layout";
import { KerdesekProvider } from "./context/KerdesekContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/kezdolap" replace />,
      },
      {
        path: "kezdolap",
        element: <PublicPage />,
      },
      {
        path: "ujquiz",
        element: <AdminPage />,
      },
    ],
  },
  {
    path: "*",
    element: (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>404 - Az oldal nem található</h1>
        <a href="/">Vissza a főoldalra</a>
      </div>
    ),
  },
]);

function App() {
  return (
    <KerdesekProvider>
      <RouterProvider router={router} />
    </KerdesekProvider>
  );
}

export default App;
