import { resolveRoute, routes } from "./routes"

import { renderToString } from "react-dom/server"
import {mkdir, readFile, writeFile } from "node:fs/promises"

const original = await readFile("./dist/index.html", "utf-8")


for (const pathname of routes.keys()) {
    const App = resolveRoute(pathname)
    
    const html = renderToString(<App />)

    const modified = original.replace(
        '<div id="root"></div>',
        `<div id="root">${html}</div>`
    )

    const outputDir = pathname === "/" ? "./dist" : `./dist${pathname}`

    await mkdir(outputDir, {recursive: true })
    
    await writeFile(`${outputDir}/index.html`, modified)
}
