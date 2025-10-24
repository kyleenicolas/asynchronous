const student = [
  { name: "lorie", age: 21, grade: "1.00" },
  { name: "marie", age: 22, grade: "2.00" },
  { name: "payie", age: 23, grade: "1.00" },
  { name: "norie", age: 24, grade: "1.75" },
  { name: "korie", age: 25, grade: "1.25" }
];

const studentNames = student.map(s => s.name);

console.log("List of all student names:");
console.log(studentNames);

