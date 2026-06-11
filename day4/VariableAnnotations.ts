let pName: string;
let pAge: number;
pName = "John Doe";
pAge = 35;
console.log(`Name of the person is ${pName}, his age is ${pAge}`);

function displayDetails(id: number, name: string) {
    console.log("ID:" + id);
    console.log("Name:" + name);
}
displayDetails(123, "John Doe");

function add(x: number, y: number): number {
    return x + y;
}   
console.log(add(2, 3));

interface Person {
    name: string;
    age: number;
}
const person: Person = {
    name: "John Doe",
    age: 35
};
console.log(`The person's name is ${person.name} and person's age is ${person.age}`);  