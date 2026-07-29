import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el precio unitario de su producto: ", function(price){
    rl.question("Ingrese la cantidad de productos a comprar: ", function(amount){
        console.log(`El total a pagar por ${amount} productos es igual a: $${(parseFloat(price) * parseFloat(amount)).toFixed(2)}.`)
        rl.close();
    });
});