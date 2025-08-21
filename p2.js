let age = 17
if (age>10 && age<20){
console.log('age lies between 10 and 20')
}
else{
console.log("age does not lie between 10 and 20")
}


let num1=23
if (num1%2==0 && num1%3==0){
    console.log(num1, "is divided by both 2 and 3")
}
else if(num1%2==0 && num1%3!=0){
    console.log(num1, "is divided by 2 but not by 3")
}
else if(num1%2!=0 && num1%3==0){
    console.log(num1, "is divided by 3 but not by 2")
}
else{
    console.log(num1, "is neither divided by 2 nor 3")
}

let age2=12
console.log(age2>18 ? "you can drive" : "you cannot drive")