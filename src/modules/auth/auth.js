import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { bearer } from "better-auth/plugins";
import { db } from "../../db/index.js";
import * as schema from "./auth.entity.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: drizzleAdapter(db, { provider: "pg", schema }),

  emailAndPassword: { enabled: true }, // set to false if you want Google only

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  user: {
    additionalFields: {
      firstname: { type: "string", required: false },
      lastname: { type: "string", required: false },
    },
  },

  plugins: [bearer()], // lets the mobile app send "Authorization: Bearer <token>"
});
