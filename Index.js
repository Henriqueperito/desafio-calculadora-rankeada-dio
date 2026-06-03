// 1️⃣ Função que calcula o saldo e define o nível
function calcularNivel(vitorias, derrotas) {
    // Calcula o saldo de rankeadas
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // Estrutura de decisão baseada na quantidade de VITÓRIAS
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal"; // Para vitórias maior ou igual a 101
    }

    // Retorna um objeto com os dois valores que precisamos usar fora da função
    return { saldoVitorias, nivel };
}

// 2️⃣ Execução do código (Exemplo de uso)
// Altere os valores abaixo para testar outros cenários
let vitoriasDoHeroi = 85;
let derrotasDoHeroi = 15;

// Chamando a função e guardando o resultado em uma variável
let resultado = calcularNivel(vitoriasDoHeroi, derrotasDoHeroi);

// 3️⃣ Saída de Dados
console.log(`O Herói tem de saldo de **${resultado.saldoVitorias}** está no nível de **${resultado.nivel}**`);