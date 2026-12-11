console.log("Mäng algas!");


const playerName = "Merisiga";
let playerx = 1;
let playery = 1;
console.log("Merisiga on asukohal x:" + playerx + " y:" + playery);

document.addEventListener("keydown", function(event) {
    if (event.key == "ArrowRight") playerx += 1;
    if (event.key == "ArrowLeft") playerx += -1; 
    if (event.key == "ArrowUp") playery += 1;
    if (event.key == "ArrowDown") playery += -1;    
    console.log("Merisiga on asukohal x:" + playerx + " y:" + playery);
})