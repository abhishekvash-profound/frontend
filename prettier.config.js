//  @ts-check

/** @type {import('prettier').Config} */
const config = {
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    plugins: ["prettier-plugin-tailwindcss"],
    tabWidth: 4,
    printWidth: 80,
    tailwindStylesheet: "./src/styles.css",
};

export default config;
