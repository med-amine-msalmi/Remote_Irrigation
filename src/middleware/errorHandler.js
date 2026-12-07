import { ZodError } from "zod";
import { HttpError } from "../utils/error.js";
// Express recognises an error handler by its 4 parameters: keep all four.
export function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res
      .status(err.status)
      .json({ error: err.code, message: err.message });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "VALIDATION",
      message: err.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join("; "),
    });
  }

  // malformed JSON body (thrown by express.json)
  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ error: "BAD_JSON", message: "Invalid JSON body" });
  }

  console.error(err); // unexpected error: log it, never send details to the client
  return res
    .status(500)
    .json({ error: "INTERNAL", message: "Something went wrong" });
}
