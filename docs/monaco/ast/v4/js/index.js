import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

import templatesJson from 'https://keshavsoft.github.io/json-api-builder-input-templates-app-js/json/v3/templates.json' with {type: 'json'};

const start = async () => {
    const editorApi = await editors({ indexJson: templatesJson });
    addListeners({ editors: editorApi });

    const jsonPath = new URLSearchParams(window.location.search).get("jsonPath");
    if (jsonPath) document.getElementById("jsonPathInputId").value = jsonPath;
    actions.queryJsonPathAction();
};

start().catch(console.error);