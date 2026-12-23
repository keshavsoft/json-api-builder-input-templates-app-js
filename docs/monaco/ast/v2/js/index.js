import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

import templatesJson from 'https://keshavsoft.github.io/json-api-builder-input-templates-app-js/json/v2/templates.json' with { type: 'json' };

const renderFlavorButtons = (keys) => {
    const nav = document.getElementById("flavorNavId");
    if (!nav) return;
    nav.innerHTML = keys
        .map((key, index) => {
            const btnClass = index === 0 ? "btn btn-sm btn-primary flavor-btn" : "btn btn-sm btn-outline-primary flavor-btn";
            return `<button class="${btnClass}" type="button" data-flavor="${key}">${key}</button>`;
        })
        .join("");
};

const start = async () => {
    const keys = Object.keys(templatesJson);
    const firstKey = keys[0];
    renderFlavorButtons(keys);

    const editorInstances = await editors(firstKey ? templatesJson[firstKey] : "");
    addListeners({ editors: editorInstances, templatesJson });
    actions.buildJsAction();
};

start().catch(console.error);
