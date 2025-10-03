// Q1.js
function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArray)) {
            reject("Input is not an array");
        } else {
            const filtered = mixedArray
                .filter(item => typeof item === "string")
                .map(word => word.toLowerCase());
            resolve(filtered);
        }
    });
}

// Test the function
const mixedArray = ["PIZZA", 10, true, "JavaScript", null, "NODE"];
lowerCaseWords(mixedArray)
    .then(result => console.log("Resolved:", result))
    .catch(error => console.log("Rejected:", error));
