const btnEquals = document.getElementById('btnEquals')
const divResult = document.getElementById('result')

let num1 = 5
let num2 = 3


btnEquals.addEventListener('click', () => {
    let result = 0
    result = num1 + num2
    divResult.textContent = result
})