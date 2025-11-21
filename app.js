// 1. Declare an empty array using JS literal notation to store student names in future
var studentNamesLiteral = []; 
// 2. Declare an empty array using JS object notation to store student names in future
var studentNamesObject = new Array(); 
// 3. Declare and initialize a strings array
var stringArray = ["Ali", "Sara", "Hina", "Omar"];
// 4. Declare and initialize a numbers array
var numbersArray = [10, 20, 30, 40, 50];
// 5. Declare and initialize a boolean array
var booleanArray = [true, false, true, false];
// 6. Declare and initialize a mixed array
var mixedArray = ["Manahil", 19, true, 3.5];
// 7. Declare and initialize an array of qualifications in Pakistan
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// 7. Declare and initialize an array of qualifications in Pakistan
document.write("<h2>Qualifications:</h2>");
for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

// 8. Store 3 student names and their scores, then display their percentages
// array of student names
var students = ["Michael", "John", "Tony"];
// Array of scores (out of 500)
 var scores = [320, 230, 480];
 // Display score & percentage
document.write("<h2>Scores & Percentages:</h2>");
for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / 500) * 100;
    document.write(
        "Score of " + students[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}

// 9. Color array operations

// Initial array
var colors = ["Red", "Green", "Blue", "Yellow"];

// Display original array
document.write("<h2>Original Colors:</h2>");
document.write(colors + "<br><br>");


// a. Add color to the beginning
var addBegin = prompt("a) Enter a color to add at the BEGINNING:");
colors.unshift(addBegin);
document.write("After adding at beginning: " + colors + "<br><br>");


// b. Add color to the end
var addEnd = prompt("b) Enter a color to add at the END:");
colors.push(addEnd);
document.write("After adding at end: " + colors + "<br><br>");


// c. Add two more colors to the beginning
var c1 = prompt("c) Enter first color to add at beginning:");
var c2 = prompt("c) Enter second color to add at beginning:");
colors.unshift(c1, c2);
document.write("After adding two colors at beginning: " + colors + "<br><br>");


// d. Delete first color
colors.shift();
document.write("After deleting FIRST color: " + colors + "<br><br>");


// e. Delete last color
colors.pop();
document.write("After deleting LAST color: " + colors + "<br><br>");


// f. Add color at a specific index
var fIndex = +prompt("f) Enter INDEX to add a new color:");
var fColor = prompt("f) Enter COLOR name:");
colors.splice(fIndex, 0, fColor);
document.write("After adding at index " + fIndex + ": " + colors + "<br><br>");


// g. Delete number of colors from a specific index
var gIndex = +prompt("g) Enter INDEX from where you want to delete:");
var gCount = +prompt("g) Enter HOW MANY colors to delete:");
colors.splice(gIndex, gCount);
document.write("After deleting " + gCount + " colors: " + colors + "<br><br>");

// 10. Sort student scores in ascending order

// Original array of scores
var studentScores = [320, 230, 480, 120];

// Display original order
document.write("<h2>Scores of Students:</h2>");
document.write(studentScores + "<br><br>");

// Sort array (ascending)
studentScores.sort(function(a, b) {
    return a - b;  
});

// Display sorted order
document.write("<h2>Ordered Scores of Students:</h2>");
document.write(studentScores + "<br><br>");

// 11. Copy selected city names from cities array to selectedCities array

// Original cities array
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// Display full city list
document.write("<h2>Cities List:</h2>");
document.write(cities + "<br><br>");

// Copy 3 elements (Islamabad, Quetta) using slice
var selectedCities = cities.slice(2, 4);  

// Display selected cities
document.write("<h2>Selected Cities List:</h2>");
document.write(selectedCities + "<br><br>");

// 12. Convert an array to a single string using join()

var arr = ["This", " is", " my", " cat"];

// Show array
document.write("<h2>Array:</h2>");
document.write(arr + "<br><br>");

// Convert array to string
var result = arr.join("");

// Show final string
document.write("<h2>String:</h2>");
document.write(result + "<br>");

// 13. Create an array (FIFO Queue)
var devices = ["keyboard", "mouse", "printer", "monitor"];

console.log("Devices:");
console.log(devices.join(","));

// Removing items one by one (FIFO)
while (devices.length > 0) {
    var out = devices.shift();   
    console.log("Out:");
    console.log(out);
}

// 14. FIFO - First In First Out
var devices = ["keyboard", "mouse", "printer", "monitor"];

document.write("Devices:<br>");
document.write(devices.join(",") + "<br><br>");

while (devices.length > 0) {
   var out = devices.shift(); 
    document.write("Out:<br>");
    document.write(out + "<br>");
}
// 15. LIFO - Last In First Out
var devices = ["keyboard", "mouse", "printer", "monitor"];

document.write("Devices:<br>");
document.write(devices.join(",") + "<br><br>");

while (devices.length > 0) {
   var out = devices.pop();  
    document.write("Out:<br>");
    document.write(out + "<br>");
}



