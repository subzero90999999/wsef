async function getProducts() {
  try {

    const response = await fetch("https://dummyjson.com/products");

    const data = await response.json();

    const container = document.getElementById("products");

    data.products.forEach(product => {

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p class="price">$${product.price}</p>
        <p class="rating">⭐ ${product.rating}</p>
        <button onclick="showDetails(${product.id})">Подробнее</button>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Ошибка загрузки:", error);
  }
}

function showDetails(id){
  alert("Подробнее о товаре ID: " + id);
}

getProducts();