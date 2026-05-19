function goster() {
    let metn = document.getElementById("metnip").value;
    document.getElementById("netice").innerText = metn;
}
function hesabla(emeliyyat) {
    // 1. İnputlardan ədədləri götürürük
    let n1 = Number(document.getElementById("say1").value);
    let n2 = Number(document.getElementById("say2").value);
    let cavab;

    if (emeliyyat === '+') {
        cavab = n1 + n2; 
    } else {
        cavab = n1 - n2; 
    }
    document.getElementById("kalknetice").innerText = cavab;
}
let say = 0;
function deyis(vahid) {
    say += vahid;
    document.getElementById("saygac").innerText = say;
}
