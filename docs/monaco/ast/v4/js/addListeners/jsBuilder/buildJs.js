import estreePrinter from "https://keshavsoft.github.io/estree-printer/dist/v3/min.js";
import { getContext, parseFullJson } from "../state/context.js";

export const buildJs = () => {
    const { editors } = getContext();
    try {
        const ast = parseFullJson();
        const code = estreePrinter(ast);
        editors.jsResult.setValue(code);
    } catch (error) {
        editors.jsResult.setValue(`// Error building JS: ${error.message}`);
    }
};
