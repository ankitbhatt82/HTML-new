// console.log('hello world!');
// console.log(document.body.childNodes);
// // var3=document.body.childNodes;
// console.log(document.body.childNodes[1].childNodes);
// let var1= document.body.childNodes[1];
// let var2= document.body.childNodes[1].childNodes;
// console.log(var1.firstChild, var1.lastChild);
// console.log(var2[1],var2[2]);

// console.log(document.body.childNodes[1].childNodes[3].Style.backgroundcolor="green");
// console.log('xdffxyfxycuyfcgyhc');
// console.log(document.body.firstElementChild.firstElementChild);
// console.log(document.body.firstElementChild.children[2]);
// // console.log(document.body.firstElementChild.children[3].nextElementSibling);
// var3=document.body.firstElementChild;
// // console.log(document.body.firstElementChild.children[3])
// // let var3=document.body.firstElementChild.firstElementChild;
// console.log(document.body.firstElementChild.firstElementChild.parentElement);
// // let var3=document.body.childNodes[1].




console.log(document.body.childNodes);
console.log(document.body.childNodes[0]);
console.log(document.body.childNodes[1]);
console.log(document.body.firstElementChild.children[3]);//will print 4th element
console.log(document.body.firstElementChild.children[3].parentElement);
console.log(document.body.firstElementChild.children[3].previousElementSibling);//will print previous element
console.log(document.body.firstElementChild.children[3].previousSibling);//will print textnode
console.log(document.body.childNodes[1].childNodes);//childnodes includes all the nodes.
console.log(document.body.childNodes[1].children);//children only include element nodes.
let abc = document.body.childNodes[1];
console.log(abc);
console.log(abc.firstElementChild.style.backgroundColor="yellow");

