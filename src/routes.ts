import type { ComponentType } from "react" // Component type for TS type enforcement

import Home from "./Home"
import Projects from "./Projects"
import About from "./About"
import NotFound from "./NotFound"

// Holds the routes list in a HashMap
const routes = new Map<string, ComponentType>([
    ["/", Home],
    ["/projects", Projects],
    ["/about", About],
])

function resolveRoute(pathname: string): ComponentType {
    return routes.get(pathname) ?? NotFound
}

export { routes, resolveRoute }
