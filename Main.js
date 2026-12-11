console.log("Mäng algas!");


const playerName = "Merisiga";
let playerx = 1;
let playery = 1;
let playerelud = 3;
console.log("Merisiga on asukohal x:" + playerx + " y:" + playery);
console.log("Merisiga on " + playerelud + " elu");

document.addEventListener("keydown", function(event) {
    let movementcheck = playerx + playery;
    if (event.key == "ArrowRight") playerx += 1;
    if (event.key == "ArrowLeft") playerx += -1; 
    if (event.key == "ArrowUp") playery += 1;
    if (event.key == "ArrowDown") playery += -1;    
    if (movementcheck != playerx + playery) {console.log("Merisiga on asukohal x:" + playerx + " y:" + playery)};
})

document.addEventListener("keydown", function(event) {
    let elucheck = playerelud;
    if (event.key === "d") {playerelud += -1}
    if (event.key === "h") {playerelud += 1}
    if (elucheck != playerelud) {console.log("Meriseal on " + playerelud + " elu")};
})