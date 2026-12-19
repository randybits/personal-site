import type { ReactNode } from "react"
import Link from "./Link";

type RootLayoutProps = {
    children: ReactNode
}

export default function RootLayout({children}: RootLayoutProps) {
    return (
        <div className="p-10">
            <header>
                <h1 className="text-5xl text-amber">Randy</h1>
                <Link to={"/about"}>About</Link><br/>
                <Link to={"/projects"}>Projects</Link>
            </header>

            <main>
                {children}
            </main>

            <footer>
                <p>This will be footer.</p>
            </footer>
        </div>
    )
}
