// Select the loader container element
const container = document.querySelector(".container"),
  // Select the span that displays the percentage value
  percent = document.querySelector("#percent");

// Initial percentage value
let perVal = 0;

// Start an interval to update the loading percentage
let increament = setInterval(() => {
  perVal++; // Increase percentage
  percent.textContent = `${perVal}%`; // Update text on screen

  // When loading reaches 100%
  if (perVal == 100) {
    clearInterval(increament); // Stop the interval
    container.classList.remove("active"); // Remove animation class
  }
}, 100); // Runs every 100 milliseconds
