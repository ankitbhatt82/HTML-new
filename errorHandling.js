let a = prompt("enter a number")
let b = prompt("enter another number")
// let sum = a + b  (this will concat these 2 number bcz these are in string)
if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("sorry we can not add this.")
}
let sum = parseInt(a) + parseInt(b);
// console.log("the sum is "+sum);
try {
    console.log("the sum is "+(sum*x));
} catch (error) {
    console.log("error aaa gya")
}
finally{
    console.log("ho gya complete")
}