let cart = [];
function showView(viewId) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  document.getElementById(viewId).classList.add('active');
}

/* CARRITO */
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');

document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cart.push({
      name: btn.dataset.name,
      price: Number(btn.dataset.price)
    });
    updateCart();
  });
});
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <div>
        <span>${item.name}</span>
        <span>$${item.price}</span>
      </div>
    `;
  });

  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}

function clearCart() {
  cart = [];
  updateCart();
}

  function irInicio() {
    window.location.href = "index.html";
    window.location.href = "carrito.html";
    window.location.href = "usuario.html";

  }


