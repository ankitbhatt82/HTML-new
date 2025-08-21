const addItem=async (item)=>{
    await randomdelay();
    let div= document.createElement("div")
    div.innerHTML=item;
    document.body.append(div);
}
const randomdelay=()=>{
    return new Promise((resolve, reject)=>{
        timeout = 1 + 6*Math.random();
        setTimeout(() => {
           resolve() 
        }, timeout*2000);
    })
}
let text = ["initializing hacking...",
    "Reading your files...",
    "Password file detected...",
    "Sending password and all personal files to server...",
    "cleaning up..."]
    
    for(const item of text){
        addItem(item)
    }
    