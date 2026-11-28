// PANIER
let cart = [];

function addToCart(name, price) {
  cart.push({ name: name, price: Number(price.replace(" DT", "")) });
  showCart();
}

function showCart() {
  const list = document.getElementById("cart-list");
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");

  count.textContent = cart.length;

  if (cart.length === 0) {
    list.innerHTML = "<li>Votre panier est vide.</li>";
  } else {
    list.innerHTML = "";
    cart.forEach(function(product) {
      const item = document.createElement("li");
      item.textContent = product.name + " - " + product.price + " DT";
      list.appendChild(item);
    });
  }

  let sum = 0;
  cart.forEach(function(product) {
    sum += product.price;
  });
  total.textContent = sum + " DT";
}

function clearCart() {
  cart = [];
  showCart();
}

// CHATBOT SIMPLE
const chatForm = document.getElementById("chat-form");

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const input = document.getElementById("user-message");
  const question = input.value.toLowerCase().trim();
  const messages = document.getElementById("chat-messages");

  addMessage(input.value, "user-message");

  let answer = "Je n'ai pas compris. Vous pouvez demander les prix, les produits ou le panier.";

  if (question.includes("bonjour") || question.includes("salut")) {
    answer = "Bonjour ! Comment puis-je vous aider ?";
  } else if (question.includes("prix")) {
    answer = "Les prix sont affichés sous chaque produit dans notre catalogue.";
  } else if (question.includes("panier")) {
    answer = "Pour ajouter un produit, cliquez sur le bouton « Ajouter au panier ».";
  } else if (question.includes("produit") || question.includes("vêtement")) {
    answer = "Découvrez nos produits dans la section « Nos produits ».";
  } else if (question.includes("merci")) {
    answer = "Avec plaisir ! Bonne visite sur notre boutique.";
  }

  addMessage(answer, "bot-message");
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
});

function addMessage(text, className) {
  const messages = document.getElementById("chat-messages");
  const message = document.createElement("p");
  message.className = className;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}
