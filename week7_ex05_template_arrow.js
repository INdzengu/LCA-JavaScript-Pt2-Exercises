let name = "Iviwe";
let highSchool = "COSAT";

let learnerAlert = `Molo, ${name}!
Congratulations on completing your Matric at ${highSchool}!
You are now a learner at LCA!`;

console.log(learnerAlert);

function generateStudentCard(name, school) {
  return `
    <div class="card">
        <h3>${name}</h3>
        <p>School: ${school}</p>
    </div>`;
}

let youthCodeStudents = [
  { name: "Iviwe", school: "COSAT", data: 150 },
  { name: "Liyema", school: "Khayelitsha High", data: 350 },
  { name: "Thando", school: "Sea Point High", data: 50 },
];

let finalRosterHTML = "";

for (let i = 0; i < youthCodeStudents.length; i++) {
  let student = youthCodeStudents[i];
  finalRosterHTML += generateStudentCard(
    student.name,
    student.school,
    student.data,
  );
}

console.log("Generated HTML:\n", finalRosterHTML);

const welcomeLearner = (name) => `Molo, ${name}!`;
console.log(welcomeLearner("Sipho"));

const getRooibosPrice = (qty) => qty * 20;

let orders = [1, 3, 5];

orders.forEach((qty) => {
  console.log(`Price for ${qty} cup(s) of Rooibos: R${getRooibosPrice(qty)}`);
});
