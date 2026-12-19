import { createContext, useContext } from "react"

type NavigationFunction  = (path: string) => void

// RouterContext is a Js object which has a Provider component inside
// the .Provider property of it.
const RouterContext = createContext<null | NavigationFunction>(null)

function useNavigate(): NavigationFunction {
    const navigate = useContext(RouterContext)
    if (navigate === null) { throw new Error("useNavigate must be within a Router") }

    return navigate
}

export { RouterContext, useNavigate }
