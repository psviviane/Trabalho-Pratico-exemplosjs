const swap = (vetor, pos1, pos2) => {
    let aux = vetor[pos1];
    vetor[pos1] = vetor[pos2];
    vetor[pos2] = aux;
};

const shuffle = (vetor, trocas) => {
    for (let i = 0; i < trocas; i++) {
        let pos1 = Math.floor(Math.random() * vetor.length);
        let pos2 = Math.floor(Math.random() * vetor.length);
        swap(vetor, pos1, pos2);
    }
};

const bubble_sort = (vetor) => {
    let n = vetor.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (vetor[j] > vetor[j + 1]) {
                swap(vetor, j, j + 1);
            }
        }
    }
};

const selection_sort = (vetor) => {
    let n = vetor.length;

    for (let i = 0; i < n - 1; i++) {
        let menor = i;

        for (let j = i + 1; j < n; j++) {
            if (vetor[j] < vetor[menor]) {
                menor = j;
            }
        }

        if (menor !== i) {
            swap(vetor, i, menor);
        }
    }
};

const quick_sort = (vetor, inicio, fim) => {
    if (inicio < fim) {
        let pivot = particionamento(vetor, inicio, fim);
        quick_sort(vetor, inicio, pivot - 1);
        quick_sort(vetor, pivot + 1, fim);
    }
};

const particionamento = (vetor, inicio, fim) => {
    let pivo = vetor[fim];
    let i = inicio - 1;

    for (let j = inicio; j < fim; j++) {
        if (vetor[j] < pivo) {
            i++;
            swap(vetor, i, j);
        }
    }

    swap(vetor, i + 1, fim);
    return i + 1;
};

// FUNÇÕES DO HTML: não solicitadas, mas necessárias
function add() {
    let valor = document.getElementById("valor");
    let valores = document.getElementById("valores");

    let node = document.createElement("li");

    let texto = document.createTextNode(valor.value);

    node.appendChild(texto);
    valores.appendChild(node);
}

function ordenar() {
    let valores = document.getElementById("valores");
    let algoritimo = document.getElementById("algoritimo");

    let vetor = [];

    for (let item of valores.children) {
        vetor.push(eval(item.innerHTML));
    }

    switch (algoritimo.selectedIndex) {
        case 0:
            bubble_sort(vetor);
            break;
        case 1:
            selection_sort(vetor);
            break;
        case 2:
            quick_sort(vetor, 0, vetor.length - 1);
            break;
    }

    valores.innerHTML = vetor
        .map(valor => `<li>${valor}</li>`)
        .reduce((a, b) => a + b, "");
}

function misturar() {
    let valores = document.getElementById("valores");

    let vetor = [];

    for (let item of valores.children) {
        vetor.push(eval(item.innerHTML));
    }

    shuffle(vetor, vetor.length * 2);

    valores.innerHTML = vetor
        .map(valor => `<li>${valor}</li>`)
        .reduce((a, b) => a + b, "");
}