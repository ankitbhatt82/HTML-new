console.log('functions in javascript');
function animal(janwar) {
    console.log(janwar +" is very preety");
    console.log(janwar +" is very black in color. ");
    console.log(janwar +" is looking like a dangerous animal.");
    console.log(janwar +" is laughing.");
}
animal('dog');
animal('sheru');

function sum1(a,b) {
    console.log(a+b);
    // return (a+b);
}
result1=sum1(3,8);
console.log("the sum of these number is : "+result1);

function sum2(c,d) {
    // console.log(a+b);
    return (c+d);
}
result2=sum2(7,9);
console.log("the sum of these number is : "+result2);



function student(name, rollno) {
    console.log('my name is', name)
    console.log('my rollno. is', rollno)
}
student('ankit', '21bca059')
student('happy', '21bca025')
student('kartik', '21bca069')
student('hitesh', '21bca034')

const student1=(a)=>{
    console.log(a, 'is selected in the college cricket team ' )
}
student1('ankit')
student1('raman')
student1('sumit')