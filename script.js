// 20 articles de vêtements
const products = [
    { id: 1, name: "iphone 16e", price: 900, image: "iphone16e.png" },
    { id: 2, name: "iphone 15", price: 800, image: "iphone15.png" },
    { id: 3, name: "iphone 14PRO", price: 850, image: "iphone14pro.png" },
    { id: 4, name: "iphone 13", price: 600, image: "iphone13.png" },
    { id: 5, name: "iphone 12", price: 500, image: "iphone12.png" },
    { id: 6, name: "iphone 11", price: 400, image: "iphone11.png" },
    { id: 7, name: "iphone 17pro max", price: 2500, image: "iphone17promax.png" },
    { id: 8, name: "iphone air", price: 150, image: "iphone.png" },
    { id: 9, name: "iphone 13pro max", price: 700, image: "iphone13promax.png" },
    { id: 10, name: "iphone 17pro", price: 2000, image: "iphone17pro.png" },
    { id: 11, name: "iphone 11pro max", price: 450, image: "iphone11promax.png" },
    { id: 12, name: "iphone 13pro", price: 650, image: "iphone13pro.png" },
    { id: 13, name: "iphone 7plus", price: 75, image: "iphone7.png" },
    { id: 14, name: "iphone 16pro max", price: 1000, image: "iphone16promax.png" },
    { id: 15, name: "iphone 6s", price: 50, image: "iphone6s.png" },
    { id: 16, name: "iphone 12pro max", price: 650, image: "iphone12promax.png" },
    { id: 17, name: "iphone 8plus", price: 85, image: "iphone8plus.png" },
    { id: 18, name: "iphone xs", price: 250, image: "iphonexs.png" },
    { id: 19, name: "iphone 15pro max", price: 899, image: "iphone15promax.png" },
    { id: 20, name: "iphone 5s", price: 40, image: "iphone5s.png" }
];

// Affichage des produits
const productsSection = document.getElementById('products');
products.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}">
        <h3>${prod.name}</h3>
        <p>${prod.price} €</p>
        <button onclick="addToCart(${prod.id})">Ajouter au panier</button>
    `;
    productsSection.appendChild(div);
});

// Panier
let cart = [];

function addToCart(id) {
    const prod = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += 1;
    } else {
        cart.push({ ...prod, qty: 1 });
    }
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.qty, 0);
}

function showCart() {
    document.getElementById('cart').classList.remove('hidden');
    const items = document.getElementById('cart-items');
    items.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        items.innerHTML += `<li>${item.name} x ${item.qty} (${item.price * item.qty} €)</li>`;
        total += item.price * item.qty;
    });
    document.getElementById('cart-total').innerText = total;
}

function hideCart() {
    document.getElementById('cart').classList.add('hidden');
}