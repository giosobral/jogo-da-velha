const cellElements = document.querySelectorAll('[data-cell]')
const board = document.querySelector('[data-board]')
const winningMessage = document.querySelector('[data-winning-message]')
const winningMessageTextElement = document.querySelector('[data-winning-message-text]')
const restartButton = document.querySelector('[data-restart-button]')

let circleTurn

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]


function startGame() {
    circleTurn = false
    for (const cell of cellElements) {
        cell.classList.remove('circle')
        cell.classList.remove('x')
        cell.removeEventListener('click', handleClick)
        cell.addEventListener('click', handleClick, { once: true })
    }

    setBoardHoverClass()
    winningMessage.classList.remove('show-winning-message')
}

function handleClick(e) {
    const cell = e.target
    const classToAdd = circleTurn ? 'circle' : 'x'

    placeMark(cell, classToAdd)

    const isWin = checkForWin(classToAdd)

    if (isWin) {
        endGame(false)
        return
    }

    const isDraw = checkForDraw()

    if (isDraw) {
        endGame(true)
        return
    }

    swapTurns()
}


function placeMark(cell, classToAdd) {
    cell.classList.add(classToAdd)
}

function setBoardHoverClass() {

    board.classList.remove('x')
    board.classList.remove('circle')

    if (circleTurn) {
        board.classList.add('circle')
        return
    }
    if (!circleTurn) {
        board.classList.add('x')
    }
}


function swapTurns() {
    circleTurn = !circleTurn

    setBoardHoverClass()
}

function checkForWin(currentPlayer) {
    return winningCombinations.some(combination => {
        return combination.every(i => {
            return cellElements[i].classList.contains(currentPlayer)
        })
    })
}

function checkForDraw() {
    return [...cellElements].every(cell => {
        return cell.classList.contains('x') || cell.classList.contains("circle")
    })
}

function endGame(isDraw) {
    if (isDraw) {
        winningMessageTextElement.innerText = "Deu velha!!!"

    } else {
        winningMessageTextElement.innerText = circleTurn ? "Círculo venceu" : "X venceu"
    }

    winningMessage.classList.add("show-winning-message")
}


startGame()

restartButton.addEventListener('click', startGame)