/*//1.Simple Transform
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const doubleNumbers = numbers.map((number) => number * 2);
console.log(doubleNumbers);

//2.Given an array of numbers, write a function that returns a new array containing only the even numbers from the original array, squared:
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function getEvenSquaredNumbers(numbers) {
  const evenNumbers = numbers.filter((number) => number % 2 === 0);
  const squaredNumbers = evenNumbers.map((number) => number ** 2);
  return squaredNumbers;
}
const result = getEvenSquaredNumbers(numbers);
console.log(result);

//3. Modifying Array Elements:
const words = ["karthi", "ambi", "nithukutty"];
const capitalizeWords = words.map((word) => word.toUpperCase());
console.log(capitalizeWords);

//4.Combining Arrays:
const fruits = ["Apple", "Banana", "Watermelon"];
const colors = ["Red", "Yellow", "Green"];
const fruitsColors = fruits.map((fruit, index) => fruit + "-" + colors[index]);
console.log(fruitsColors);

//5.Filtering an Array:
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.map((num) => num % 2 === 0);
console.log(evenNumbers);*/

//6.Creating a new Array:
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map((num) => num * num);
console.log(squaredNumbers);

//7.Extracting Properties from an Array of Objects
const users = [
  { name: "Ram", age: 30 },
  { name: "Sam", age: 25 },
  { name: "Ravi", age: 35 },
];
const names = users.map((user) => user.name);
console.log(names);

//8.Modifying an Array of Objects:
console.log(users);
const updatedUsers = users.map((user) => {
  return {
    name: user.name,
    age: user.age + 1,
  };
});
console.log(updatedUsers);

//9.use 3 parameters
const words = ["Apple", "Banana", "Orange", "Mango", "Pineapple"];
const wordStats = words.map(function (currentValue, index, array) {
  return {
    word: currentValue,
    length: currentValue.length,
    position: index,
    totalWords: array.length,
  };
});
console.log(wordStats);

//10.Given an array of objects representing books, create a new array containing the book titles and authors in the format "Title by Author":
const books = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
  },
];
const bookTitlesAndAuthors = books.map(
  (book) => `${book.title} by ${book.author}`
);
console.log(bookTitlesAndAuthors);

//11. Given an array of strings, create a new array with the lengths of each string:
const strings = ["hello", "world", "javascript"];
const stringLengths = strings.map((str) => str.length);
console.log(stringLengths);

//12. Given an array of objects representing students, create a new array with their full names.
const students = [
  { firstName: "John", lastName: "Doe" },
  { firstName: "Jane", lastName: "Smith" },
  { firstName: "Mike", lastName: "Johnson" },
];
const fullNames = students.map(
  (student) => `${student.firstName} ${student.lastName}`
);
console.log(fullNames);
