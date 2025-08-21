console.log("i am a student")
console.log("i am a teacher")
setTimeout(() => {
    console.log("kidda")
}, 2000);
console.log("i am good")
const callback= (arg) => {
  console.log(arg);
}

const loadScript = (src, callback) => {
  let sc=document.createElement("script");
  sc.src = src;
  sc.onload=callback("Ankit");
  document.head.append(sc)
}
loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback)
