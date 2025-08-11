import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.tsx";
import About from "./components/About.tsx";
import LikesCounter from "./components/LikesCounter.tsx";
import "./index.css";

const route = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/likes-counter", element: <LikesCounter /> },
    { path: "/about", element: <About /> },
]);

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <RouterProvider router={route} />
    </StrictMode>
);
