function applyGradient(){
    let c1 = document.getElementById("color1").value;
    let c2 = document.getElementById("color2").value;
    let c3 = document.getElementById("color3").value;
    let box = document.getElementById("box");
    box.style.background = `linear-gradient(to right, ${c1}, ${c2}, ${c3})`;
}