// Task 1 Flexible String Manipulation with Functions
    function formatFullName (firstName, lastName) {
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
    function calculateTotalCost (price, quantity, taxRate) {
        if (Number.isNaN(price) || Number.isNaN(quantity) || Number.isNaN(taxRate)) {
            return "Invalid Input"}
        let totalCost = (price * quantity) * (1 + taxRate);
        return totalCost;
}
    console.log(calculateTotalCost(69, 3, .04));

// Task 3 Functions with Conditional Logic
    