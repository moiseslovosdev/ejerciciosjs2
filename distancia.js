import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la cantidad de metros: ", function(metros){
    console.log(`${metros} metros a centimentros: ${(parseFloat(metros) * 100).toFixed(2)}cm`);
    rl.close();
});