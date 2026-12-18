import config from "./rspack.config.mjs"
import { sharedConfig } from "./build/shared.config.mjs"

export default {
    ...sharedConfig,

    mode: "production",
    target: "node",

    entry: "./src/render.tsx",

    output: {
        path: `${process.cwd()}/dist/server`,
        filename: "render.cjs",
        Library: {
            type: "commonjs2",
        },
    },

}
