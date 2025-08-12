const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/products.json");

// Read data
function readData() {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

// Write data
function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = { readData, writeData };
