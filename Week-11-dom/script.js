// Retrieve HTML elements using getElementById()
let firstNameInput = document.getElementById("firstNameInput");
let lastNameInput = document.getElementById("lastNameInput");
let languageInput = document.getElementById("languageInput");
let submitBtn = document.getElementById("submitBtn");

let firstNameOutput = document.getElementById("firstNameOutput");
let lastNameOutput = document.getElementById("lastNameOutput");
let languageOutput = document.getElementById("languageOutput");

// Update output elements when Submit is clicked
submitBtn.addEventListener("click", function () {
  firstNameOutput.textContent = firstNameInput.value;
  lastNameOutput.textContent = lastNameInput.value;
  languageOutput.textContent = languageInput.value;
});