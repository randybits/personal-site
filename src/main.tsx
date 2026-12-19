import { StrictMode } from "react"
import { hydrateRoot } from "react-dom/client"
import Router from "./Router"

const rootElement = document.getElementById("root")

if (!rootElement) {
    throw new Error("Root element not found")
}

hydrateRoot(rootElement, <StrictMode><Router /></StrictMode>)
