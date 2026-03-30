const fetchProductsThen = () => {
  fetch("https://www.course-api.com/javascript-store-products")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((products) => {
      products.forEach((product) => {
        console.log(product.fields.name);
      });
    })
    .catch((error) => {
      console.error("Fetch error:", error);
    });
};

const fetchProductsAsync = async () => {
  try {
    const response = await fetch("https://www.course-api.com/javascript-store-products");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
};

const displayProducts = (products) => {
  const container = document.getElementById("product-container");

  products.slice(0, 5).forEach((product) => {
    const { name, price, image } = product.fields;

    const card = document.createElement("div");
    card.innerHTML = `
      <img src="${image[0].url}" alt="${name}" />
      <h2>${name}</h2>
      <p>$${(price / 100).toFixed(2)}</p>
    `;

    container.appendChild(card);
  });
};

const handleError = (error) => {
  console.error(`An error occurred: ${error.message}`);
};

fetchProductsThen();
fetchProductsAsync();