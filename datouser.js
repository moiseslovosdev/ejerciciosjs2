import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese cualquier dato: ", function(dato){
    console.log(`Dato ingresado: ${dato}.\nEL resutado obtenido con parsefloat: ${parseFloat(dato)}\nEl valor retorando por isNan: ${isNaN(dato)}.`);
    rl.close();
});