//Exercise #01
//Buat program untuk menghitung BMI dgn menggunakan
//IIFE & Callback Function yang memiliki parameter &
//return value

//1.IIFE
let bmiouput = function (berat, tinggi) {
    let bmi = berat / (tinggi * tinggi);
    return bmi;
}(70, 1.75);
console.log("Hasil BMI (IIFE): ", bmiouput)
//2.CallBack Function

function hitungBMI(berat, tinggi, callback) {
    let bmii = berat / (tinggi * tinggi);
    return callback(bmii);
}

let kategori = hitungBMI(53.5, 160, function(bmii) {
    return bmii
})

console.log("Hasil BMI (CallBack): " + kategori)
