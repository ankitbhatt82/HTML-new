// console.log(typeof(document));
// console.log(typeof(window));
// let abc = document.querySelectorAll(".bkl");
// abc.forEach(e=> {
//     e.style.color = "rgb(123,178,190)";
// })

// console.log(document.body.children);
// console.log(document.body.children[0]);
// console.log(document.body.children[0].children);
// console.log(document.body.children[0].children[0]);
// // console.log(document.body.children[0].children[0].children[1].style.backgroundColor="yellow");
// // console.log(document.body.children[0].children[0].children[2].style.backgroundColor="yellow");
// console.log(document.body.children[0].children[0].firstElementChild.style.backgroundColor="yellow");
// console.log(document.body.children[0].children[0].lastElementChild.style.backgroundColor="yellow");


let items = document.querySelectorAll(".navbar li");
items.forEach(e => {
    e.style.backgroundColor="yellow";
    e.querySelector("a").style.color="pink";
});





