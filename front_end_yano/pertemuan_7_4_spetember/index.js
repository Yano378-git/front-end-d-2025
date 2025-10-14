//JavaScript Conditional & Loop
//1. JavaScript Conditional

//if - else
// let suhu = 35
// if (suhu >= 38){
//     console.log("Suhu Panas");
// } else {
//     console.log("Suhu Normal");
// }

// //if - else if - else
// //Jika nilai 91 - 100 Tampilkan A
// //Jika nilai 81 - 90 Tampilkan B
// //Jika nilai 71 - 80 Tampilkan C
// //Jika Nilai <= 70 Tampilkan D
// let nilai = 80;
// if (nilai >= 91 && nilai <= 100){
//     console.log("Grade A");
// } else if(nilai >= 81 && nilai <= 100){
//     console.log("Grade B");
// } else if(nilai >= 71 && nilai <= 80){
//     console.log("Grade C");
// } else if(nilai <= 70){
//     console.log("Grade D");
// }else {
//     console.log("Out of range");
// }

//Switch-case
// let hari = 6
// switch(hari){
//     case 1: // if (hari === 1)
//         console.log("Hari Minggu");
//         break;
//     case 2:
//         console.log("Hari Senin");
//         break;
//     case 3:
//         console.log("Hari Selasa");
//         break;
//     case 4:
//         console.log("Hari Rabu");
//         break;
//     case 5:
//         console.log("Hari Kamis");
//         break
//     case 6:
//         console.log("Hari Jumat");
//         break;
//     case 7:
//         console.log("Hari Sabtu");
//         break;
//     default:
//         console.log("Out of Range");
//         break;
// }

//2. JavaScript Loop

//for loop
// for (let i = 1; i <= 10; i++) {
//     console.log("Perulangan Ke = " + i);
// }

// //while loop
// let y = 1;
// while (y <= 10) {
//     console.log(y);
//     y++;
// }

// do while loop 
//infinite loop
// let q = 1;
// do {
//     console.log(q);
//     q++;
// } while (q <= 10);

let numbers = [1, 2, 3, 4, 5];
// console.log(numbers);
// for (let i = 0; i < numbers.length; i++) {
//     console.log(numbers[i]);
// }

//Built-in method Array
//1. forEach()
// numbers.forEach(function (value) {
//     console.log(value);
// });

// //2. Map ()
// numbers.map(function (value) {
//     console.log(value);
// });

// let output = numbers.map(function (value) {
//     return value + 2;
// });

// console.log(output);
//3. filter()
// let output = numbers.filter(function (value) {
//     return value + 2;
// });
// console.log(output);

//4. Find ()
// let output = numbers.find(function (value) {
//     return value + 2;
// });
// console.log(output);

//5. Reduce
let output = numbers.reduce(function (value) {
    return value + 2;
});
console.log(output);