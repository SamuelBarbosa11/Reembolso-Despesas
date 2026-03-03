const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');
const expenseList = document.querySelector("aside ul");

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

    } catch (error) {
        alert("Não foi possível atualizar a lsita de despesas.");
        console.log(error);
    }
}