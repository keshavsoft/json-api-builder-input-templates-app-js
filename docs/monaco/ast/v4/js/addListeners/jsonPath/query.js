import { JSONPath } from "https://cdn.jsdelivr.net/npm/jsonpath-plus@10.3.0/+esm";
import { getContext, parseFullJson } from "../state/context.js";
import { getInputEl, getSelectedPathEl, setMatchBadge } from "../dom/elements.js";

export const runQuery = ({ strict = true } = {}) => {
    const input = getInputEl();
    const { editors } = getContext();
    if (!input) return;

    const jsonPath = input.value.trim();
    if (!jsonPath) {
        setMatchBadge("enter path", "light");
        getSelectedPathEl().textContent = "Result";
        editors.resultJson.set("[]");
        return;
    }

    let fullJson;
    try {
        fullJson = parseFullJson();
    } catch {
        setMatchBadge("invalid json", "danger");
        editors.resultJson.set("[]");
        return;
    }

    if (jsonPath.endsWith(".") || jsonPath.endsWith("[")) {
        setMatchBadge("choose key", "light");
        const parentPath = jsonPath.slice(0, -1);
        try {
            const matches = JSONPath({ path: parentPath || "$", json: fullJson });
            const output = matches.length === 1 ? matches[0] : matches;
            editors.resultJson.set(JSON.stringify(output, null, 2));
            getSelectedPathEl().textContent = parentPath || "$";
        } catch {
            editors.resultJson.set("[]");
        }
        return;
    }

    try {
        const matches = JSONPath({ path: jsonPath, json: fullJson });
        const output = matches.length === 1 ? matches[0] : matches;
        editors.resultJson.set(JSON.stringify(output, null, 2));
        getSelectedPathEl().textContent = jsonPath;

        if (matches.length === 0) setMatchBadge("0 matches", "warning");
        else if (matches.length === 1) setMatchBadge("1 match", "success");
        else setMatchBadge(`${matches.length} matches`, "primary");
    } catch (err) {
        setMatchBadge("invalid path", "danger");
        if (strict) editors.resultJson.set(`Invalid JSONPath:\n${err.message}`);
    }
};
