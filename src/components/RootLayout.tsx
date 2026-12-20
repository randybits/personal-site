import type { ReactNode } from "react"
import Link from "./Link";

type RootLayoutProps = {
    children: ReactNode
}

const navItems = [
    { name: "projects", path: "/projects" },
    { name: "writing", path: "/writing" },
    { name: "contact", path: "/contact" },
]

export default function RootLayout({children}: RootLayoutProps) {
    return (
        <div className="flex flex-col p-10 gap-10 min-h-dvh cursor-default font-manrope">
            <header>
                <div className="flex flex-row place-content-between border-b-3 border-gray/80 hover:border-white border-dotted pb-5">
                    <div>
                    <Link to={"/"}>
                        <h1 className="text-5xl text-amber font-passero">R4ndy</h1>
                    </Link>
                    </div>
                    <div className="flex flex-row gap-2">
                        {navItems.map((item) => {
                            return <Link key={item.path} to={item.path}>
                                <div className="hover:underline hover:bg-amber/10 decoration-amber hover:text-amber underline-offset-4">{item.name}</div>
                            </Link>
                        })}
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {children}
            </main>

            <footer>
                <p className="text-center text-sm">{`Copyright © ${new Date().getFullYear()}`}</p>
            </footer>
        </div>
    )
}
