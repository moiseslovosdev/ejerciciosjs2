import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el precio de su producto: ", function(price){
    rl.question("Ingrese el procentaje de descunto del producto: ", function(descount){
        console.log(`Su pago total por su producto es igual a: $${(parseFloat(price) - (parseFloat(price) * parseFloat(descount)/100)).toFixed(2)}.`);
        rl.close();
    });
});