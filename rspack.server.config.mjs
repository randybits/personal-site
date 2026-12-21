import config from "./rspack.config.mjs"
import { sharedConfig } from "./shared.config.mjs"

export default {
    ...sharedConfig,

    mode: "production",
    target: "node",

    entry: "./src/scripts/render.tsx",

    output: {
        path: `${process.cwd()}/dist/server`,
        filename: "render.cjs",
        Library: {
            type: "commonjs2",
        },
    },

}
