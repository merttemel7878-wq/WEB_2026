function hesapla() {
    var not1 = parseFloat(document.getElementById("not1").value);
    var not2 = parseFloat(document.getElementById("not2").value);
    var not3 = parseFloat(document.getElementById("not3").value);

    let ortalama = (not1 + not2 + not3) / 3;

    if(ortalama >= 50) {
        document.getElementById("sonuc").innerHTML = "Tebrikler, geçtiniz! Ortalamanız: " + ortalama.toFixed(2);
    }
    else
    {
        document.getElementById("sonuc").innerHTML = "Maalesef, kaldınız. Ortalamanız: " + ortalama.toFixed(2);
    }