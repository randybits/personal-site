import App from "./App"

import { renderToString } from "react-dom/server"
import {readFile, writeFile } from "node:fs/promises"

const original = await readFile("./dist/index.html", "utf-8")

const html = renderToString(<App />)

const modified = original.replace(
    '<div id="root"></div>',
    `<div id="root">${html}</div>`
)

await writeFile("./dist/index.html", modified)
