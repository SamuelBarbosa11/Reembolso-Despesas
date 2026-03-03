const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

amount.oninput = function() {

    let value = amount.value.replace(/\D/g, "");
    
    value =  Number(value) / 100; // transformando em centavos

    amount.value = formatCurrencyBRL(value); // formatando o valor no padrão BRL
}

function formatCurrencyBRL(value) {
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })

    return value;
}

form.onsubmit = function(event) {
    event.preventDefault()
}

