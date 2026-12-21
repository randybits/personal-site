import { randomUUID } from "node:crypto"
import { readFile, writeFile, mkdir } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

// Resolve the project root dynamically. (".." moves the dir two up to get to root)
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..")

// Keep the UUID stable between builds (stores the uuid in a file)
const uuidPath = resolve(projectRoot, ".dev-workspace-id")

let uuid

try {
    uuid = await readFile(uuidPath, "utf-8")
} catch (error) {
    if (error.code !== "ENOENT") throw error

    uuid = randomUUID()
    await writeFile(uuidPath, uuid)
}

// Define the config
const config = {
    workspace : {
        root: projectRoot,
        uuid: uuid.trim(),
    },
}

// Write the config
const outputDir = resolve(
    projectRoot,
    "dist/.well-known/appspecific"
)

await mkdir(outputDir, { recursive: true })

await writeFile(
    resolve(outputDir, "com.chrome.devtools.json"),
    JSON.stringify(config, null, 2) + "\n"
)
