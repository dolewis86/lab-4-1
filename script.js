// Task 1 Flexible String Manipulation with Functions
function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) return "Invalid name input.";
  let yourFirstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
  let yourLastName = lastName.charAt(0).toUpperCase() + lastName.slice(1);
  return `${yourLastName}, ${yourFirstName}`;
  //2.  Format the firstName and lastName so that the first letter of each is always capatilized. = .charAt(0).toUpperCase()
  //3. Add conditional check if either name is missing (!firstname || !lastname)
}

console.log(formatFullName("danny", "devito"));
console.log(formatFullName("", "devito"));

// Task 2 Math operations with multipl parameters
function calculateTotalCost(price, quantity, taxRate) {
  if (
    Number.isFinite(price) ||
    Number.isFinite(quantity) ||
    Number.isFinite(taxRate)
  ) {
    return "Invalid Input";
  }
  let totalCost = price * quantity * (1 + taxRate);
  return totalCost;
}
console.log(calculateTotalCost(69, 3, 0.04));

// Task 3 Functions with Conditional Logic
function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed === true) {
    return "You Are Eligible";
  }
  if (age > 18 && isEmployed === false) {
    return "You are Eligible, With Conditions";
  }
  if (age < 18) {
    return "Sorry, You Are Ineligible";
  }
}
console.log(checkEligibility(29, true));
console.log(checkEligibility(16, true));
console.log(checkEligibility(23, false));

// Task 4 Refactoring for Reusability
function reCalculateTotalCost(price, quantity, taxRate, discount = 0) {
  if (
    Number.isFinite(price) ||
    Number.isFinite(quantity) ||
    Number.isFinite(taxRate) ||
    Number.isNaN(discount)
  ) {
    return "Invalid Input";
  }
  let totalCost = price * quantity - (1 + discount) * (1 + taxRate);
  return totalCost;
  // Calculating discounts as percentages
}
console.log(reCalculateTotalCost(69, 3, 0.04, 0));
console.log(reCalculateTotalCost(69, 3, 0.04, 0.25));
console.log(reCalculateTotalCost(69, 3, "three", 0.25));
console.log(reCalculateTotalCost(69, 2, 0.06, "two"));
