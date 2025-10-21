const Students = require("./student");

class StudenList {
    constructor(){
        this.students = [
            new Students('Carlo'),
            new Students('Valentino'),
            new Students('Amie'),
            new Students('Sara')
        ];
    }
    getAllStudents(){
        return this.students
    }
    lengthStudents(){
        return this.students.length
    }
    addStudent(name){
        const newStudent = new Students(name);
        this.students.push(newStudent)
        return this.students
    }
    removeStudent(id){
        this.students = this.students.filter((student) => student.id !== id)
    }
    increaseVotes(id){
       this.students = this.students.map(student => {
        let count = 1;
        if(student.id === id){
        student.votes += count;
        console.log(student.id)
        }

        return student;

       });

       console.log(this.students)

    }
    changeName(id, name){
       this.students = this.students.map(student => {
        if(student.id === id){
          student.name = name
        }

        return student;

       })
    }
}

module.exports = StudenList;