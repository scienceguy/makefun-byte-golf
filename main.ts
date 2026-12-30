#!/usr/bin/env node
const fs = require("fs");
function swapCase(b) {
  for (let i = 0; i < b.length; i++) {
    const c = b[i];
    if (c >= 65 && c <= 90) b[i] = c + 32;
    else if (c >= 97 && c <= 122) b[i] = c - 32;
  }
  return b;
}
process.stdout.write(swapCase(fs.readFileSync(0)));
