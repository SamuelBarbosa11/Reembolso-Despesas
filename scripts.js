const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');
const expenseList = document.querySelector('aside ul');
const expensesQuantity = document.querySelector('aside header p span');
const expensesTotal = document.querySelector('aside header h2');

// Corrige o valor da despesa a cada input
amount.oninput = function() {

    let value = amount.value.replace(/\D/g, "");
    
    value =  Number(value) / 100; // transformando em centavos

    amount.value = formatCurrencyBRL(value); // formatando o valor no padrão BRL
}

// função de formatar moeda para padrão BRL
function formatCurrencyBRL(value) {
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })

    return value;
}

// Click no "adicionar Despesa" cria um objeto para o novo item
form.onsubmit = function(event) {
    event.preventDefault() // previne comportamento padrão(recarregar pagina)

    // Cria um objeto com detalhes da nova despesa
    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date()
    }

    expenseAdd(newExpense);
}

// função de adicioanr item na lista
function expenseAdd(newExpense) {
    try {
        // Criar novo elemento(li) para colocar na lista(ul)
        const expenseItem = document.createElement('li');
        expenseItem.classList.add("expense");

        // Criando o icone da despesa
        const expenseIcon = document.createElement('img');
        expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
        expenseIcon.setAttribute("alt", newExpense.category_name);

        // Criando a div de informações
        const expenseInfo = document.createElement('div');
        expenseInfo.classList.add('expense-info');

        // Criando nome da despesa
        const expenseName = document.createElement('strong');
        expenseName.textContent = newExpense.expense;

        // Criando categoria da despesa
        const expenseCategory = document.createElement('span');
        expenseCategory.textContent = newExpense.category_name;

        expenseInfo.append(expenseName, expenseCategory); // Construindo a div

        // Criando span de custo
        expenseAmount = document.createElement('span');
        expenseAmount.classList.add("expense-amount");
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

        // Criando icone de remover item (X)
        const removeIcon = document.createElement('img');
        removeIcon.classList.add("remove-icon");
        removeIcon.setAttribute("src", "img/remove.svg");
        removeIcon.setAttribute("alt", "remover");

        // Colocando os sub-elementos dentro da li
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);
        // Colocando na lista
        expenseList.append(expenseItem);

        // Limpa os inputs
        formClear();

        // Atualiza os totais
        updateTotals();

    } catch (error) {
        alert("Não foi possível atualizar a lsita de despesas.");
        console.log(error);
    }
}

// função de atualizar o valor total de despesas
function updateTotals() {
    try {
        const items = expenseList.children;
        expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

        let total = 0;

        for(let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector('.expense-amount');

            // Remove caracteres não númericos e substitui a virgula pelo ponto
            let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",",".");
            value = parseFloat(value);

            if(isNaN(value)) {
                return alert("Não foi possivel calcular o total, o valor não parece ser um número");
            }

            total += value;
        }

        // Criando a span para adicionar o R$ formatado
        const symbolBRL = document.createElement('small');
        symbolBRL.textContent = "R$"

        total = formatCurrencyBRL(total).toUpperCase().replace("R$", "");

        expensesTotal.innerHTML = "";
        expensesTotal.append(symbolBRL, total);

    } catch(error) {
        console.log(error);
        alert("Não foi possível atualizar os totais");
    }
}

// Evento de click nos itens da lista
expenseList.addEventListener("click", function(event) {
    // Click no X de remover item
    if (event.target.classList.contains("remove-icon")) {
        // Obtém a li pai do elemento clicado
        const item = event.target.closest(".expense");
        item.remove();
        updateTotals();
    }
})

// Função de limpar os inputs
function formClear() {
    expense.value = "";
    category.value = "";
    amount.value = "";

    // Coloca o foco no input de amount
    expense.focus();
}