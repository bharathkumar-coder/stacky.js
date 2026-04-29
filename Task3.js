// Level 1 – Functions Basics

// Task 1: Student Form Function
function studentForm(name, age, course) {
  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Course:", course);
}

console.log("Task 1 Output:");
studentForm("Naveen", 22, "MERN");


// Task 2: Calculator Function
function calc(a, b) {
  console.log("Addition:", a + b);
  console.log("Subtraction:", a - b);
  console.log("Multiplication:", a * b);
}

console.log("Task 2 Output:");
calc(10, 5);


// Task 3: Reusable Greeting
function greet(name) {
  console.log("Hello", name);
}

console.log("Task 3 Output:");
greet("Kamal");
greet("Praveen");
greet("Sai");


// Level 2 – Return & Scope

// Task 4: Return Value
function square(num) {
  return num * num;
}

console.log("Task 4 Output:");
console.log(square(5));


// Task 5: Scope Check
function testScope() {
  let secret = "javascript";
  console.log(secret);
}

console.log("Task 5 Output:");
testScope();
// console.log(secret); Error because we cannot access the variable outside the function scope


// Level 3 – Spread / Rest

// Task 6: Merge Arrays
let boys = ["car", "bike"];
let girls = ["doll", "teddy"];

let merged = [...boys, ...girls];

console.log("Task 6 Output:");
console.log(merged);


// Task 7: Unlimited Numbers
function sumAll(...nums) {
  let total = 0;

  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }

  console.log(total);
}

console.log("Task 7 Output:");
sumAll(10, 20, 30, 40);


// Level 4 – Destructuring

// Task 8: Array Destructuring
let colors = ["red", "green", "blue"];

let [c1, c2, c3] = colors;

console.log("Task 8 Output:");
console.log(c1);
console.log(c2);
console.log(c3);


// Task 9: Object Destructuring
let emp = {
  name: "Naveen",
  role: "Developer",
  salary: "5LPA"
};

let { name, role } = emp;

console.log("Task 9 Output:");
console.log(name, role);


// Level 5 – Generator

// Task 10: Offer Generator
function* offers() {
  yield "10% cashback";
  yield "20% cashback";
  yield "50% cashback";
  yield "Try again";
}

let gen = offers();

console.log("Task 10 Output:");
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log("No more offers");


// Level 6 – Advanced

// Task 11: Curry Function
function add(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log("\nTask 11 Output:");
console.log(add(10)(20)(30));


// Task 12: Student Marks Analyzer
function marks(...nums) {
  let total = 0;

  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }

  let average = total / nums.length;

  console.log("Total =", total);
  console.log("Average =", average);
}

console.log("Task 12 Output:");
marks(80, 90, 70, 60);


// Challenge Task – Employee Registration
function register(name, role, skills) {
  console.log("Name:", name);
  console.log("Role:", role);
  console.log("Skills:", skills.join(" "));
}

console.log("Challenge Task Output:");
register("Naveen", "Frontend", ["HTML", "CSS", "JS", "React"]);