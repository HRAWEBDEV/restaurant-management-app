/**
 * Regenerates the sealed axios client from the engine's OpenAPI document
 * (decisions 04/05). Output is committed; manual edits are forbidden.
 *
 * Usage: npm run api:generate   (requires the engine to be running)
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile(file) {
  const path = resolve(process.cwd(), file);
  if (!existsSync(path)) return {};
  const out = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !line.trim().startsWith("#")) out[match[1]] = match[2];
  }
  return out;
}

const env = {
  ...loadEnvFile(".env.development"),
  ...process.env,
};

const apiUrl = env.NEXT_PUBLIC_API_URL;
if (!apiUrl) {
  console.error("NEXT_PUBLIC_API_URL is not set — check .env.development");
  process.exit(1);
}

const docUrl = `${apiUrl.replace(/\/$/, "")}/v1/doc`;

const { generateApi } = await import("swagger-typescript-api");

try {
  await generateApi({
    url: docUrl,
    output: resolve(process.cwd(), "services/generated"),
    fileName: "api.gen.ts",
    httpClientType: "axios",
    generateClient: true,
    enumStyle: "union",
    extractRequestParams: true,
    extractRequestBody: true,
    extractResponses: true,
    silent: false,
  });
  console.log(`Generated services/generated/api.gen.ts from ${docUrl}`);
} catch (error) {
  console.error(
    `Failed to generate the API client from ${docUrl}.\nIs the engine running? (${apiUrl})`,
    error instanceof Error ? error.message : error,
  );
  process.exit(1);
}
