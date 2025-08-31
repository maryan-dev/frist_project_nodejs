let counter = 1; 

function Getid() {
  return counter++; 
}

let students = [
  { id: Getid(), name: "mariam ali", school: "Sos", age: 25, grade: "A" },
  { id: Getid(), name: "miirshe isse ", school: "uofm", age: 24, grade: "B" },
  { id: Getid(), name: "ahmed ali", school: "harvard", age: 23, grade: "C" },
    { id: Getid(), name: "naimo ali", school: "somali", age: 29, grade: "D" },

];

module.exports = {
  // get - Show all students
  async findall() {
    return students;
  },

  // get - Show student by id
  async findById(id) {
    return students.find(onestudent => onestudent.id === Number(id)); 
  },

  // add new student
  async add_studentid({ name, school, age, grade }) {
    const newstudent = { id: Getid(), name, school, age, grade };
    students.push(newstudent);
    return newstudent;
  },

  // update student
  async update(id, changes) {
    const student = students.find(student => student.id === Number(id));
    if (!student) return null;

    const updatedStudent = { ...student, ...changes, id: Number(id) };
    students = students.map(s => (s.id === Number(id) ? updatedStudent : s));

    return updatedStudent;
  },

  // delete student
  async deleteStudent(id) {
    const student = students.find(student => student.id === Number(id));
    if (!student) return null;

    students = students.filter(s => s.id !== Number(id));
    return student;
  }
};
