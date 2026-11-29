// Compiles supabase/functions/fit-chat/knowledge.md into knowledge.ts so the Edge Function
// bundles it. Run before every deploy of fit-chat:
//   node supabase/scripts/build-knowledge.mjs && supabase functions deploy fit-chat --no-verify-jwt
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "functions", "fit-chat");
const text = readFileSync(join(dir, "knowledge.md"), "utf8");
writeFileSync(
  join(dir, "knowledge.ts"),
  `// Generated from knowledge.md by supabase/scripts/build-knowledge.mjs. Edit knowledge.md, not this file.\nexport const KNOWLEDGE = ${JSON.stringify(text)};\n`,
);
console.log(`knowledge.ts written (${text.split(/\s+/).length} words)`);
