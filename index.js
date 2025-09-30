// Liste over kategorier
const categories = [
    { name: "Accessories", slug: "accessories" },
    { name: "Apparel", slug: "apparel" },
    { name: "Footwear", slug: "footwear" },
    { name: "Free Items", slug: "free-items" },
    { name: "Personal Care", slug: "personal-care" },
    { name: "Sporting Goods", slug: "sporting-goods" },
  ];
  
  // Find containeren i DOM
  const container = document.querySelector("#category-list");
  
  // Loop igennem og lav links
  categories.forEach(cat => {
    const link = document.createElement("a");
    // Link til productlist med parameter ?category=slug
    link.href = `productlist.html?category=${cat.slug}`;
    link.textContent = cat.name;
    container.appendChild(link);
  });
  