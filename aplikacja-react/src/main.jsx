import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router";


import Layout from "./components/Layout.jsx";

import StronaGlowna from "./pages/StronaGlowna.jsx";
import Quiz from "./pages/Quiz.jsx";
import Wyniki from "./pages/Wyniki.jsx";
import Historia from "./pages/Historia.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <StronaGlowna />
      },
      {
        path: "quiz",
        element: <Quiz />
      },
      {
        path: "wyniki",
        element: <Wyniki />
      },
      {
        path: "historia",
        element: <Historia />
      }
    ]
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
