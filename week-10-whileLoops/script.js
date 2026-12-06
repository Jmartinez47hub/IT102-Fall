// Declares variables
let currentInventory = 3;
let targetInventory = 10;

// Outputs "Restocking Milk" to the console
console.log("Restocking Milk.....");

// Loops until currentInventory reaches targetInventory
while (currentInventory < targetInventory) {
  // Increment inventory by 1 each pass
  currentInventory++;
  console.log("Current Inventory: " + currentInventory);
}

// Outputs that restocking is completed
console.log("Inventory restocking completed!");