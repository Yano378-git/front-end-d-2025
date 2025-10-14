//JavaScript Fucntion
//Cara 2. Function declaration
// function greetings(){
//     console.log("Hello World")
// }
// greetings() //call function
// //Cara 2. Function expression
// const greetings2 = function(){
//     console.log("Hello World")
// }
// greetings2()//call function

//Function with input (argument & parameter)
//and output(return value)

//cara 1 
//ini bisa output di atas tidak eror
// function greetings(fullName){
//     return "Hello " + fullName
// }

// //         argument
// let output = greetings("John Doe")

// console.log(output)

// //cara 2
// //kalau cara ke 2 output nya di atas akan eror
// const greetings2 = function(fullName){
//     return "Hello " + fullName
// }

// let output2 = greetings2("Jane Doe")
// console.log(output2)

//Global, Local, Block Scope Variable
// let x = 10
// console.log(x)//10
// function func1(){
//     let y = 20//Local Variable
//     console.log(x) //10
//     console.log(y)//20
//     if(true){
//         let z = 30 //Block Variable
//         console.log(x) //10
//         console.log(y) //20
//         console.log(z) //30
//     }
//     console.log(z)//EROR
// }
// func1()

//Mini Exercise 
//Modifikasi mini exercise terakhir ttg menghitung BMI
//dengan menggunakan function dimana berat & tinggi 
//sebagai argument (input) dan BMI sebagai output
// let berat = 87
// let tinggi = 174
// function functi1(berat,tinggi){
//     return berat / (tinggi **2)
// }
// let outputt = functi1(berat , tinggi)
// console.log(outputt)

// function calculateBMI(berat, tinggi){
    
// }
// let output = calculateBMI(90, 1.7)
// console.log(ouput)
//Pelajari di rumha tentang IIFE & callback function