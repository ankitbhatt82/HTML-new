// let age = prompt("enter your age.")

// if (age>=18) {
//     console.log(alert("you can drive."))
// } else {
//     console.log(alert("you cannot drive, you are below 18."))
// }
// let ageAgain = confirm("do you want to enter your age again")
// while(!ageAgain == false) {
//     let age = prompt("enter your age.")

// if (age>=18) {
//     console.log(alert("you can drive."))
// } else {
//     console.log(alert("you cannot drive, you are below 18."))
// }
// }
// function confirmAge() {
//     let age = parseInt(prompt("enter your age."))
//     if(age<0){
//         console.error("you made a mistake, age can't be negative.")
//     }

//     if (age >= 18) {
//         console.log(alert("you can drive."))
//     } else {
//         console.log(alert("you cannot drive, you are below 18."))
//     }
//     let ageAgain = confirm("do you want to enter your age again")
//     if(ageAgain==true){
//         confirmAge();
//     }
//     // else{

//     // }
// }

// confirmAge();
function colorPick(){
    let bgcolor = prompt("enter the color name you want in your webpage ");

    document.body.style.backgroundColor=bgcolor;
}
colorPick();


function urlRedirect(){
    let number = prompt("enter a number")

    if(!isNaN(number) && (number!==null)){
        number =  parseInt(number);

    }

    if (number>4) {
        window.location.href = "https://www.twitter.com"
    } else {
        alert("the number you entered is not greater than 4.")
    }

}
urlRedirect();

