import { rspack } from  "@rspack/core"

const isProduction = process.env.NODE_ENV == "production"

export default {
    entry: "./src/main.tsx",

    output: {
        path: `${process.cwd()}/dist`,
        filename: "assets/[name].[contenthash:8].js",
        clean: true,
    },

    resolve: {
        extensions: [".tsx", ".ts", ".jsx", ".js"],
    },

    module: {
        rules: [
            {
                test: /\.[jt]sx?$/,
                exclude: /node_modules/,
                loader: "builtin:swc-loader",
                options: {
                    jsc: {
                        parser: {
                            syntax: "typescript",
                            tsx: true,
                        },
                        transform: {
                            react: {
                                runtime: "automatic",
                            },
                        },
                    },
                },
            },
        ],
    },

    plugins: [
        new rspack.HtmlRspackPlugin({
            template: "./index.html",
        }),
    ],

    devServer: {
        port: 3000,
        hot: true,
        historyApiFallback: true,
    },

    devtool: isProduction ? false : "source-map",
}
