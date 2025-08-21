// console.log("this is for loop")
// for (let i = 0; i <=6; i++) {
//     console.log(i*i);
// }

// const person = {
//     fname : "ankit",
//     lname : "bhatt",
//     roll : "21bca059"
// }
// let box="";
// for (let key in person) {
//     box += person[key]+" ";
    
// }

// console.log(box)

// const person2 = [ "ankit", "bhatt", "21bca059"]
   

// let box2="";
// for (let i of person2) {
    
//     box2 += [i]+" ";
// }

// console.log(box2)
// let j =0;
// let time10="";
// while (j<=10) {
//     time10 += j*10 +"\n";
//     j++;
// }
// console.log(time10)


// const studentmarks={}

// let subjects=["hindi", "engllish", "math", "science", "s.s.t"]

// for (let i = 0; i < subjects.length; i++) {
//     let subject = subjects[i];
//     let marks = prompt(`enter the marks for ${subject}`)
//     studentmarks[subject]= marks;
    
// console.log(studentmarks);
// let x=10;

// let num =prompt(`guess the correct number`)
// while(x!=num) {
//     num = prompt("try again");
// }
// }

// console.log("you have gussed the correct number.")




function meanOfNumbers(a,b,c,d,e) {
    let sum = a+b+c+d+e;
    let mean = sum/5;
    return mean;
}

let mean = meanOfNumbers(10,20,30,40,50)

console.log(mean)



