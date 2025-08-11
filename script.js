function isInteger(str) {
    const num = Number(str);
    return !isNaN(num) && Number.isInteger(num) && num > 0;
}

function factorial(num){
    let fact = 1;
    for (let index = 1; index <= num; index++) {
        fact *= index;
    }
    return fact;
}

document.addEventListener("DOMContentLoaded", () => {
    console.log("Inicio.");

    document.getElementById("calc").addEventListener("click", (e) => {
        let value = document.getElementById("value");
        console.log("El valor del usuario es: " + value.value);

        if (isInteger(value.value)) {
            console.log("El valor es correcto");
            let fact = factorial(value.value);
            console.log("El factorial de " + value.value + " es: " + fact);
            let result = document.getElementById("result");
            result.value = fact;
        } else {
            console.log("El valor no es correcto");
            alert("El valor: " + value.value + " no es correcto, debe ser numerico y entero positivo");
            value.value = "";
        }
    })

})