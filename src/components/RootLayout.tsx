import type { ReactNode } from "react"
import Link from "./Link";
import { HeartFilled } from '@mingcute/react/core-filled';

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
        <div className="flex flex-col p-10 max-md:px-5 gap-10 min-h-dvh cursor-default font-manrope">
            <header>
                <div className="flex flex-col md:flex-row place-content-between border-b-3 border-gray/80 hover:border-white/80 border-dotted pb-5">
                    <div>
                    <Link to={"/"}>
                        <h1 className="text-5xl text-amber font-passero">R4ndy</h1>
                    </Link>
                    </div>
                    <div className="flex flex-row gap-4 max-md:pt-5 ">
                        {navItems.map((item) => {
                            return <Link key={item.path} to={item.path}>
                                <div className="hover:underline hover:bg-amber/10 decoration-amber hover:text-amber underline-offset-4">{item.name}</div>
                            </Link>
                        })}
                    </div>
                </div>
            </header>

            <main className="flex flex-1 flex-col">
                {children}
            </main>
            
            <footer className="bg-shadow pt-4 shadow-[0_0_0_100vmax_var(--color-shadow)] [clip-path:inset(0_-100vmax_-100vmax)]">
            { /*<footer className="relative bg-shadow py-6 before:absolute before:inset-y-0 before:left-[-50vw] before:right-[-50vw] before:-z-10 before:bg-shadow"> */}
                <p className="flex flex-row gap-1 items-center">made with <span className="hover:text-red"><HeartFilled size={18} color="currentColor" title="heart" /></span> by randy</p>
            </footer>
        </div>
    )
}
