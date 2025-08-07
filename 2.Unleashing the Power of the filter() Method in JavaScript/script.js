/*//1. Filtering an array of numbers to only include even numbers:
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log(evenNumbers); 
//-------------------------------------------------------------

//2. Filtering an array of objects to only include those with a certain property value:

let users = [
  { name: "Muthu", age: 50 },
  { name: "Uma", age: 46 },
  { name: "Latha", age: 23 },
];
let eligilble = users.filter((user) => user.age > 30);
console.log(eligilble);

//3. Filtering an array of strings to only include those of a certain length:

let words = ["Dog", "cat", "Rabbit", "Monkey", "lion", "Tiger"];
let wordsWithFourLetter = words.filter((word) => word.length === 4);
console.log(wordsWithFourLetter);

//4. Filtering an array of numbers to only include those that are divisible by 4:

let numbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
let numbersDivisibleBy4 = numbers.filter((number) => number % 4 === 0);
console.log(numbersDivisibleBy4);

//5. Filtering an array of objects to only include those with a specific value:

let items = [
  { name: "apple", category: "fruit" },
  { name: "carrot", category: "vegetable" },
  { name: "banana", category: "fruit" },
];
let fruits = items.filter((item) => item.category === "fruit");
console.log(fruits);

//6. Filtering an array of strings to only include those that start with a specific letter:

let animals = ["cat", "dog", "elephant", "fish", "giraffe"];
let animalsStartsWithE = animals.filter((animal) => animal.startsWith("e"));
console.log(animalsStartsWithE);

//7. Filtering an array of objects to only include those with a certain property value:

let products = [
  { name: "apple", price: 1.2 },
  { name: "orange", price: 2.5 },
  { name: "banana", price: 3.5 },
];
let expensiveProducts = products.filter((product) => product.price > 2);
console.log(expensiveProducts);*/

//8. Filtering an array of objects to only include those that are enabled:

let buttons = [
  { name: "Save", enabled: true },
  { name: "Delete", enabled: false },
  { name: "Cancel", enabled: true },
  { name: "Submit", enabled: false },
];
let enabledButtons = buttons.filter((button) => button.enabled === true);
console.log(enabledButtons);

//9. Filtering an array of numbers to only include those greater than a certain value:

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let numbersGreaterThan5 = numbers.filter((number) => number > 5);
console.log(numbersGreaterThan5);

//10. Filtering an array of strings to only include those that contain a specific substring:

let words = ["cat", "dog", "elephant", "fish", "giraffe"];
let wordsWithE = words.filter((word) => word.includes("e"));
console.log(wordsWithE);

//11. Filtering an array of objects based on multiple conditions: Category Fruit and Price > 100

const products = [
  { name: "Apple", category: "fruit", price: 100 },
  { name: "Carrot", category: "vegetable", price: 50 },
  { name: "Orange", category: "fruit", price: 120 },
  { name: "Broccoli", category: "vegetable", price: 75 },
  { name: "Mango", category: "fruit", price: 110 },
];
let expensiveprice = products.filter(
  (product) => product.category === "fruit" && product.price >= 100
);
console.log(expensiveprice);
