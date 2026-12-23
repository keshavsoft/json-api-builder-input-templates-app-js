import printWithLayout from "../../printWithLayout.js";

const countLines = (text) => (text === "" ? 0 : text.split(/\r?\n/).length);

const updateLeftFooter = (text, status) => {
    const footerEl = document.getElementById("leftEditorFooterId");
    if (!footerEl) return;
    const statusClass = status === "valid JSON" ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>JSON</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(text)} lines · ${text.length} chars</span><span class="${statusClass}">${status}</span></span>`;
};

const updateRightFooter = (jsText, status) => {
    const footerEl = document.getElementById("rightEditorFooterId");
    if (!footerEl) return;
    const statusClass = status === "built" ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>JavaScript</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(jsText)} lines · ${jsText.length} chars</span><span class="${statusClass}">${status}</span></span>`;
};

const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

const buildJs = (editors) => {
    const inputText = editors.left.getValue();

    try {
        const parsed = JSON.parse(inputText);
        const ast = parsed?.ast ?? parsed;
        const layout = parsed?.layout ?? {};
        const jsCode = printWithLayout(ast, layout);
        editors.right.setLanguage("javascript");
        editors.right.setValue(jsCode);
        setStatus(`${countLines(jsCode)} lines`, "success");
        updateLeftFooter(inputText, "valid JSON");
        updateRightFooter(jsCode, "built");
    } catch (err) {
        setStatus("invalid json", "danger");
        const errorText = `// Error building JS:\n// ${err.message}`;
        editors.right.setValue(errorText);
        updateLeftFooter(inputText, "invalid JSON");
        updateRightFooter(errorText, "build error");
    }
};

export default buildJs;
