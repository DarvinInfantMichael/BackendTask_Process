const path = require("path");
const fs = require("fs");

const projectPath = path.join(__dirname, "Project");

const uploadsPath = path.join(projectPath, "uploads");

const imagesPath = path.join(uploadsPath, "images");

const videosPath = path.join(uploadsPath, "videos");

const documentsPath = path.join(uploadsPath, "documents");

fs.mkdirSync(imagesPath, { recursive: true });
fs.mkdirSync(videosPath, { recursive: true });
fs.mkdirSync(documentsPath, { recursive: true });

console.log("===== GENERATED FOLDER PATHS =====");

console.log("Project:", projectPath);
console.log("Uploads:", uploadsPath);
console.log("Images:", imagesPath);
console.log("Videos:", videosPath);
console.log("Documents:", documentsPath);

console.log("\nAll folders created successfully!");