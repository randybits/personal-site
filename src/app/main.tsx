import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import Router from "./Router"

import "../styles/global.css"

const rootElement = document.getElementById("root")

if (!rootElement) {
    throw new Error("Root element was not found")
}

if (process.env.NODE_ENV === 'development') {
    createRoot(rootElement).render(<StrictMode><Router /></StrictMode>)
} else {
    hydrateRoot( rootElement, <StrictMode><Router /></StrictMode>)
}

