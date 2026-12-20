import { resolveRoute, routes } from "../app/routes"
import { RouterContext } from "../app/RouterContext"

import { renderToString } from "react-dom/server"
import {mkdir, readFile, writeFile } from "node:fs/promises"
import RootLayout from "../components/RootLayout";

import NotFound from "../pages/NotFound"

const original = await readFile("./dist/index.html", "utf-8")

for (const pathname of routes.keys()) {
    const App = resolveRoute(pathname)
    
    const html = renderToString(
        <RouterContext.Provider value={() => {}}>
            <RootLayout>
                <App />
            </RootLayout>
        </RouterContext.Provider>
    )

    const modified = original.replace(
        '<div id="root"></div>',
        `<div id="root">${html}</div>`
    )

    const outputDir = pathname === "/" ? "./dist" : `./dist${pathname}`

    await mkdir(outputDir, {recursive: true })
    
    await writeFile(`${outputDir}/index.html`, modified)
}

// Generate the root level 404.html seperately for cloudflare to serve a 
// proper 404 page wtih http status code 404
const notFoundHtml = renderToString(
        <RouterContext.Provider value={() => {}}>
            <RootLayout>
                <NotFound />
            </RootLayout>
        </RouterContext.Provider>
)

const final404Html = original.replace(
    '<div id="root"></div>',
    `<div id="root">${notFoundHtml}</div>`
)

await writeFile("./dist/404.html", final404Html)
