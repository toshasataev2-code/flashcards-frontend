
import js from "@eslint/js";

export default [
    {
        ignores: ["node_modules/**", "dist/**"]
    },
    js.configs.recommended,
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                document: "readonly",
                localStorage: "readonly",
                fetch: "readonly",
                prompt: "readonly",
                confirm: "readonly",
                console: "readonly"
            }
        },
        rules: {
            "no-unused-vars": "warn"
        }
    }
];
