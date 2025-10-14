//Array & Object in JavaScript
//1.Array
//Cara mendeklarasikan array
//cara 1. Array Literal
let students = ["John Doe", "Jack", "Peter", "Bob"];
let john = ["John", 30, true, [80, 90, 100]];
//Cara 2. Kata Kunci "New"
let employees = new Array("John Doe", "Jack", "Peter", "Bob");

//Menampikan semua element array sekaligus
console.log(students);
//Menampilkan element array berdasarkan index
console.log(students[2]);
//Merubah element array berdasarkan index
john[2] = false;
console.log(john);
//Menampilkan element terakhir didalam array
console.log(students.length);
console.log(students[students.length -1]);

//Array Method
let array = [1, 2, 3, "Hello", false, true];
//1.toString() - Merubah array menjadi string
array.toString();
console.log(array.toString());
//2. Join()
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join("#"));
//3. Pop() - menghapus element terakhir
array.pop();
console.log(array);
// push() - tambah element terakhir
array.push("Selamat Sore");
console.log(array);
//5. shift() - hapus element pertama
array.shift();
console.log(array);
//6. unshift() - tambah element pertama
array.unshift("Selamat Sore");
console.log(array);
//7. Splice() - tambah/hapus element di tengah
array.splice(3,0,4,5,6);//index pertama mau tambah atau kurang dimana
//index ke 2 mau tambah 0 mau kurang 1-seterunya
//index ke 3 yang mau ditambahkan
console.log(array);
//8. slice() 
let number = array.slice(1, 4);
console.log(number);
// concat() - menggabungkan array
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let num3 = [7, 8, 9];
let combineNumbers = num1.concat(num2, num3);
console.log(combineNumbers);

//2. Object -> memiliki property & nilai

let johnObj = {
    fullName: 'John Doe',
    age: 30,
    isActive: true,
    grade: [80, 90 , 100],
    address: {
        street: "Jl. Arnold Mononutu",
        city: "Minahasa Utara",
        province: "Sulawesi Utara",
    },
    sayHello: function () {
        console.log("Hello my name is " + this.fullName);
    }
};
//Cara mengakses element dalam object
//cara 1. Dot notation
console.log(johnObj.fullName);
console.log(johnObj.grade[1]);
console.log(johnObj.address.street);
johnObj.sayHello();
//Cara 2. Bracket notation
console.log(johnObj["fullName"]);
console.log(johnObj["grade"][1]);
console.log(johnObj["address"]["street"]);
johnObj["sayHello"]();

johnObj.job = "Programmer"; // Jika property tdk ada maka akan ditambahkan
delete johnObj.isActive; // hapus property dlm object
console.log(johnObj);