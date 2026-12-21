import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

const bundleUrl = "../../json/v4/index.json";
const groupKey = "app";
const groupLabel = "app.js";

const start = async () => {
    const response = await fetch(bundleUrl);
    if (!response.ok) {
        throw new Error(`Failed to load ${bundleUrl}: ${response.status}`);
    }
    const bundle = await response.json();
    const variants = bundle.templates?.[groupKey] ?? {};
    const groupLayouts = bundle.layouts?.[groupKey] ?? {};
    const flavorKeys = Object.keys(variants);

    const resolvedBundleUrl = new URL(bundleUrl, window.location.href).href;
    const sourceStatusEl = document.getElementById("sourceStatusId");
    sourceStatusEl.textContent = resolvedBundleUrl;
    sourceStatusEl.href = resolvedBundleUrl;
    document.getElementById("srcVersionId").textContent = `src: ${bundle.version}`;

    const requestedFlavor = new URLSearchParams(window.location.search).get("flavor");
    const activeFlavor = flavorKeys.includes(requestedFlavor) ? requestedFlavor : flavorKeys[0];

    const working = new Map(
        flavorKeys.map((flavor) => [
            flavor,
            {
                astText: JSON.stringify(variants[flavor], null, 2),
                layoutText: JSON.stringify(groupLayouts[flavor] ?? {}, null, 2)
            }
        ])
    );

    const flavorNavEl = document.getElementById("flavorNavId");
    flavorKeys.forEach((flavor) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.flavor = flavor;
        btn.textContent = flavor;
        btn.className = flavor === activeFlavor
            ? "btn btn-sm btn-primary flavor-btn"
            : "btn btn-sm btn-outline-primary flavor-btn";
        flavorNavEl.append(btn);
    });

    const state = {
        groupKey,
        groupLabel,
        flavorKeys,
        activeFlavor,
        activeTab: "ast",
        working
    };

    const editorInstances = await editors(working.get(activeFlavor).astText);
    addListeners({ editors: editorInstances, state });
    actions.buildJsAction();
};

start().catch(console.error);
