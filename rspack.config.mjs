import { rspack } from  "@rspack/core"
import { sharedConfig } from "./rspack.shared.config.mjs"

const isProduction = process.env.NODE_ENV == "production"

export default {
    ...sharedConfig,

    module: {
        ...sharedConfig.module,
        rules: [
            ...(sharedConfig.module?.rules ?? []),
            {
                test: /\.css$/,
                use: ["postcss-loader"],
                type: "css",
            },
        ],
    },

    entry: "./src/app/main.tsx",

    output: {
        path: `${process.cwd()}/dist`,
        publicPath: "/",
        filename: "assets/[name].[contenthash:8].js",
        clean: true,
    },

    plugins: [
        new rspack.HtmlRspackPlugin({
            template: "./index.html",
            publicPath: "/",
        }),
    ],

    devServer: {
        port: 3000,
        hot: true,
        historyApiFallback: true,
    },

    devtool: isProduction ? false : "source-map",
}
