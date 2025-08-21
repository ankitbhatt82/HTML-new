let button= document.getElementById("btn")
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events
btn.addEventListener("click", ()=>{
    document.querySelector(".box").innerHTML = "mujhe mara ggya h, sataya gaya h"
})
document.addEventListener("keydown", (e)=>{
    console.log(e.key)
})