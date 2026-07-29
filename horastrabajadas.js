import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el nombre del empleado: ", function(name){
    rl.question("Ingrese la cantidad de horas trabajadas: ", function(horas){
        rl.question(`Ingrese el pago por hora del trabajador ${name}: `, function(pagoporhora){
            console.log(`\n---Pago semanal---\n Del trabajador ${name}, por ${horas} horas trabajadas tendra un pago de: $${(parseFloat(horas) * parseFloat(pagoporhora)).toFixed(2)}.`);
            rl.close();
        });
    });
});