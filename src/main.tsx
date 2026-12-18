import { StrictMode } from "react"
import { hydrateRoot } from "react-dom/client"
import { resolveRoute } from "./routes"

const rootElement = document.getElementById("root")

if (!rootElement) {
    throw new Error("Root element not found")
}

const App = resolveRoute(window.location.pathname)

hydrateRoot(rootElement, <StrictMode><App /></StrictMode>)
