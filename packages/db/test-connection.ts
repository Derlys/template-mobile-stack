import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "./prisma/generated/client";
import dotenv from "dotenv";
import path from "path";

// Manually load env to simulate what happens in the app
// We are in packages/db
dotenv.config({ path: "../../apps/web/.env" });

async function main() {
  console.log("Testing connection...");
  console.log("DATABASE_URL:", process.env.DATABASE_URL);

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is missing");

  const adapter = new PrismaLibSql({
    url: url,
    authToken: process.env.DATABASE_AUTH_TOKEN || "",
  });

  const prisma = new PrismaClient({ adapter });

  try {
    const result = await prisma.user.count(); // Assuming there is a User model, or use another query
    console.log("Successfully connected! User count:", result);
  } catch (error) {
    console.error("Connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
