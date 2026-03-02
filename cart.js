let cart = JSON.parse(localStorage.getItem("dermaglowCart")) || [];
const cartContainer = document.getElementById("cart-items");
const totalPriceDisplay = document.getElementById("total-price");

function renderCart(){
  cartContainer.innerHTML = "";

  if(cart.length === 0){
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalPriceDisplay.textContent = "";
    return;
  }

  let total = 0;

  cart.forEach((item,index) => {
    total += item.price * item.quantity;

    cartContainer.innerHTML += `
      <div style="background:#fff;padding:20px;margin:15px 0;border-radius:15px;box-shadow:0 5px 15px rgba(0,0,0,0.05)">
        <h4>${item.name}</h4>
        <p>Price: $${item.price}</p>
        <p>Quantity: 
          <button onclick="changeQty(${index}, -1)">-</button>
          ${item.quantity}
          <button onclick="changeQty(${index}, 1)">+</button>
        </p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  totalPriceDisplay.textContent = "Total: $" + total;
}

function changeQty(index, change){
  cart[index].quantity += change;

  if(cart[index].quantity <= 0){
    cart.splice(index,1);
  }

  localStorage.setItem("dermaglowCart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index){
  cart.splice(index,1);
  localStorage.setItem("dermaglowCart", JSON.stringify(cart));
  renderCart();
}

renderCart();