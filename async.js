// async function getData() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             resolve(455)
//         }, 3000);
//     })
// }
async function getData() {
    let x= await fetch('https://jsonplaceholder.typicode.com/posts/1')
    // .then((response) => response.json())
    // .then((json) => console.log(json));
    let data = await x.json();
    console.log(data);
}
async function main(){
console.log("loading module ")
console.log("do something else")
console.log("load data ")
// let data = getData();
let data =await getData(); //generally await ko async function k andar hi use kiya jata h but we can use it wouthout async function also.
console.log(data);
console.log("process data")
}
main()