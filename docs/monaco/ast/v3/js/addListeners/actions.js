import selectFlavor from "./actions/selectFlavor.js";
import buildJs from "./actions/buildJs.js";
import copyJs from "./actions/copyJs.js";

let templatesJson = {};
let editors = {};

export const actions = {
    init: (inTemplatesJson, inEditors) => {
        templatesJson = inTemplatesJson;
        editors = inEditors;
    },
    selectFlavorAction: (event, matchElement) => selectFlavor(templatesJson, editors, event, matchElement),
    buildJsAction: () => buildJs(editors),
    copyJsAction: (event, matchElement) => copyJs(editors, event, matchElement)
};

export default actions;
