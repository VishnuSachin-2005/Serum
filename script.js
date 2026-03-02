// MOBILE MENU
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click",()=>{
  navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
  navMenu.style.flexDirection = "column";
});

// CART SYSTEM
let cart = JSON.parse(localStorage.getItem("dermaglowCart")) || [];
const cartCount = document.getElementById("cart-count");
updateCartCount();

document.querySelectorAll(".add-btn").forEach(button=>{
  button.addEventListener("click",()=>{
    const product = {
      id:button.dataset.id,
      name:button.dataset.name,
      price:Number(button.dataset.price),
      quantity:1
    };

    const existing = cart.find(item=>item.id === product.id);
    if(existing){
      existing.quantity++;
    } else{
      cart.push(product);
    }

    localStorage.setItem("dermaglowCart",JSON.stringify(cart));
    updateCartCount();
    showToast("Added to cart");
  });
});

function updateCartCount(){
  const total = cart.reduce((sum,item)=>sum+item.quantity,0);
  cartCount.textContent = total;
}

function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.style.opacity="1";
  setTimeout(()=>{toast.style.opacity="0"},2000);
}