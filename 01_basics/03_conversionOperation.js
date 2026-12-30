//  output => node 01_basics/03_conversionOperation.js


let score = 33

// way to check the type of varible
console.log(typeof score);
console.log(typeof(score));

// if we have to convert any type into another it is also possible in it

let value = "33abc"
console.log(typeof (value));

let valueInNumber = Number(value)
console.log(typeof(valueInNumber))
console.log(valueInNumber)

// this is the issue in javascript as string "33abc" is converted into number but it is showing Nan "not a number"



// "33" => 33
// "33abc" => NaN
// "true" => 1
// "false" => 0


// if we convert it into boolean

let isLoggedIn = "1"

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)
console.log()

// 1 => true
// 0 => false
// "" => false
// "garvit" => true


// ******************  operations *****************

let int = 3
let negint = -int
console.log(negint)


console.log(2+2)
console.log(2-2)  
console.log(2*2)
console.log(2**2)
console.log(2/2)
console.log(2 % 2)


console.log("1" + 2)
console.log(1 + "2")
console.log("1" + "2")
console.log(1 + "2" + 2)
console.log(1 + 2 + "2")


// code should be like anyone can understand that just by watching

console.log(+true);
onslotchange.log(+"");

// js has these type of items too but they are not recomended to use



// after this you should study prefix and postfix from mdn
// link - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment