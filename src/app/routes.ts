import type { ComponentType } from "react" // component type for ts type enforcement

import Home from "../pages/Home"
import Projects from "../pages/Projects"
import Writing from "../pages/Writing"
import Contact from "../pages/Contact"
import NotFound from "../pages/NotFound"

// holds the routes list in a hashmap
const routes = new Map<string, ComponentType>([
    ["/", Home],
    ["/projects", Projects],
    ["/writing", Writing],
    ["/contact", Contact],
])

function resolveRoute(pathname: string): ComponentType {
    // remove the slashes at the end of the pathname
    // or assign a slash if none matched (root page)
    const normalizedPath = pathname.replace(/\/+$/, "") || "/"

    return routes.get(normalizedPath) ?? NotFound
}

export { routes, resolveRoute }
