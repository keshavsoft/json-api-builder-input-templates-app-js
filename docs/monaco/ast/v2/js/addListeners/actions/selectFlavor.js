const countLines = (text) => (text === "" ? 0 : text.split(/\r?\n/).length);

const selectFlavor = (templatesJson, editors, _event, matchElement) => {
    const flavor = matchElement.dataset.flavor;
    const value = templatesJson?.[flavor];
    if (value === undefined) return;

    document.querySelectorAll(".flavor-btn").forEach((btn) => {
        btn.className = btn.dataset.flavor === flavor
            ? "btn btn-sm btn-primary flavor-btn"
            : "btn btn-sm btn-outline-primary flavor-btn";
    });

    const jsonText = JSON.stringify(value, null, 2);
    editors.left.setValue(jsonText);
    document.getElementById("selectedKeyId").textContent = `${flavor} → js`;

    const footerEl = document.getElementById("leftEditorFooterId");
    if (footerEl) {
        footerEl.innerHTML = `<span>JSON</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(jsonText)} lines · ${jsonText.length} chars</span><span class="editor-footer-status is-ok">valid JSON</span></span>`;
    }
};

export default selectFlavor;
