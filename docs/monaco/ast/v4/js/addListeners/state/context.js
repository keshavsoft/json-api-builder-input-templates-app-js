let context = {};

export const setContext = (nextContext) => {
    context = nextContext;
};

export const getContext = () => context;

export const parseFullJson = () => JSON.parse(context.editors.fullJson.get());
