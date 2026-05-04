// Task 1: Array Basics
let arr1 = [10, 20, 30, 40, 50];

console.log("Task 1 Output:");
console.log("First element:", arr1[0]);
console.log("Last element:", arr1[arr1.length - 1]);
console.log("Total length:", arr1.length);


// Task 2: Push & Pop
let arr2 = [1, 2, 3];

arr2.push(4, 5);   // add 4,5
arr2.pop();        // remove last

console.log("\nTask 2 Output:");
console.log(arr2);


// Task 3: Includes Check
let arr3 = ["html", "css", "javascript", "react"];

console.log("\nTask 3 Output:");
console.log(arr3.includes("javascript"));


// LEVEL 2 (Intermediate)

// 🔹 Task 4: Filter Salaries
let emp1 = [
  { name: "A", salary: 10000 },
  { name: "B", salary: 50000 },
  { name: "C", salary: 30000 }
];

let highSalary = emp1.filter(e => e.salary > 20000);

console.log("\nTask 4 Output:");
console.log(highSalary);


// Task 5: Map Names
let names = emp1.map(e => e.name);

console.log("\nTask 5 Output:");
console.log(names);


// Task 6: Reduce Sum
let totalSalary = emp1.reduce((sum, e) => sum + e.salary, 0);

console.log("\nTask 6 Output:");
console.log(totalSalary);


// LEVEL 3 (Logic Building)

// Task 7: Remove Duplicates
let arr4 = [1, 2, 2, 3, 4, 4, 5];

let unique = [...new Set(arr4)];

console.log("\nTask 7 Output:");
console.log(unique);


// Task 8: Find Largest Number
let arr5 = [10, 200, 5, 90];

let largest = Math.max(...arr5);

console.log("\nTask 8 Output:");
console.log(largest);


// Task 9: Reverse String WITHOUT reverse()
let str1 = "hello";
let reversed = "";

for (let i = str1.length - 1; i >= 0; i--) {
  reversed += str1[i];
}

console.log("\nTask 9 Output:");
console.log(reversed);


// LEVEL 4 (Advanced Thinking)

// Task 10: Group by Salary
let emp2 = [
  { name: "A", salary: 10000 },
  { name: "B", salary: 50000 },
  { name: "C", salary: 10000 }
];

let grouped = {};

for (let e of emp2) {
  if (!grouped[e.salary]) {
    grouped[e.salary] = [];
  }
  grouped[e.salary].push(e.name);
}

console.log("\nTask 10 Output:");
console.log(grouped);


// Task 11: Flatten Array (without flat)
let arr6 = [1, [2, [3, [4]]]];

function flatten(arr) {
  let result = [];

  for (let item of arr) {
    if (Array.isArray(item)) {
      result = result.concat(flatten(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log("\nTask 11 Output:");
console.log(flatten(arr6));


// Task 12: Custom Sort (Descending)
let arr7 = [5, 2, 9, 1];

arr7.sort((a, b) => b - a);

console.log("\nTask 12 Output:");
console.log(arr7);


// BONUS (Interview Level Questions)

// Task 13: Find Second Largest
let arr8 = [10, 50, 20, 40];

let sorted = [...arr8].sort((a, b) => b - a);

console.log("\nTask 13 Output:");
console.log(sorted[1]);


// Task 14: Count Characters
let str2 = "aabbccdde";

let count = {};

for (let char of str2) {
  if (count[char]) {
    count[char]++;
  } else {
    count[char] = 1;
  }
}

console.log("\nTask 14 Output:");
console.log(count);