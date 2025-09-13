// main.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function calculateAge(yearOfBirth) {
  const currentYear = new Date().getFullYear();
  return currentYear - yearOfBirth;
}

rl.question("Nhập tên của bạn: ", (name) => {
  rl.question("Nhập năm sinh của bạn: ", (year) => {
    const age = calculateAge(parseInt(year));
    console.log(`Xin chào ${name}, bạn ${age} tuổi.`);
    rl.close();
  });
});
