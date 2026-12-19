import { useNavigate } from "../app/RouterContext"
import type { ReactNode } from "react"

type NavigateProps = {
    to: string
    children: ReactNode
}

export default function Link({to, children }: NavigateProps) {
    const navigate = useNavigate()

    return (
    <a 
        href={to} 
        onClick={(event) => {
            event.preventDefault() // prevents the browser's default navigation
            navigate(to)
        }}
    >
        {children}
    </a>)
}
