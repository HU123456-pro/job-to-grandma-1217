// Explain Your Job to Grandma in One Line — entry program.
// Writes the sentence to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm a cloud engineer, Grandma: I fix the invisible filing cabinets holding everyone's photos, mostly by turning them off and on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
