/* let content = document.getElementById('first')
console.log(content)



// Универсальные способы выбора объектов
console.log(document.querySelector('#first')) // по id
console.log(document.querySelector('.some-class')) // по классу
console.log(document.querySelector('p')) // по тегу

function myFirstFuntion() {
    const myButton = document.querySelector('.button-first')
    myButton.computedStyleMap.color = 'blue'

    document.querySelector('.button-first').style.color = 'white'
    document.querySelector('.button-first').style.backgroundColor = 'red'
    document.querySelector('.button-first').style.padding = '20px'
}






function mySecondFuntion() {
    const myButton = document.querySelector('.button-second')
    myButton.computedStyleMap.color = 'blue'

    document.querySelector('.button-second').style.color = 'white'
    document.querySelector('.button-second').style.backgroundColor = 'black'
    document.querySelector('.button-second').style.padding = '100%'
} */




function myFirstFuntion() {
    document.body.style.background = "black";
    document.body.style.color = "white";
}

function mySecondFuntion() {
    document.body.style.background = "white";
    document.body.style.color = "black";
}


// textContent - для вставки только текста



// inner