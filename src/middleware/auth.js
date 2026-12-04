import { auth } from "../modules/auth/auth.js";
import { fromNodeHeaders } from "better-auth/node";
import { HttpError } from "../utils/error.js";
export async function requireAuth(req, res, next) {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  if (!session) {
    throw new HttpError(
      401,
      "UNAUTHENTICATED",
      "You must be logged in to access this resource",
    );
  }
  req.userId = session.user.id;
  next();
}

//the routes provided by better auth are mounted in app.js
/*
• app.post('/api/auth/sign-up/email', ...)
• app.post('/api/auth/sign-in/email', ...)
• app.post('/api/auth/sign-out', ...)
• app.get('/api/auth/get-session', ...)

 */
