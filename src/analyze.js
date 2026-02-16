import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
// In ES modules, __dirname does NOT exist automatically.
// fileURLToPath lets us convert import.meta.url into a real file path.
import { fileURLToPath } from "node:url";
import Ajv from "ajv"; // validates JSON objects against a JSON Schema.

/*
  In CommonJS, Node gives you __dirname automatically.
  In ES modules, we have to reconstruct it.

  import.meta.url = file URL of this file
  fileURLToPath converts that URL to a normal file system path
*/
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Project root is one directory up from src/
const projectRoot = path.resolve(__dirname, "..");

/*
  Small helper function to read JSON files safely.
  fs.readFileSync reads file contents as a string.
  JSON.parse converts the string into a JavaScript object.
*/
function readJson(filePath) {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

function usageAndExit() {
  console.error("Usage: npm run analyze -- <path/to/change.json>");
  process.exit(1);
}

/*
  Generate a random ID for each run.
  crypto.randomBytes(8) generates 8 random bytes.
  toString("hex") turns it into a readable string.
*/
function makeRunId() {
  return crypto.randomBytes(8).toString("hex");
}










function fail(message, code = 1) {
  console.error(`\nError: ${message}\n`);
  process.exit(code);
}

try {
  /*
    process.argv[0] = node
    process.argv[1] = path to this script
    process.argv[2] = first user argument

    ex1) `npm run analyze -- examples/change-01.json`
    process.argv[2] = "examples/change-01.json"
  */
  const changePathArg = process.argv[2];
  if (!changePathArg) {
    fail("Missing argument.\nUsage: npm run analyze -- <path/to/change.json>");
  }

  /*
    Convert whatever user passed into an absolute path.
    process.cwd() = current working directory (project root when running npm script)
  */
  const changeAbsPath = path.resolve(process.cwd(), changePathArg);

  // If file doesn't exist, stop early.
  if (!fs.existsSync(changeAbsPath)) {
    console.error(`Change file not found: ${changeAbsPath}`);
    process.exit(1);
  }

  let change;
  try {
    change = readJson(changeAbsPath);
  } catch (err) {
    fail("Change file is not valid JSON.");
  }

  /*
  Load schema file.
  We assume it lives at:
  projectRoot/schemas/impact-report.schema.json
*/
  const schemaPath = path.join(projectRoot, "schemas", "impact-report.schema.json");

  if (!fs.existsSync(schemaPath)) {
    console.error(`Schema not found at: ${schemaPath}`);
    process.exit(1);
  }

  const schema = readJson(schemaPath);

  /*
    Create Ajv instance.

    allErrors: true
    → report ALL validation problems, not just the first.

    strict: false
    → avoid Ajv being overly strict while we're iterating.
  */
  const ajv = new Ajv({
    allErrors: true,
    strict: false
  });

  // Compile schema into a validator function.
  // validate(report) will return true or false.
  const validate = ajv.compile(schema);

  /*
    Build minimal report object.
    This is placeholder content for Week 1.
  */
  const report = {
    meta: {
      runId: makeRunId(),
      timestamp: new Date().toISOString(),
      corpus: "sock-shop",
      analyzerVersion: "0.1.0"
    },
    change: {
      id: change.id ?? "unknown-change",
      description: change.description ?? "",
      filesChanged: Array.isArray(change.filesChanged)
        ? change.filesChanged
        : [],
      changeType: change.changeType ?? "unknown"
    },
    impact: {
      directServices: [],
      transitiveServices: [],
      filesTouchedByService: {}
    },
    risks: [],
    recommendations: [],
    evidence: [],
    confidence: {
      overall: "low",
      reasons: ["Impact logic not implemented yet"]
    },
    limits: [
      "No dependency graph built yet",
      "No change classification logic implemented",
      "No LLM reasoning integrated"
    ]
  };

  /*
    Validate report against JSON schema.
  */
  const isValid = validate(report);

  if (!isValid) {
    console.error("Report failed schema validation.");
    console.error(validate.errors);
    process.exit(2);
  }

  /*
    Print formatted JSON output.
    JSON.stringify(value, null, 2)
    → pretty-prints with 2-space indentation.
  */
  console.log(JSON.stringify(report, null, 2));

} catch (err) {
  // Unexpected error (developer bug)
  console.error("\nUnexpected failure:");
  console.error(err);
  process.exit(2);
}
















