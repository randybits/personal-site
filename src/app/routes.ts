import type { ComponentType } from "react" // component type for ts type enforcement

import Home from "../pages/Home"
import Projects from "../pages/Projects"
import About from "../pages/About"
import NotFound from "../pages/NotFound"

// holds the routes list in a hashmap
const routes = new Map<string, ComponentType>([
    ["/", Home],
    ["/projects", Projects],
    ["/about", About],
])

function resolveRoute(pathname: string): ComponentType {
    return routes.get(pathname) ?? NotFound
}

export { routes, resolveRoute }
