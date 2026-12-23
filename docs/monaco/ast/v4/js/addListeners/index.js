import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = ({ editors }, container = document.body) => {
    actions.setContext({ editors });
    editors.fullJson.instance.model.onDidChangeContent(() => {
        actions.sourceJsonChangedAction();
    });
    window.ks.domPrimitive.bindings.bindEvents(container, bindings, actions);
};

export default startFunc;
