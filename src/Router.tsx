import { useState, useEffect } from "react"
import { resolveRoute } from "./routes"
import { RouterContext } from "./RouterContext"

export default function Router() {
    const [pathname, setPathname] = useState<string>(window.location.pathname)

    useEffect(() => {
        function handlePopState() {
            setPathname(window.location.pathname)
        }

        window.addEventListener("popstate", handlePopState)

        return () => {
            window.removeEventListener("popstate", handlePopState)
        }
    }, [])
   
    // updates the browser history with the new path
    function navigate(path: string) {
        history.pushState({}, "", path)
        setPathname(path)
    }

    const Component = resolveRoute(pathname)

    return (
        // routercontext's provider property
        <RouterContext.Provider value={navigate}>
            <Component />
        </RouterContext.Provider>
    )
}

