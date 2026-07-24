const path = require("path");

// Relative path
const relativePath = path.join(
  "Project",
  "public",
  "images",
  "logo.png"
);

// Absolute path
const absolutePath = path.resolve(
  "Project",
  "public",
  "images",
  "logo.png"
);

console.log("===== RELATIVE PATH VS ABSOLUTE PATH =====");

console.log("\nRelative Path:");
console.log(relativePath);

console.log("\nAbsolute Path:");
console.log(absolutePath);

console.log("\n===== DIFFERENCE =====");

console.log(
  "Relative Path: The path starts from the current working directory."
);

console.log(
  "Absolute Path: The complete path from the root of the drive."
);