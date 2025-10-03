// Q2.js
function resolvedPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Resolved: Success after 500ms");
        }, 500);
    });
}

function rejectedPromise() {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject("Rejected: Error after 500ms");
        }, 500);
    });
}

// Call promises
resolvedPromise()
    .then(msg => console.log(msg))
    .catch(err => console.log(err));

rejectedPromise()
    .then(msg => console.log(msg))
    .catch(err => console.log(err));
