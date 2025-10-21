
const { randomUUID } = require('node:crypto')

class Students {
    constructor(name){
        this.id = randomUUID();
        // this.id = 1;
        this.name = name;
        this.votes = 0;
    }
}

module.exports = Students;