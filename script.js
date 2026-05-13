const student = { name: "Ivan", age: 21, skills: ["js", "css"] };

const {name, age} = student
console.log(name); 
console.log(age);

const { skills: [js, css] } = student;
console.log(js); 
console.log(css); 

function printStudent({name, age}) {
    console.log(`Student ${name}, age ${age}`);
}
printStudent(student);
function sumAndMultiply(firstParam, ...restParams) {
    const sum = restParams.reduce((acc, current) => acc + current, 0);
    return sum * firstParam;
}
console.log(sumAndMultiply(2, 1, 2, 3));

const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const arrraySixth = [...arraySecond, ...arrayFourth, ...arrayFirst, ...arrayFiveth, ...arrayThird];
console.log(arrraySixth);

