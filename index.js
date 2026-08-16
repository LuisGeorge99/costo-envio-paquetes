const { Command } = require('commander');
const dayjs = require('dayjs');

const program = new Command();

program
  .name('costo-envio-paquetes')
  .description('Calcula el costo de envío de paquetes según peso y distancia.')
  .option('--peso <peso>', 'Peso del paquete en lb', parseFloat)
  .option('--distancia <distancia>', 'Distancia del envío en km', parseFloat)
  .parse(process.argv);

const options = program.opts();
const peso = Number.isFinite(options.peso) ? options.peso : 0;
const distancia = Number.isFinite(options.distancia) ? options.distancia : 0;

if (!peso || !distancia) {
  console.error('Debe indicar ambos parámetros: --peso <peso> --distancia <distancia>');
  process.exit(1);
}

const COSTO_BASE = 50;
let recargoPeso = 0;
let recargoDistancia = 0;

if (peso > 5) {
  const librasExcedentes = peso - 5;
  recargoPeso = librasExcedentes * 20;
}

if (distancia > 50) {
  const kmAdicionales = distancia - 50;
  recargoDistancia = kmAdicionales * 10;
}

const costoTotal = COSTO_BASE + recargoPeso + recargoDistancia;
const diasProcesamiento = 2;
const diasTransporte = Math.ceil(distancia / 100);
const fechaEntrega = dayjs().add(diasProcesamiento + diasTransporte, 'day').format('YYYY-MM-DD');

console.log(`Costo base: L${COSTO_BASE.toFixed(2)}`);
console.log(`Recargo por peso: L${recargoPeso.toFixed(2)}`);
console.log(`Recargo por distancia: L${recargoDistancia.toFixed(2)}`);
console.log(`Costo total: L${costoTotal.toFixed(2)}`);
console.log(`Fecha estimada de entrega: ${fechaEntrega}`);
