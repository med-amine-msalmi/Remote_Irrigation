import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { bearer } from "better-auth/plugins";
import { db } from "../../db/index.js";
import sendEmailForVerification from "../../utils/sendEmailForVerfication.js";
import * as schema from "./auth.entity.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: drizzleAdapter(db, { provider: "pg", schema }),

  emailAndPassword: { enabled: true, requireEmailVerification: true }, // set to false if you want Google only

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: sendEmailForVerification,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  trustedOrigins: [
    process.env.FRONTEND_URL || "http://localhost:3000",
    process.env.BACKEND_URL || "http://localhost:4000",
  ],
  user: {
    modelName: "users",
    additionalFields: {
      firstname: { type: "string", required: false },
      lastname: { type: "string", required: false },
    },
  },

  session: {
    modelName: "sessions",
  },
  account: {
    modelName: "accounts",
  },
  verification: {
    modelName: "verifications",
  },

  plugins: [bearer()], // lets the mobile app send "Authorization: Bearer <token>"
});
