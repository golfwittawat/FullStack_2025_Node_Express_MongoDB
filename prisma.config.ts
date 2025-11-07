
// prisma.config.ts
import "dotenv/config";
import { defineConfig } from "@prisma/config";

export default defineConfig({
  schema: "./prisma/schema.prisma",
  outdir: "./node_modules/@prisma/client",
  datasource: {
    provider: "mongodb",
    url: process.env.DATABASE_URL!,
  },
});
