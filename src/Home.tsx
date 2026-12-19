import { useState } from "react"

import Link from "./Link"

export default function Home() {
    const [count, setCount] = useState<number>(0)

    function updateCount() {
        setCount(count + 1)
    }

    return (
        <main>
            <h1>Randy</h1>
            <p>Open Source Advocate. Linux Enthusiast</p>
            <button onClick={updateCount}>Update Count</button><br/>
            <p>count {count}</p>
            <Link to={"/about"}>About</Link><br/>
            <Link to={"/projects"}>Projects</Link>
        </main>
    )
}
