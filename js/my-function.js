/* let bread = 1
let cheese = 1
let meat = 1
let tomato = 1 */




function cook(first, second, third, fourth) {
    let summa = first + second + third + fourth
    console.log(`Всего повар получил ${summa} ингридиента`)
    return summa
}

let itog = cook(
    Number(prompt('Сколько хлеба')),
    Number(prompt('Сколько сыра')),
    Number(prompt('Сколько мяса')),
    Number(prompt('Сколько помидор'))
)

console.log('Но мы решили добавить повару ещё 2 ингридиента. И теперь у него их:', itog + 2)


function word(one, two) {
    let sum = one + two 
    console.log(sum)
    return sum
}


let result = word(
    prompt('Введите первое слово'),
    prompt('Введите второе слово')
)

console.log('К нашему результату мы добавили ещё одно слово и получили:', result + 'Дом1')