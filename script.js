document.addEventListener('DOMContentLoaded', function() {

    function somar(a, b) {
        return a + b;
    }

    function subtrair(a, b) {
        return a - b;
    }

    function multiplicar(a, b) {
        return a * b;
    }

    function dividir(a, b) {
        if (b === 0) {
            return 'Divisão por zero não é permitida';
        }
        return a / b;
    }

    document.querySelector('#btnSomar').addEventListener('click', function() {
        let valor1 = Number(document.querySelector("#valor1").value);
        let valor2 = Number(document.querySelector("#valor2").value);
        let resultado = somar(valor1, valor2);
        document.querySelector('#resultado').textContent = resultado;
    });
    
    document.querySelector('#btnSubtrair').addEventListener('click', function() {
        let valor1 = Number(document.querySelector("#valor1").value);
        let valor2 = Number(document.querySelector("#valor2").value);
        let resultado = subtrair(valor1, valor2);
        document.querySelector('#resultado').textContent = resultado;
    });
    
    document.querySelector('#btnMultiplicar').addEventListener('click', function() {
        let valor1 = Number(document.querySelector("#valor1").value);
        let valor2 = Number(document.querySelector("#valor2").value);
        let resultado = multiplicar(valor1, valor2);
        document.querySelector('#resultado').textContent = resultado;
    });
    
    document.querySelector('#btnDividir').addEventListener('click', function() {
        let valor1 = Number(document.querySelector("#valor1").value);
        let valor2 = Number(document.querySelector("#valor2").value);
        let resultado = dividir(valor1, valor2);
        document.querySelector('#resultado').textContent = resultado;
    });
    document.querySelector('#btnResetar').addEventListener('click', function() {
        document.querySelector('#resultado').textContent = '0';
        document.querySelector("#valor1").value = '';
        document.querySelector("#valor2").value = '';
    });
    

});
