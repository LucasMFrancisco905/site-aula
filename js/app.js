const saudacaoVariavel = document.getElementById("saudacao")
const hora = new Date().getHours()

console.log(hora)

if (hora < 12) {
    saudacaoVariavel.textContent = "Bom dia! Que tal um espresso para começar?"
} else if (hora < 18) {
    saudacaoVariavel.textContent = "Boa tarde! Hora do cafezinho com bolo."
} else {
    saudacaoVariavel.textContent = "Boa noite! Um descafeinado para relaxar."
}

/* 
02 - Frase alternada
*/
const frases = [
    "Primeiro o café, depois o mundo",
    "Café bom é café fresquinho",
    "A vida acontece, o café ajuda",
    "Um café e um bom papo resolvem muita coisa",
    "Um café para cada gosto. Escolha o seu",
    `<span style='width: 100%; text-align: center; display: block; font-size: 2rem; margin-bottom: 12px'>Wainu</span><img src='imagens/beomkyuta-cachorro-rindo.gif' style='width: 100%; height: 128px; display: block;'></img>` //HA
]

// Definir o que acontece quando o botão é pressionado

const botaoFrase = document.getElementById("btn-frase")
const frase = document.getElementById("frase")

botaoFrase.addEventListener("click", function(){
    
    //Sortear um número entre 0 e 4
    //frases.lengh retorna a quantidade de itens do array
    //Math.random() sorteia um número entre 0 e 1 Ex: 0.12, 0.87, 0.45
    //Math.floor arredonda para baixo um número
    // 0.45 * 5 = 2.25 | 2
    const numeroSorteado = Math.floor(Math.random()*frases.length)

    const fraseSorteada = frases[numeroSorteado]

    //frase.innerText = fraseSorteada
    frase.innerHTML = fraseSorteada
})

let cafes = 0 // Usei let porque o valor vai mudar

const botaoMenos = document.getElementById('btn-menos')
const botaoMais = document.getElementById('btn-mais')
const numeroCafes = document.getElementById('numero-cafes')
const avisoCafes = document.getElementById('aviso-cafes')

// Função que será reaproveitada pelos botões + e -

function atualizarContador() {
    numeroCafes.textContent = cafes //Inicialmente é 0, depois MUDA MUDA MUDA MUDA MUDA MUDA

    if (cafes == 0) {
        avisoCafes.textContent = "Ainda nenhum? Corre aqui!"
    }
    else if (cafes <= 3) {
        avisoCafes.textContent = "Na medida certa. Bom proveito!"
    } else if (cafes <= 6) {
        avisoCafes.textContent = "Opa! Que tal um copo de água agora?"
    } else {
        avisoCafes.textContent = "Já pode tirar o pé do acelerador! Que tal parar por aqui?"
    }
}

botaoMenos.addEventListener("click", function(){
    if (cafes > 0) {cafes -= 1}
    atualizarContador()
})
botaoMais.addEventListener("click", function(){
    cafes += 1
    atualizarContador()
})

// 04 - Mostrar e esconder elementos

const botaoSecreto = document.getElementById('btn-secreto')
const cardapioSecreto = document.getElementById('cardapio-secreto')

botaoSecreto.addEventListener("click", function() {
    // Adiciona e remove a classe escondido a div
    cardapioSecreto.classList.toggle("escondido")
    //cardapioSecreto.classList.add("nova")
})

/* Trocar Imagens */

const fotoBebida = document.getElementById("foto-bebida")
const botoesBebida = document.querySelectorAll(".btn-bebida")

console.log(fotoBebida)
console.log(botoesBebida)

botoesBebida.forEach(function (botaoClicado) {
    botaoClicado.addEventListener("click", function(){
        console.log(botaoClicado)
        const novaFoto = botaoClicado.getAttribute("data-foto")
        const novaDescricao = botaoClicado.getAttribute("data-descricao")
        console.log(novaFoto)
        console.log(novaDescricao)

        fotoBebida.setAttribute("src", novaFoto)
        fotoBebida.setAttribute("alt", novaDescricao)

        botoesBebida.forEach(function (outroBotao) {
            outroBotao.classList.remove("ativo")
        });

        botaoClicado.classList.add("ativo")
    })
});

/*
06 - Formulário de Pedido On-Line
*/

// Pegar os campos do formuário

const formPedido = document.getElementById("form-pedido")
const campoItem = document.getElementById("item-pedido")
const listaPedido = document.getElementById("lista-pedido")
const totalPedido = document.getElementById("total-pedido")

// Criar um função para calcular uma quantidade de itens pedido

function atualizarTotal() {
    
    const quantidade = listaPedido.children.length

    if (quantidade === 0) {
        totalPedido.textContent = "Seu pedido está vazio"
    } else {
        totalPedido.textContent = "Itens no pedido: " + quantidade
    }
}

// Quando o botão do formulário for clicado
formPedido.addEventListener("submit", function (event) {
    event.preventDefault() // Impede que o formulário recarregue a página
    
    // Recupera o texto digitado
    const textoDigitado = campoItem.value.trim()
    if (textoDigitado === "") {
        campoItem.focus()
        return                  //return interrompe a execução
    }

    // Cria o <li> e coloca o texto nele
    const item = document.createElement("li")
    item.textContent = textoDigitado

    // Criar um botão de remover e colocar dentro do <li>
    const botaoRemover = document.createElement("button")
    botaoRemover.type = "button"
    botaoRemover.className = "btn-remover"
    botaoRemover.innerHTML = `<i class="bi bi-x-lg"></i>`
    item.appendChild(botaoRemover)

    botaoRemover.addEventListener("click", function () {
        item.remove()
        atualizarTotal();
    })

    // Insere o <li> com texto dentro da <ul>
    listaPedido.appendChild(item)

    // Limpar o campo de digitação
    campoItem.value = ""
    campoItem.focus()
    atualizarTotal();
})