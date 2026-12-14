import { writeFileSync, existsSync } from "node:fs";
import { randomBytes } from "node:crypto";

if (!process.env.SESSION_SECRET && !existsSync(".env.local")) {
  writeFileSync(
    ".env.local",
    `SESSION_SECRET=${randomBytes(32).toString("hex")}\n`,
    { flag: "wx", mode: 0o600 },
  );
}
