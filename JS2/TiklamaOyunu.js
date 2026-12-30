let say=0;
let hedef=10;
function arttir(){
    if(say==hedef)
    say++;
    document.getElementById("buton1").textContent=say;
    document.getElementById("buton1").className="hedef";
}
function sifirla(){
    say=0;
    document.getElementById("buton1").textContent=say;
    document.getElementById("buton1").className="";
}
function ekrandagoster(){
    document.getElementById("buton1").textContent=say;
}