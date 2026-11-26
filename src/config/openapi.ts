import path from "path";
import fs from "fs";
import YAML from "yaml";

const specPath = path.join(process.cwd(), "openapi.yaml");

const specContent = fs.readFileSync(specPath, "utf8");

export const apiSpec = YAML.parse(specContent);
