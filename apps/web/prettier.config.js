//  @ts-check
import rootConfig from "../../prettier.config.js";

/** @type {import('prettier').Config} */
const config = {
    ...rootConfig,
    tailwindStylesheet: "./src/styles.css",
};

export default config;
