const PESOPAQUETE = 10;
const DISTANCIAKM = 150;
const COSTOBASE = 50;
let costoBase =50;
let recargoPeso=0;
let recargoDistancia = 0;
const dayjs = require('dayjs');



if(PESOPAQUETE > 5){
    const librasExcedentes = PESOPAQUETE - 5;
    recargoPeso = librasExcedentes * 20;
}

if(DISTANCIAKM > 50){
    const KILOMETROSEXCEDE = DISTANCIAKM - 50;
    recargoDistancia = KILOMETROSEXCEDE * 10;
}


const COSTOTOTAL = COSTOBASE + recargoPeso + recargoDistancia;

const DIASPROCESAMIENTO = 2;
const DIASTRANSPORTE = Math.ceil(DISTANCIAKM / 100);
const DIASTOTALES = DIASPROCESAMIENTO + DIASTRANSPORTE;

const FECHAENTREGA = dayjs().add(DIASTOTALES, 'day').format('YYYY-MM-DD');

console.log(`Costo base: L${COSTOBASE.toFixed(2)}`);
console.log(`Recargo por peso: L${recargoPeso.toFixed(2)}`);
console.log(`Recargo por distancia: L${recargoDistancia.toFixed(2)}`);
console.log(`Costo total: L${COSTOTOTAL.toFixed(2)}`);
console.log(`Fecha de entrega: | ${FECHAENTREGA} |`);