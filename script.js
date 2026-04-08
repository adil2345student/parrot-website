// Data
let parrots = [
    {
    name: "Raw Parrot chiks ",
    price: "14000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTa3yA4FCaf_fZdQ55hCFuPMLHLbp_iYfybA&s"
  },
  {
    name: "Raw Parrot ",
    price: "20000",
    image: "https://www.shutterstock.com/image-photo/male-raw-parrot-alexandrine-this-260nw-1349086340.jpg"
  },
  {
    name: "Ringneck chiks",
    price: "5000",
    image: "https://myrightbird.com/assets/uploads/mybird_its_a_ringneck_parrot-e1728998474527-900x505.jpg"
  },
  {
    name: "blue Ringneck chiks",
    price: "15000",
    image: "https://media.istockphoto.com/id/532184613/photo/blue-indian-ringneck-parrot.jpg?s=612x612&w=0&k=20&c=AXRTJ_ObarODuzrS-Uv658LuaSF5NDMLDIWUu_RAwGA="
  
  }, 
  {
    name: " Yellow Ringneck chiks",
    price: "15000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUfu-kjpqYZkW2OFQZwTxiuFxXr-xahgRhcw&s"
  }

];

// Display
function displayParrots() {

  document.getElementById("loader").style.display = "none";

  let html = "";

  parrots.forEach((p, index) => {
    html += `
      <div class="card" style="animation-delay:${index * 0.2}s">
        <img src="${p.image}">
        <div class="card-content">
          <h3>${p.name}</h3>
          <p class="price">Rs ${p.price}</p>
        </div>
        <button onclick="contact('${p.name}')">
          <i class="fa-brands fa-whatsapp"></i> Contact
        </button>
      </div>
    `;
  });

  document.getElementById("parrotList").innerHTML = html;

  animateCards();
}

// WhatsApp
function contact(name) {
  let number = "923435097981";
  let message = `Hello, I'm interested in your ${name}`;
  let url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Show form
function showForm() {
  let form = document.getElementById("formBox");
  form.style.display = form.style.display === "block" ? "none" : "block";
}

// Add parrot

function addParrot() {
  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let image = document.getElementById("image").value;

  parrots.push({ name, price, image });

  displayParrots();

  document.getElementById("formBox").style.display = "none";
}

// Scroll animation
function animateCards() {
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let position = card.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 50) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", animateCards);

// Parallax effect for 3D-like background
window.addEventListener('scroll', function() {
  let scrollTop = window.pageYOffset;
  document.body.style.backgroundPositionY = -scrollTop * 0.3 + 'px';
});

// Load after 1 second
window.onload = function() {
  setTimeout(displayParrots, 1000);
}
function adminLogin() {
  let password = prompt("Enter Admin Password:");

  if (password === "adil2345") {   // 🔐 admin password
    document.getElementById("addBtn").style.display = "block";
    return;
  } else {
    alert("Wrong Password");
  }
}

// ABOUT SECTION ANIMATION
window.addEventListener("scroll", () => {
  let section = document.querySelector(".about-owner");

  if (section) {
    let position = section.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  }
});