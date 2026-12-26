import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// Do not crash the build when env is missing; a dummy client is only
// connected lazily by the adapter when a real request comes in.
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/roktosetu";
if (!process.env.MONGODB_URI && process.env.NODE_ENV === "production") {
  console.warn("MONGODB_URI is not set - auth will fail until it is configured.");
}
const client = new MongoClient(uri);
const db = client.db(process.env.MONGODB_DB_NAME || "roktosetu");

export const auth = betterAuth({
  // No `client` option: transactions need a replica set, and a plain local
  // MongoDB is standalone. Without it auth works on local MongoDB and Atlas.
  database: mongodbAdapter(db),
  secret: process.env.BETTER_AUTH_SECRET || "dev-only-secret-change-in-production-123456",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  emailAndPassword: { enabled: true },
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
