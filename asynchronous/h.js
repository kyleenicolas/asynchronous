const student = [
  { name: "lorie", age: 21, grade: "1.00" },
  { name: "marie", age: 22, grade: "2.00" },
  { name: "payie", age: 23, grade: "1.00" },
  { name: "norie", age: 24, grade: "1.75" },
  { name: "korie", age: 25, grade: "1.25" }
];

const hasFailingGrades = student.some(s => parseFloat(s.grade) >= 3.00);

console.log("Are there any students with failing grades?", hasFailingGrades);
