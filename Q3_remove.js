// Q3_remove.js
const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "Logs");

// Remove all files inside Logs directory
if (fs.existsSync(logsDir)) {
    fs.readdirSync(logsDir).forEach(file => {
        const filePath = path.join(logsDir, file);
        fs.unlinkSync(filePath);
        console.log(`Deleted file: ${file}`);
    });

    // Remove Logs directory
    fs.rmdirSync(logsDir);
    console.log("Logs directory removed.");
} else {
    console.log("No Logs directory found.");
}
