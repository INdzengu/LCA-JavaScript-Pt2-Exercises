var globalCount = 0;

function count(y) {
  let x = 5;
  x = x + y;
  return x;
}

console.log(count(5));

function modifyGlobalCount(z) {
  let localResult = count(z);
  globalCount = globalCount + z;
  return {
    updatedGlobalCount: globalCount,
    localCountResult: localResult,
  };
}

console.log(modifyGlobalCount(10));

function Student(name, grade, age, school) {
  this.name = name;
  this.grade = grade;
  this.age = age;
  this.school = school;
}

let student1 = new Student("Iviwe", 12, 20, "COSAT");
let student2 = new Student("Avumile", 11, 22, "Manyano");
let student3 = new Student("Sinalo", 8, 15, "COSAT");

console.log(student1);
console.log(student2);
console.log(student3);

let COSAT = {
  name: "COSAT",
  location: "Cape Town",
  stats: {
    totalStudents: 150,
    totalTeachers: 10,
  },
};

console.log(COSAT);
