// 🧮 Calculadora — Los alumnos implementan cada función
function suma(a, b) {
    let resultado = a + b;
    return resultado;
}

function resta(a, b) {
    let resultado = a - b;
    return resultado;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    } else {
        let resultado = a / b;
        return resultado;
    }
}

function multiplica(a, b) {
    let resultado = a * b;
    return resultado;
}

module.exports = { suma, resta, divide, multiplica };