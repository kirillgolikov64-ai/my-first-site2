/* Система управления списком товаров в магазине */
let products = []

// Добавить
function addProduct() {
    let product = prompt('Введите название товара')
    if (product) {
        products.push(product)
        alert('Товар добавлен')
    }
}

// Удалить
function removeProduct() {
    let product = prompt('Введите название товара для удаления')
    let index = products.indexOf(product)
    
    if (index !== -1) {
        products.splice(index, 1)
        alert('Товар удален')
    } else {
        alert('Товар не найден')
    }
}

// Показать
function showProducts() {
    alert('Товары: ' + products.join(', '))
}

// Цикл управления товарами
while (true) {
    let choice = prompt('1 - Добавить, 2 - Удалить, 3 - Показать, 4 - Выход')
    
    if (choice === '1') {
        addProduct()
    } else if (choice === '2') {
        removeProduct()
    } else if (choice === '3') {
        showProducts()
    } else if (choice === '4') {
        alert('Пока!')
        break
    } else {
        alert('Ошибка! Введите 1, 2, 3 или 4')
    }
}