//Rest Parameter & Spread Operator
//1. Rest Parameter
//a. Rest Parameter bertipe data array
// const funct1  = (param1, param2, param3, param4, param5) => {
//     console.log(param1, param2, param3, param4, param5);
// }

// funct1(1,2,3);

// const funct1 = (...rest) => {
//     console.log(rest);
// }

// funct1(1,2,3,4,5,6,7,8,9,10,11,12);

//Mini Exercise
//Buatlah fungsi yang dapat menjumlahkan semua nilai
//pada argument fungsi

//cara chat GPT
// Fungsi dengan rest parameter
const sumAll = (...numbers) => {
    return numbers.reduce((total, num) => total + num, 0);
};

// Coba panggil
console.log(sumAll(1, 2, 3));                // Output: 6
console.log(sumAll(5, 10, 15, 20));          // Output: 50
console.log(sumAll(1,2,3,4,5,6,7,8,9,10));  // Output: 55

//cara sir
const penjumlahan = (...rest) => {
    let hasil = 0
    rest.forEach((item) => (hasil += item));
    console.log(hasil);
}

penjumlahan(1,2,3,4,5,6,7,8,9,10,11);

//2.Spread Operator
//Berkaitan dengan Array & Object
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(...numbers);

//Kegunaan Spread Operator pada array
//1. Duplikasi array
const numbers2 = [...numbers];
console.log(numbers2);

//2. Menggabungkan array
let arr1 = [1, 2, 3];
let arr2 = [ 4, 5, 6];
let arr3 = [7, 8, 9];

let combinedarr1 = arr1.concat(arr2, arr3);
console.log(combinedarr1);
let combinedarr2 = [...arr1, ...arr2, ...arr3]
console.log(combinedarr2)

//Kegunaan Spread Operator pada object
//1. Duplikasi Object
const student1 = {
    fullName: "John",
    status: " active",
};
console.log(student1)

const student2 = {...student1, addres: "Manado"}
console.log(student2);

//2. Menggabungkan Object
let obj1 = {a: 1, b: 2};
let obj2 = {a: 3, b: 4};

let combinedObject = {...obj1, ...obj2};
console.log(combinedObject);