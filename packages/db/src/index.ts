import { PrismaLibSql } from "@prisma/adapter-libsql";
import { env } from "@template-mobile-stack/env/server";

import { PrismaClient } from "../prisma/generated/client";

const adapter = new PrismaLibSql({
  url: env.DATABASE_URL,
  authToken: env.DATABASE_AUTH_TOKEN || "",
});

const prisma = new PrismaClient({ adapter });

export default prisma;
