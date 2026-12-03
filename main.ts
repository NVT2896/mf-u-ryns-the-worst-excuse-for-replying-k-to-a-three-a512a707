import fs from 'node:fs';

const entry = "I spent twenty-seven minutes drafting the perfect response in my head, but then I dropped my phone in a bowl of soggy Fruit Loops and just decided the 'k' was enough.";

try {
  fs.writeFileSync('/output/entry.txt', entry);
} catch (e) {
  // Fail silently as per harness specs for local runs
}
