// JavaScript DOM Basics – Part 1
// We'll write all of our code in this file during the session.
// Open the browser console (F12) to see the output.

// TASK 1: Explore the document
console.log(document.URL);
console.log(document.forms[0]);

// TASK 2: Change the browser tab title
document.title = "My Shopping List";

// TASK 3: Change the header text
const header = document.getElementById("header-title");
header.textContent = "My Shopping List";

// TASK 4: Give the header a navy background
header.style.backgroundColor = "purple";
