import simpleAst from "./hono/simple/simple.estree.json" with { type: "json" };
import simpleLayout from "./hono/simple/simple.layout.json" with { type: "json" };
import sendInputAst from "./hono/sendInput/sendInput.estree.json" with { type: "json" };
import sendInputLayout from "./hono/sendInput/sendInput.layout.json" with { type: "json" };

export default Object.freeze({
  technology: "hono",
  estrees: Object.freeze({ simple: simpleAst, sendInput: sendInputAst }),
  layouts: Object.freeze({ simple: simpleLayout, sendInput: sendInputLayout })
});
