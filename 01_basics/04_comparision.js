// when we use comparition oppraters you should use same data types

// as you can compare numbers by yours self too for an example

console.log(2 > 1);
// true

// but if we use different data types

console.log("2" > 1);
// true
console.log("02" > 1);
// true
console.log("02" > "1");
//false


// SOME IMPORTANT CASSES
// you should avoid the use of these 

console.log(null > 0);
//false
console.log(null == 0);
//false
console.log(null >= 0);
//true


console.log(undefined >= 0)
//false
console.log(undefined == 0);
//false
console.log(undefined > 0);
//false



// difference between == and ===

//in == only value is cheacked but in === value as well as data type is also cheaked