const {suma} = require('./index');
const resultado = suma(2, 3);

if (resultado === 5) {
    console.log('Test passed');
    process.exit(0);
} else {
    console.log('Test failed');
    process.exit(1);
}