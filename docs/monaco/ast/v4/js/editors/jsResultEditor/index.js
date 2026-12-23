import MonacoEditor from "../../../monaco/MonacoEditor.js";

const startFunc = async (initialCode = "") => {
    const editor = new MonacoEditor({
        elementId: "jsResultEditorId",
        language: "javascript",
        value: typeof initialCode === "string" ? initialCode : ""
    });

    return editor.initialize();
};

export default startFunc;
