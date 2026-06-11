//let age = 19;
//if (age >= 18) {
//    console.log("You are eligible to vote");
//}

let age: number = 17;
if (age >= 18) {
    console.log("You are eligible to vote");
} else { 
    console.log("You are not eligible to vote");
}

var grade: number = 85;
if (grade >= 90) {
    console.log("You got an A grade");
} else if (grade >= 80) {
    console.log("You got a B grade");
} else if (grade >= 70) {
    console.log("You got a C grade");
} else if (grade >= 60) {
    console.log("You got a D grade");
} else {
    console.log("You got an F grade");
}

var grade: string = "B";
switch (grade) {
    case "A": {
        console.log("Excellent");
        break;
    }
    case "B": {
        console.log("Good");
        break;
    }
    case "C": {
        console.log("Fair");
        break;
    }
    default: console.log("Unknown grade");
}