import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = ({ editors, templatesJson }, container = document.body) => {
    actions.init(templatesJson, editors);
    window.ks.domPrimitive.bindings.bindEvents(container, bindings, actions);
};

export default startFunc;
