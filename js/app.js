const saudacaoVariavel = document.getElementById("saudacao")
const hora = new Date().getHours()

console.log(hora)

if (hora < 12) {
    saudacaoVariavel.textContent = "Bom dia! Que tal um espresso para começar?"
} else if (hora < 18) {
    saudacaoVariavel.textContent = "Boa tarde! Hora do cafezinho com bolo?"
} else {
    saudacaoVariavel.textContent = "Boa noite! Um descafeinado para relaxar"
}