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
header.style.backgroundColor = "navy";
// TASK 5: Change Add Items to Add new items
const title = document.querySelector("h2");
title.innerHTML = "Add <b>new</b> items";
// TASK 6: Compare textContent and innerText
header.innerHTML = 'My List <span style="display:none">(secret)</span>';

console.log("textContent:", header.textContent);
console.log("innerText:", header.innerText);
// TASK 7: Change the second item to Eggs
const items = document.getElementsByClassName("list-group-item");

items[1].textContent = "Eggs";
// TASK 8: Change all list item text to navy
for (let i = 0; i < items.length; i++) {
    items[i].style.color = "navy";
}
// TASK 9: Count all list items
const listItems = document.getElementsByTagName("li");

console.log("Number of list items:", listItems.length);
// TASK 10: Change the input placeholder and button text
const input = document.querySelector('input[type="text"]');
input.setAttribute("placeholder", "Enter shopping item");

const button = document.querySelector('input[type="submit"]');
button.value = "Add";
// TASK 11: Make the last item bold
const lastItem = document.querySelector("#items li:last-child");

lastItem.style.fontWeight = "bold";
// TASK 12: Make odd list items light grey
const oddItems = document.querySelectorAll("#items li:nth-child(odd)");

oddItems.forEach(function(item) {
    item.style.backgroundColor = "lightgrey";
});
// TASK 13: HTMLCollection vs NodeList

const collection = document.getElementsByClassName("list-group-item");

try {
    collection.forEach(function(item) {
        console.log(item.textContent);
    });
} catch (error) {
    console.log("HTMLCollection does not support forEach().");

    // Convert HTMLCollection into an array
    Array.from(collection).forEach(function(item) {
        console.log(item.textContent);
    });
}
