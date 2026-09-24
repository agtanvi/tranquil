const fs = require("fs");

console.log("1: Start (sync)");

 setTimeout(() => {
     console.log("2: Inside setTimeout (macrotask - runs LAST)");
 }, 0);

Promise.resolve().then(() => {
     console.log("3: Inside Promise.then (microtask - runs BEFORE setTimeout)");
 });

 fs.readFile("filename", () => {
     console.log("4: Inside fs.readFile callback (I/O - runs later)");
 });

console.log("5: End (sync)");

const fs = require("fs");

console.log("1: Start (sync)");

setTimeout(() => {
    console.log("2: Inside setTimeout (macrotask - runs LAST)");
}, 0);

Promise.resolve().then(() => {
    console.log("3: Inside Promise.then (microtask - runs BEFORE setTimeout)");
});

fs.readFile("filename", () => {
    console.log("4: Inside fs.readFile callback (I/O - runs later)");
});

console.log("5: End (sync)");