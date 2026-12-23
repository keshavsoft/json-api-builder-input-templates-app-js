export const getInputEl = () => document.getElementById("jsonPathInputId");
export const getListEl = () => document.getElementById("jsonPathSuggestionsId");
export const getMatchCountEl = () => document.getElementById("matchCountId");
export const getSelectedPathEl = () => document.getElementById("selectedPathId");

export const setMatchBadge = (text, tone = "light") => {
    const badge = getMatchCountEl();
    if (!badge) return;
    badge.textContent = text;
    badge.className = `match-count-badge text-bg-${tone}`;
};

export const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};
