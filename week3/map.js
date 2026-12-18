//map()  การสร้าง Array ใหม่ จาก Array เดิม
const numbers = [ 1, 2, 3];
const double = numbers.map( (num) => { return num * 2 } )
console.log(double);
console.log(numbers);


//filter()
const computers = [
    { ram: 4, hdd: 100},
    { ram: 8, hdd: 200},
    { ram: 16, hdd: 300},
    { ram: 32, hdd: 400 }
];
const iHaveCpu = computers.filter( (computer) => computer.ram === 32 );
console.log(iHaveCpu);

const newCom = computers.filter( 
    (com) => com.ram > 16,
);




