import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// A dummy client keeps the build working when env vars are missing.
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/roktosetu";
if (!process.env.MONGODB_URI && process.env.NODE_ENV === "production") {
  console.warn("MONGODB_URI is not set - auth will fail until it is configured.");
}

// Reuse one client across serverless invocations.
if (!globalThis._roktosetuMongoClient) {
  globalThis._roktosetuMongoClient = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 30000,
  });
}
const client = globalThis._roktosetuMongoClient;
const db = client.db(process.env.MONGODB_DB_NAME || "roktosetu");

export const auth = betterAuth({
  // No client option: local MongoDB has no replica set for transactions.
  database: mongodbAdapter(db),
  secret: process.env.BETTER_AUTH_SECRET || "dev-only-secret-change-in-production-123456",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  emailAndPassword: { enabled: true },
  account: { storeStateStrategy: "cookie" },
  socialProviders: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } }
    : {},
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
      bloodGroup: { type: "string", input: true },
      district: { type: "string", input: true },
      upazila: { type: "string", input: true },
    },
  },
});
