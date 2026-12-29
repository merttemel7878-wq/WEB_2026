//alert("merhaba")
let sınav1 = prompt("1. sınav notunu giriniz: ");
let sınav2 = prompt("2. sınav notunu giriniz: ");
let ortalama = (parseInt(sınav1) + parseInt(sınav2)) / 2;
if (ortalama >= 50) {
    alert("Tebrikler, geçtiniz. Ortalamanız: " + ortalama);
} else {
    alert("Maalesef, kaldınız. Ortalamanız: " + ortalama);
}