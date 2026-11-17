const bcrypt = require('bcrypt')
const myPassword = 'entel-tentel trikatrei';
console.time("Time to generate salt:")
const salt = bcrYPT.genSaltSync(20)
console.log("siin on sool:" + salt)
console.timeEnd("Time to generate salt:" )

console.time("Time to generate hash: ")
const hashedPassword = bcrypt.hashSync(myPassword, salt);
console.log(myPassword + "on parool")
console.log(myPassword + "on hashitud parool")
console.timeEnd("Time to generate hash:" )
