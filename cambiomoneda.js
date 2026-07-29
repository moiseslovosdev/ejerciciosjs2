import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la cantidad de dolares: ", function(dollars){
    console.log(`El equivalente a euros: ${(parseFloat(dollars) * 0.88).toFixed(2)}.`)
    rl.close();
});