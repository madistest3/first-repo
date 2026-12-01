// main.js - mängu kood. Praegu ainult mängija andmed.

const playerName = "Aardekütt";
let playerX = 1;
let playerY = 1;

console.log("Mäng algas!");
console.log(playerName + " on kohal x = " + playerX + ", y = " + playerY);

// Samm paremale: x suureneb ühe võrra.
playerX = playerX + 1;
console.log("Pärast sammu paremale: x = " + playerX + ", y = " + playerY);