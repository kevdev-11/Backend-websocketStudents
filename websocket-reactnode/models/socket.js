const StudenList = require("./listStudents");

class Socket {
    constructor(io){

        this.io = io;
        this.studenList = new StudenList()
        this.socketEvents()
    }
    socketEvents(){
        // this.studenList.addStudent('Fabiola')
        // this.studenList.increaseVotes(1)
        // this.studenList.changeName(1,'Rene')
        //NECESITAMOS ESCUCHAR TODOS LOS CLIENTES QUE SE CONECTAN AL SERVIDOR
        this.io.on("connection", (socket) => {
            console.log("conexion lograda");
            socket.emit("current-students", this.studenList.getAllStudents());

            this.io.on('vote-students', (id)=> {
                this.studenList.increaseVotes(id);

                socket.emit("current-students", this.studenList.getAllStudents());
            })

            // this.io.on("vote-student", (id)=> {
            //     this.studenList.increaseVotes(id)
            // });
        })
        // console.log(this.studenList.lengthStudents())
    }
};

module.exports = Socket;