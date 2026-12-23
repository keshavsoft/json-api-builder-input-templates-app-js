import getSuggestions from "../suggestions.js";
import { parseFullJson } from "../state/context.js";
import { getInputEl, getListEl } from "../dom/elements.js";
import { runQuery } from "./query.js";

let activeIndex = -1;
let currentSuggestions = [];

export const getSuggestionState = () => ({ activeIndex, currentSuggestions });

export const closeSuggestions = () => {
    const input = getInputEl();
    const list = getListEl();
    activeIndex = -1;
    currentSuggestions = [];
    if (list) {
        list.hidden = true;
        list.replaceChildren();
    }
    if (input) {
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
    }
};

export const highlightOption = (nextIndex) => {
    const input = getInputEl();
    const list = getListEl();
    if (!list || currentSuggestions.length === 0) return;

    const options = Array.from(list.querySelectorAll(".jsonpath-option"));
    activeIndex = (nextIndex + options.length) % options.length;

    options.forEach((opt, idx) => {
        const isActive = idx === activeIndex;
        opt.classList.toggle("is-active", isActive);
        opt.setAttribute("aria-selected", String(isActive));
        if (isActive) {
            input?.setAttribute("aria-activedescendant", opt.id);
            opt.scrollIntoView({ block: "nearest" });
        }
    });
};

const renderSuggestions = (items) => {
    const input = getInputEl();
    const list = getListEl();
    if (!input || !list) return;

    currentSuggestions = items;
    activeIndex = -1;
    list.replaceChildren();

    if (items.length === 0) {
        closeSuggestions();
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.id = `jsonPathOption-${idx}`;
        li.className = "jsonpath-option";
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        li.dataset.path = item.path;

        const label = document.createElement("span");
        label.className = "jsonpath-option-label";
        label.textContent = item.label;

        const hint = document.createElement("span");
        hint.className = "jsonpath-option-hint";
        hint.textContent = item.hint;

        li.append(label, hint);
        fragment.append(li);
    });

    list.append(fragment);
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.removeAttribute("aria-activedescendant");
};

export const updateSuggestions = () => {
    const input = getInputEl();
    if (!input) return;

    try {
        renderSuggestions(getSuggestions(parseFullJson(), input.value));
    } catch {
        closeSuggestions();
    }
};

export const applySuggestionPath = (path) => {
    const input = getInputEl();
    if (!input || !path) return;
    input.value = path;
    runQuery({ strict: false });
    updateSuggestions();
    input.focus();
};
