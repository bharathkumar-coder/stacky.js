// Student Data
let students = [
 {id:1, name:"Naveen", mark:85, course:"MERN"},
 {id:2, name:"John", mark:45, course:"Python"},
 {id:3, name:"Priya", mark:72, course:"Java"},
 {id:4, name:"Arun", mark:95, course:"React"}
];


// Task 1: Print All Students

console.log("Task 1");

for(let i = 0; i < 2; i++){
  let s = students[i];
  console.log(s.id, s.name, s.mark, s.course);
}


// Task 2: Pass / Fail

console.log("Task 2");

for (let i = 0; i < students.length; i++) {
    let student = students[i];
    if (student.name === "Naveen" || student.name === "John") {if (student.mark >= 50) {
      console.log(student.name + " - Pass");
    } else {
      console.log(student.name + " - Fail");
    }

  }
}



// Task 3: Grade System

console.log("Task 3");

for (let i = 0; i < students.length; i++) {

  let student = students[i];

  if (student.mark >= 90) {
    console.log(student.name + " - A Grade");
  } 
  else if (student.mark >= 75) {
    console.log(student.name + " - B Grade");
  } 
  else if (student.mark >= 50) {
    console.log(student.name + " - C Grade");
  } 
  else {
    console.log(student.name + " - Fail");
  }

}


// Task 4: Topper Student

console.log("Task 4");
let topper = students[0];
for (let i = 0; i < students.length; i++) {

  let student = students[i];
   if (student.mark > topper.mark) {
    topper = student; // update topper
  }
}
console.log("Topper is " + topper.name + " - " + topper.mark);


// Task 5: Course Search (React)
console.log("Task 5");
for(let i = 0; i < students.length; i++){
  let s = students[i];
  if(s.course === "React"){
    console.log(s.id, s.name, s.mark, s.course);
  }
}


// Task 6: Add New Student
console.log("Task 6");
students.push({id:5, name:"Rahul", mark:88, course:"Node JS"});

for(let i = 0; i < students.length; i++){
  let s = students[i];
  console.log(s.id, s.name, s.mark, s.course);
}


// Task 7: Attendance System
console.log("Task 7");
let status = "present";

switch(status){
  case "present":
    console.log("Welcome");
    break;
  case "absent":
    console.log("Mark Absent");
    break;
  case "leave":
    console.log("Approved Leave");
    break;
  default:
    console.log("Invalid Status");
}


// Task 8: Login System
console.log("Task 8");
let username = "admin";
let password = "1234";

if(username === "admin" && password === "1234"){
  console.log("Login Success");
} else {
  console.log("Invalid User");
}