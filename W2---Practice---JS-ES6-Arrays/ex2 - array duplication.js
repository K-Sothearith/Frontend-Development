// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An", lastName : "Ouk", age: 20, batch: 2 },
  { firstName: "Bình", lastName : "Mas", age: 22, batch: 2 },
  { firstName: "Cẩm", lastName : "Qi", age: 21, batch: 3 },
  { firstName: "An", lastName : "Kirk", age: 19, batch: 1 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {string} lastName - the student last name
 * @param {age} newAge  - the student new age
 * @param {number} batch - the student's current batch
 */
function updateStudentAge(firstName, lastName, newAge, batch) {
  let student = STUDENTS_DATA.find((s, index) => (
    (s.firstName === firstName) && (s.lastName === lastName) && (s.batch === batch)
  ))
  if (student) {
    let oldAge = student.age;
    student.age = newAge;
    console.log(`Student ${student.name}'s age has been updated from ${oldAge} to ${student.age}.\n`);
  } else {
    console.log("There's no student found with the same first name, last name and batch number.")
  }
}

// 1 - Update An age to 30
updateStudentAge("An", "Kirk", 30, 1);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
