class Animal{
    constructor(name){
        this.name= name;
        console.log("object is created")
    }
    eats(){
        console.log("I am eating.")
    }
    runs(){
        console.log("I am running.")
    }
}
class Lion extends Animal{
    constructor(name){
        super(name)
        console.log("sun bhen te lun autat m")
    }
    roars(){
        console.log("sherrr,jadoo hi kahde, or sun cheetah hi kah de")
    }
    eats(){
        console.log("aaj sher bhookha soega") //method overriding
    }
}
let a= new Animal("ballu")
console.log(a.name);
console.log(a);

let l= new Lion("sherrr")
// console.log(l.name);
console.log(l);
l.roars()
l.eats()
console.log(a instanceof Lion)
console.log(l instanceof Animal)