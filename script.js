// Capturar o board
const board = document.getElementById('board')

// Variáveis de controle
let celulas = Array(9).fill(null)

// Criar o tabuleiro (somente visual)
function criarTabuleiro() {
    board.innerHTML = ''

    celulas.forEach(() => {
        const div = document.createElement('div')
        div.classList.add('cell')
        board.appendChild(div)
    })
}

// Executar ao iniciar
criarTabuleiro()