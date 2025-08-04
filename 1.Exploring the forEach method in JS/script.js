/*
//1.Example of using the forEach method to print each element of an array:

const fruits = ["Apple", "Banana", "Mango", "Watermelon", "Orange"];
console.log(fruits);
fruits.forEach((fruit) => console.log(fruit));

//2.Example of using the forEach method to sum all elements of an array:

const numbers = [1, 2, 3, 4, 5, 6];
let total = 0;
numbers.forEach((number) => {
  total += number;
});
console.log(total);

//3.Example of using the forEach method to create a new array from an existing one:

const nos = [1, 2, 3, 4, 5, 6];
const doubledNumbers = [];
nos.forEach((number) => {
  doubledNumbers.push(number * 2);
});
console.log(doubledNumbers);

//4. Example of using the forEach method to find the max element of an array:

const numbers = [1, 2, 3, 4, 5];
let max = numbers[0];
numbers.forEach((number) => {
  if (number > max) {
    max = number;
  }
});
console.log(max);

//5.Example of using the forEach method to calculate the average of an array:

const numbers = [1, 2, 3, 4, 5];
let total = 0;
numbers.forEach((number) => {
  total += number;
});
console.log(total / numbers.length);

//6.Example of using the forEach method to filter an array:
const numbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
const evenNumbers = [];
numbers.forEach((number) => {
  if (number % 2 === 0) {
    evenNumbers.push(number);
  }
});
console.log(evenNumbers);*/

//7. Example of using the forEach method to update elements of an array:

const names = ["karthi", "ambika", "nithran", "muthu", "umavathy"];
names.forEach((name, index) => {
  names[index] = name.toUpperCase();
});
console.log(names);

//8. Example of using the forEach method to check concat array element:

const words = ["hello", "world"];
let concat = "";
words.forEach((word) => {
  concat += word + " ";
});
console.log(concat);

//9.Example of using the forEach method to check if an element exists in an array:

const fruits = ["apple", "banana", "cherry"];
let exists = false;
fruits.forEach((fruit) => {
  if (fruit === "cherry") {
    exists = true;
  }
});
console.log(exists);
