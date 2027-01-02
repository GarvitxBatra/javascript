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

//in == only value is cheacked but in === value as well as data type is also checked 

// it is prefered to use === in any code which maked more sence if we use typesript

// so in case of typescript we generally use "triple-equal's-too"(===)



// me garvit batra hwo is using all this as an artish and doing what ever he wants 


// two types of data types

// a) Primitive
// types :string , number , boolean , null , undefined , symbol (to make variable unique) , BigInt

// b) Reference (Non -Primitive)
// types : Array , objects , Functions   
                                                                                 
