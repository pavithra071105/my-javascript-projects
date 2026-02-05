// Step 1: Variables
let count = 0;
let greeting = "Hello!";

// Step 2: Find HTML elements
let numberDisplay = document.getElementById("number");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");
let increaseBtn = document.getElementById("increase");

// Step 3: Function to update display
function updateDisplay() {
    // 1. Show the number
    numberDisplay.textContent = count;
    
    // 2. Check if number is positive, negative, or zero
    if (count > 0) {
        // If count is greater than 0 (like 1, 2, 3...)
        numberDisplay.style.color = "#2ecc71"; // GREEN
        console.log("Positive number - showing GREEN");
    } else if (count < 0) {
        // If count is less than 0 (like -1, -2, -3...)
        numberDisplay.style.color = "#e74c3c"; // RED
        console.log("Negative number - showing RED");
    } else {
        // If count is exactly 0
        numberDisplay.style.color = "#2c3e50"; // BLUE-GRAY
        console.log("Zero - showing BLUE");
    }
    
    // 3. Still show the count in console
    console.log("Count is now: " + count);
}
// Step 4: Button functions
function decreaseCount() {
    count = count - 1;  // Subtract 1
    updateDisplay();    // Update the screen
    console.log("Decreased!");
}

function resetCount() {
    count = 0;          // Set to zero
    updateDisplay();    // Update the screen
    console.log("Reset!");
}

function increaseCount() {
    count = count + 1;  // Add 1
    updateDisplay();    // Update the screen
    console.log("Increased!");
}

// Step 5: Connect buttons to functions
decreaseBtn.addEventListener('click', decreaseCount);
resetBtn.addEventListener('click', resetCount);
increaseBtn.addEventListener('click', increaseCount);

// Step 6: Show initial count
updateDisplay();