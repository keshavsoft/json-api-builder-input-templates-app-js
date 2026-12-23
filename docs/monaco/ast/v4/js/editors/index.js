import leftEditor from "./left/index.js";
import rightEditor from "./right/index.js";
import jsResultEditor from "./jsResultEditor/index.js";

const startFunc = async ({ indexJson }) => {
    const [fullJson, resultJson, jsResult] = await Promise.all([
        leftEditor(indexJson),
        rightEditor({}),
        jsResultEditor({})
    ]);

    return {
        fullJson: {
            instance: fullJson,
            get: () => fullJson.getValue(),
            set: (val) => fullJson.setValue(val)
        },
        resultJson: {
            instance: resultJson,
            get: () => resultJson.getValue(),
            set: (val) => resultJson.setValue(val)
        },
        jsResult
    };
};

export default startFunc;
