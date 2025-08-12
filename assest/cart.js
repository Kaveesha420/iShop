let cart = JSON.parse(localStorage.getItem('cart')) || [];

const products = [
  { id: 1, name: "Premium Sports Car Wheel Rim Hub Watch", price: 1099, img: '/assest/Img/5.png' },
  { id: 2, name: "100pcs Papers Baking Paper Air Fryer", price: 380, img: '/assest/Img/6.png' },
  { id: 3, name: "Sunglass Fashion Men's Women's", price: 1377, img: '/assest/Img/7.png' },
  { id: 4, name: "Professional Hair Clipper", price: 698, img: '/assest/Img/8.png' },
  { id: 5, name: "A9 Mini Camera Full HD Night Vision", price: 1257, img: '/assest/Img/9.png' },
  { id: 6, name: "5-60 Kg Hand Grip Strengthener", price: 398, img: '/assest/Img/10.png' },
  { id: 7, name: "Pretty Baby Pants Diapers", price: 1689, img: '/assest/Img/11.png' },
  { id: 8, name: "Professional Foldable Hair Dryer", price: 668, img: '/assest/Img/12.png' },
  { id: 9, name: "RGB LED Strip Light With Power Adapter", price: 998, img: '/assest/Img/13.png' },
  { id: 10, name: "RGB LED M66 Gaming Mouse", price: 478, img: '/assest/Img/14.png' },
  { id: 11, name: "Gold Plated Fashion Love Bracelet", price: 1423, img: '/assest/Img/15.png' },
  { id: 12, name: "4 Pcs Pack Romeo Mens underwear boxer", price: 1060, img: '/assest/Img/16.png' }
];


function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      quantity: 1
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart!`);
}


function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }
}


document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  

  if (document.getElementById('cart-items')) {
    displayCartItems();
  }
});


function displayCartItems() {
  const cartContainer = document.getElementById('cart-items');
  const totalElement = document.getElementById('total');
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = '<tr><td colspan="6" style="text-align: center;">Your cart is empty</td></tr>';
    totalElement.textContent = 'Total: Rs. 0';
    return;
  }

  cartContainer.innerHTML = '';
  
  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><a href="#" onclick="removeFromCart(${item.id})">❌</a></td>
      <td><img src="${item.img}" style="width: 70px;"></td>
      <td>${item.name}</td>
      <td>Rs.${item.price.toFixed(2)}</td>
      <td><input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)"></td>
      <td>Rs.${subtotal.toFixed(2)}</td>
    `;
    cartContainer.appendChild(row);
  });

  totalElement.textContent = `Total: Rs. ${total.toFixed(2)}`;
}


function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  displayCartItems();
  updateCartCount();
}


function updateQuantity(productId, newQuantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = parseInt(newQuantity);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateCartCount();
  }
}


function placeOrder() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  alert('Order placed successfully!');
  cart = [];
  localStorage.removeItem('cart');
  updateCartCount();
  displayCartItems();
}