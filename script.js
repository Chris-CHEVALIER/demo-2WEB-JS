let students = []

function addStudent (studentName) {
  if (studentName !== '') {
    students.push(studentName)
  }
}

function isStudentExists (studentName) {
  let isExists = false
  students.forEach(student => {
    if (student === studentName) {
      isExists = true
    }
  })
  return isExists
}

addStudent('Sacha')
addStudent('Kiliann')
addStudent('Stella')
addStudent('Maïna')
addStudent('Célia')

console.table(students)

let searchedStudent = 'Kiliann'

if (isStudentExists(searchedStudent)) {
  console.log(searchedStudent + ' est dans ma base de données ! ✅')
} else {
  console.log(searchedStudent + " n'est pas dans ma base de données ! ❌")
}

let cosmo = {
  firstName: 'Cosmo',
  breed: 'Golden Retriever',
  age: 2,
  color: 'sable',
  gender: 'male'
}

console.log(cosmo)
document.write(
  "Mon chien s'appelle " +
    cosmo.firstName +
    ", c'est un " +
    cosmo.breed +
    ' de ' +
    cosmo.age +
    ' ans.<br>'
)

document.write(`Mon chien s'appelle ${cosmo.firstName}, c'est un ${cosmo.breed} de ${cosmo.age} ans.<br>`)
