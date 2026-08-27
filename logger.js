/*
===========================================================
COMMAND-LINE TASK LOGGER
Tasks 1 to 10 - Node.js & Asynchronous JavaScript
===========================================================
*/


// =========================================================
// TASK 1: Command-Line Task Logger — Node.js Development
// Setup & Running Node.js Files
//
// QUESTION:
// Initialize a new Node.js project using npm init -y and
// create logger.js. Run logger.js using node logger.js
// and confirm it prints "Task Logger Started".
// =========================================================

console.log("Task Logger Started");


// =========================================================
// TASK 2: Command-Line Task Logger — Understanding How
// Node.js Works & Node.js Architecture
//
// QUESTION:
// Add a comment explaining how V8 and libuv work together.
// Demonstrate non-blocking behaviour using fs.readFile()
// by printing a message immediately after it.
// =========================================================

/*
V8 is the JavaScript engine used by Node.js.
It executes JavaScript code.

libuv handles asynchronous operations such as file I/O,
timers and other background operations.

V8 executes the JavaScript while libuv handles asynchronous
I/O operations. This allows Node.js to continue executing
other code instead of waiting for the file operation to finish.
*/

const fs = require("fs");

fs.readFile("tasks.txt", "utf8", (err, data) => {

    if (err) {
        console.log("Error reading file:", err.message);
        return;
    }

    console.log("Contents of tasks.txt:");
    console.log(data);
});

console.log("This message prints before the file contents.");


// =========================================================
// TASK 3: Command-Line Task Logger — NodeJS Resources &
// Working with NodeJS Examples
//
// QUESTION:
// Refer to the official Node.js documentation for the fs
// module and list the exact method names used.
// Adapt an example to read tasks.txt and mention the
// documentation page referenced.
// =========================================================

/*
Official documentation:
https://nodejs.org/api/fs.html

Methods used:
1. fs.readFile()
2. fs.appendFile()

Documentation page referenced:
Node.js File System (fs) Module
*/

fs.readFile("tasks.txt", "utf8", (err, data) => {

    if (err) {
        console.log("Unable to read tasks.txt");
        return;
    }

    console.log("Task file successfully read.");
});


// =========================================================
// TASK 4: Command-Line Task Logger — NodeJS REPL
// Introduction
//
// QUESTION:
// Open the Node.js REPL and test a small snippet that
// formats today's date using Date. Move the working
// snippet into logger.js so each logged task is timestamped.
// =========================================================

/*
REPL command tested:

new Date().toLocaleString()

The same code is used below to generate a timestamp.
*/

const currentDate = new Date().toLocaleString();

console.log("Current Date and Time:", currentDate);


// =========================================================
// TASK 5: Command-Line Task Logger — Node Process Object,
// Command Line & Terminal I/O
//
// QUESTION:
// Modify logger.js to accept a task description as a
// command-line argument using process.argv.
//
// Use process.stdin to prompt the user to confirm ("y/n")
// before saving the task and print a message based on
// the response.
// =========================================================

const task = process.argv.slice(2).join(" ");

if (task) {

    console.log("Task entered:", task);

    process.stdout.write("Save this task? (y/n): ");

    process.stdin.once("data", (input) => {

        const answer = input.toString().trim().toLowerCase();

        if (answer === "y") {
            console.log("User confirmed. Task will be saved.");
        }
        else {
            console.log("Task was not saved.");
        }

        process.stdin.pause();
    });

}


// =========================================================
// TASK 6: Command-Line Task Logger — Node Packages,
// NodeMon & Monitoring Applications
//
// QUESTION:
// Install nodemon as a dev dependency and add an npm run dev
// script that runs logger.js with it.
//
// Demonstrate that nodemon automatically restarts the
// application after logger.js is edited and saved.
// =========================================================

/*
Install Nodemon using:

npm install --save-dev nodemon

Add this to package.json:

"scripts": {
    "start": "node logger.js",
    "dev": "nodemon logger.js"
}

Run using:

npm run dev

Nodemon automatically restarts the application whenever
logger.js is changed and saved.
*/


// =========================================================
// TASK 7: Command-Line Task Logger — Debugging Node Programs
// & Debugging Techniques
//
// QUESTION:
// Intentionally introduce a bug such as a typo in a
// variable name. Use node --inspect or VS Code debugger
// to locate it. Fix the bug and add a comment explaining
// how it was found.
// =========================================================

/*
Example bug:

const taskName = "Study Node.js";
console.log(taskNmae);

This produces:
ReferenceError: taskNmae is not defined

The variable name was checked against its declaration.
The typo was found and corrected to taskName.

The bug can also be located using:

node --inspect logger.js

or the VS Code debugger.
*/

const taskName = task || "No command-line task entered";

console.log("Task name:", taskName);


// =========================================================
// TASK 8: Command-Line Task Logger — Asynchronous
// Programming & Callback Functions
//
// QUESTION:
// Write a function saveTaskCallback(task, callback) that
// appends the task to tasks.txt using fs.appendFile()
// with an error-first callback.
//
// Call saveTaskCallback() and log a success or failure
// message inside the callback.
// =========================================================

function saveTaskCallback(task, callback) {

    const timestamp = new Date().toLocaleString();

    const taskData =
        "[" + timestamp + "] " + task + "\n";

    fs.appendFile(
        "tasks.txt",
        taskData,
        "utf8",
        (err) => {

            if (err) {
                callback(err);
                return;
            }

            callback(null);
        }
    );
}


// =========================================================
// TASK 9: Command-Line Task Logger — Node Timers &
// Global Objects
//
// QUESTION:
// Use setTimeout() to automatically log a reminder
// 5 seconds after the app starts.
//
// Use setInterval() to print the number of tasks logged
// so far every 3 seconds.
//
// Clear the interval after 15 seconds using clearInterval().
// =========================================================

setTimeout(() => {

    console.log("Reminder: review your tasks");

}, 5000);


const taskCounter = setInterval(() => {

    fs.readFile("tasks.txt", "utf8", (err, data) => {

        if (err) {
            console.log("Could not count tasks.");
            return;
        }

        const content = data.trim();

        let count = 0;

        if (content !== "") {
            count = content.split("\n").length;
        }

        console.log("Number of tasks logged:", count);
    });

}, 3000);


setTimeout(() => {

    clearInterval(taskCounter);

    console.log("Task counter stopped after 15 seconds.");

}, 15000);


// =========================================================
// TASK 10: Command-Line Task Logger — JavaScript Promises
// Introduction, Detail & Revisited
//
// QUESTION:
// Rewrite saveTaskCallback() from Task 8 as a
// Promise-based function saveTaskPromise(task) using
// fs.promises.appendFile().
//
// Chain .then() and .catch() to log success or failure.
// =========================================================

function saveTaskPromise(task) {

    const timestamp = new Date().toLocaleString();

    const taskData =
        "[" + timestamp + "] " + task + "\n";

    return fs.promises.appendFile(
        "tasks.txt",
        taskData,
        "utf8"
    );
}


// =========================================================
// RUN TASK 5 + TASK 10
//
// The user enters a task through the command line.
// If the user enters "y", the task is saved using the
// Promise-based function.
// =========================================================

if (task) {

    process.stdin.once("data", (input) => {

        const answer = input.toString().trim().toLowerCase();

        if (answer === "y") {

            saveTaskPromise(task)

                .then(() => {
                    console.log("Task saved successfully!");
                })

                .catch((err) => {
                    console.log(
                        "Failed to save task:",
                        err.message
                    );
                });

        }

    });

}