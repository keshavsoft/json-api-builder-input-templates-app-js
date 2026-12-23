import { getContext, setContext } from "./state/context.js";
import { copyWithFeedback, getInputEl } from "./dom/elements.js";
import { runQuery } from "./jsonPath/query.js";
import {
    applySuggestionPath,
    closeSuggestions,
    getSuggestionState,
    highlightOption,
    updateSuggestions
} from "./jsonPath/suggestionsUi.js";
import { buildJs } from "./jsBuilder/buildJs.js";

export const actions = {
    setContext,

    buildJsButtonFunc: () => buildJs(),

    goToStep2Action: () => {
        window.location.href = "../step2/";
    },

    queryJsonPathAction: () => {
        runQuery({ strict: true });
        closeSuggestions();
    },

    sourceJsonChangedAction: () => {
        if (document.activeElement === getInputEl()) updateSuggestions();
        else closeSuggestions();
        runQuery({ strict: false });
    },

    copyResultAction: (_event, matchElement) => {
        copyWithFeedback(getContext().editors.resultJson.get(), matchElement);
    },

    jsonPathFocusAction: () => updateSuggestions(),

    jsonPathInputAction: () => {
        updateSuggestions();
        runQuery({ strict: false });
    },

    jsonPathKeydownAction: (event) => {
        const { activeIndex, currentSuggestions } = getSuggestionState();
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (currentSuggestions.length === 0) updateSuggestions();
            highlightOption(activeIndex + 1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (currentSuggestions.length === 0) updateSuggestions();
            highlightOption(activeIndex <= 0 ? currentSuggestions.length - 1 : activeIndex - 1);
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (activeIndex >= 0 && currentSuggestions[activeIndex]) {
                applySuggestionPath(currentSuggestions[activeIndex].path);
                return;
            }
            runQuery({ strict: true });
            closeSuggestions();
        } else if (event.key === "Tab" && currentSuggestions.length > 0 && activeIndex >= 0) {
            event.preventDefault();
            applySuggestionPath(currentSuggestions[activeIndex].path);
        } else if (event.key === "Escape") {
            closeSuggestions();
        }
    },

    selectSuggestionAction: (_event, matchElement) => {
        applySuggestionPath(matchElement.dataset.path);
    },

    handleDocumentPointerDownAction: (event) => {
        if (!event.target?.closest?.(".jsonpath-combobox")) {
            closeSuggestions();
        }
    }
};

export default actions;
