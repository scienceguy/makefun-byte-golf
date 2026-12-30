#!/usr/bin/env node
const input = require("fs").readFileSync(0, "utf-8");
console.log(input.split("").map(c => {
  const code = c.charCodeAt(0);
  if (code >= 65 && code <= 90) return String.fromCharCode(code + 32);
  if (code >= 97 && code <= 122) return String.fromCharCode(code - 32);
  return c;
}).join(""));
