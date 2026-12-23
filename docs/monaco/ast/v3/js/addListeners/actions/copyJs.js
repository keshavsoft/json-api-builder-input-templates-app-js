const copyJs = async (editors, _event, matchElement) => {
    await navigator.clipboard.writeText(editors.right.getValue());
    const originalText = matchElement.textContent;
    matchElement.textContent = "Copied!";
    window.setTimeout(() => {
        matchElement.textContent = originalText;
    }, 1200);
};

export default copyJs;
