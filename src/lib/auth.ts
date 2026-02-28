import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client/extension";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { openAPI } from "better-auth/plugins";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connnectionString: process.env.DATABASE_URL!,
  }),
});

export const auth = betterAuth({
  trustedOrigins: ["http://localhost:3000", "http://localhost:8080"],
  emailAndPassword: {
    enabled: true,
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  plugins: [openAPI()],
});
