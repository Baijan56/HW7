const orders = [ 
  { id: 1, customer: "Jhon", items: [ 
      { name: "Ноутбук", price: 50000, quantity: 1 }, 
      { name: "Мышь", price: 1500, quantity: 2 }, 
    ]}, 
  { id: 2, customer: "Alan", items: [ 
      { name: "Телефон", price: 30000, quantity: 1 }, 
      { name: "Чехол", price: 1000, quantity: 3 }, 
    ]}, 
  { id: 3, customer: "Jane", items: [ 
      { name: "Клавиатура", price: 2500, quantity: 1 }, 
      { name: "Монитор", price: 12000, quantity: 1 }, 
    ]}, 
];

// ---------- 1. Сумма каждого заказа ----------
for (let i = 0; i < orders.length; i++) {
  let order = orders[i];
  let sum = 0;

  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];
    sum = sum + item.price * item.quantity;
  }

  order.total = sum; // сохраним сумму в объект
  console.log("Заказ №" + order.id + " (" + order.customer + "): " + sum + " руб.");
}

// ---------- 2. Общий доход ----------
let totalIncome = 0;
for (let i = 0; i < orders.length; i++) {
  totalIncome = totalIncome + orders[i].total;
}
console.log("Общий доход магазина: " + totalIncome + " руб.");

// ---------- 3. Самый дорогой заказ ----------
let maxOrder = orders[0];
for (let i = 1; i < orders.length; i++) {
  if (orders[i].total > maxOrder.total) {
    maxOrder = orders[i];
  }
}
console.log("Самый дорогой заказ сделал " + maxOrder.customer + " на сумму " + maxOrder.total + " руб.");

// ---------- 4. Список всех товаров ----------
let products = {};
for (let i = 0; i < orders.length; i++) {
  for (let j = 0; j < orders[i].items.length; j++) {
    let item = orders[i].items[j];
    if (products[item.name]) {
      products[item.name] = products[item.name] + item.quantity;
    } else {
      products[item.name] = item.quantity;
    }
  }
}
console.log("Список всех товаров:");
for (let name in products) {
  console.log(name + ": " + products[name] + " шт.");
}

// ---------- 5. Самый популярный товар ----------
let popularName = null;
let popularQty = 0;
for (let name in products) {
  if (products[name] > popularQty) {
    popularQty = products[name];
    popularName = name;
  }
}
console.log("Самый популярный товар: " + popularName + " — " + popularQty + " шт.");
