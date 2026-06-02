// Global variable
const globalCount = 0;
// Function that demonstrates local scope
function LocalScope () {
  let localCount = 10;
  console.log("Inside function - localCount:", localCount);
  console.log("Inside fucntion - globalCount:", globalCount);
}
// Function that modifies both variables
function modVariables () {
  globalCount += 5;
  console.log("Global modified inside function:", globalCount);

  let localVar = 100;
  localVar += 20;
  console.log("local variable modified:", localVar);
}
// Student constructor fucntion
function Student (name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;
  // method inside constructor
  this.introduce = function () {
    return `Hi, I'm ${this.name}, ${this.age} years old, studying ${this.course}`;
  };
}
// student instances
const student1 = new Student ("Lisekho", 24, "Software Development");;
const student2 = new Student ("Khanya", 19, "Data Science");
const student3 = new Student ("Siwaphiwe", 25, "Web Design");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());
// Object literal with nested properties
const Portfolio = {
  owner: "Lisekho Smith",
  year: 2026,
  projects: {
    project1: {
      name: "Portfolio Website",
      tech:["HTML", "CSS", "JavaScript"]
    }
  }
};