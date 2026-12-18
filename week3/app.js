// console.log('สวัสดีครับ');

// const name = "Nogear"
// console.log(` I'm ${name}`); 
// console.log(` I'm ${name}
//     and 400 years old`); 

// Arrow function
function addTwo( num1, num2) {
    return num1 + num2;
}
// const plusTwo = (num1, num2)   {
    // return num1 + num2;
// }
const plusTwo = (num1, num2)  => {
      return num1 + num2;
}
const plusTwoVersion2 = (num1, num2) => num1 + num2;




//ขอฟังชั่นแบบคูณ 4 รูปแบบ version 1-4
function multiplyTwoVersion1(num1, num2) {
    return num1 * num2;
}

const multiplyTwoVersion2 = function (num1, num2) {
    return num1 * num2;
};

const multiplyTwoVersion3 = (num1, num2) => {
    return num1 * num2;
};

const multiplyTwoVersion4 = (num1, num2) => num1 * num2;




//spread operator
let mx = Math.max(2, 4, 6, 8);
let mn = Math.min(2, 4, 6, 8);
console.log(mx);
console.log(mn);


const numbers = [100, 200, 400];
// console.log(Math.max(numbers)); //NaN
console.log(Math.max(...numbers));


const numOne =[10,20,30]
const numTwo =[40,50,60]
const total = [...numOne, ...numTwo]
console.log(total);


//rest parameter ...รวมเป็น array
function user (...userData){
    console.log(userData)
}
user("Nogear", "400", "Thailand", "Bangkok","play game");



function person(firstName, lastName, ...hobbies){
    console.log("lastName: ", lastName);
    console.log("firstName: ", firstName);
    console.log("hobbies: ", hobbies);
}
person("Nogear", "Changdee", "play game", "sleep");



const foo = ["one", "two", "three"];
const [ red, yellow, green] = foo;
console.log(red);
console.log(yellow);
console.log(green);



const student = {
    name: "Nogear",
    position: "Student",
    age: 400,
}
console.log(student);
const { name, position, age} = student
console.log(name);
console.log(position);
console.log(age);



