import simple from "./hono/simple.json" with { type: "json" };
import sendInput from "./hono/sendInput.json" with { type: "json" };

export default Object.freeze({
  technology: "hono",
  simple, sendInput
});
