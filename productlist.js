// Her opretter vi en liste af produkter (kun til demo).
// Senere kan disse komme fra en database eller API.
const products = [
    {
      name: "Sahara Team India Fanwear Round Neck Jersey",
      category: "Tshirts",
      brand: "Nike",
      price: 1595,
      discount: 34,
      img: "https://kea-alt-del.dk/t7/images/webp/640/1163.webp",
      soldOut: false,
    },
    {
      name: "Blue T20 Indian Cricket Jersey",
      category: "Tshirts",
      brand: "Nike",
      price: 1595,
      discount: 34,
      img: "https://kea-alt-del.dk/t7/images/webp/640/1164.webp",
      soldOut: false,
    },
    {
      name: "Blue T20 Indian Cricket Jersey",
      category: "Tshirts",
      brand: "Nike",
      price: 1595,
      discount: 34,
      img: "https://kea-alt-del.dk/t7/images/webp/640/1165.webp",
      soldOut: true,
    },
    {
      name: "Blue T20 Indian",
      category: "Tshirts",
      brand: "Nike",
      price: 1595,
      discount: 34,
      img: "https://kea-alt-del.dk/t7/images/webp/640/1525.webp",
      soldOut: true,
    },
    {
      name: "Blue T20 Indian Cricket Jersey",
      category: "Tshirts",
      brand: "Nike",
      price: 1595,
      discount: 34,
      img: "https://kea-alt-del.dk/t7/images/webp/640/1526.webp",
      soldOut: false,
    },
  ];
  
  // Finder containeren i HTML hvor produkterne skal ind
  const container = document.querySelector("#product-container");
  
  // Løkke igennem alle produkter og lav HTML til hver
  products.forEach(product => {
    // Opret et article-element
    const article = document.createElement("article");
    article.classList.add("smallProduct");
  
    // Tilføj CSS-klasser afhængigt af produktets status
    if (product.soldOut) article.classList.add("soldOut");
    if (product.discount > 0) article.classList.add("onSale");
  
    // Regn den nye pris ud hvis der er rabat
    const newPrice = Math.round(product.price * (1 - product.discount / 100));
  
    // Fyld HTML ind i article
    article.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="subtle">${product.category} | ${product.brand}</p>
      <p class="price"><span>Prev.</span> DKK ${product.price},-</p>
      <div class="discounted">
        <p>Now DKK ${newPrice},-</p>
        <p>-${product.discount}%</p>
      </div>
      <a href="product.html">Read More</a>
    `;
  
    // Sæt article ind i containeren
    container.appendChild(article);
  });
  