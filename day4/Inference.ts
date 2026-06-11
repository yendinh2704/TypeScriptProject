let x = 20;
let y = "Hello World";
let z = true;
console.log("type of x is " + typeof x);
console.log("type of y is " + typeof y);
console.log("type of z is " + typeof z);

class Person {
    name = "Shahid";
    age = 35;
}
const p = new Person();
//Prints name and age
console.log(`${p.name}, ${p.age}`);


function add(x = 10, y = 30) {
    return x + y;
}
let res = add(2,3);
console.log(res);

window.onmousedown = function(mouseEvent) {
    console.log(mouseEvent.button);
}