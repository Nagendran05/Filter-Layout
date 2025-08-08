let allProducts = [];

// Load products from JSON file
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    filterProducts('All'); // Show all initially
  })
  .catch(err => console.error("Error loading JSON:", err));

// Function to filter and display products
function filterProducts(category) {
  const container = document.getElementById('product-container');
  container.innerHTML = ''; // Clear previous output

  const filtered = category === 'All'
    ? allProducts
    : allProducts.filter(item => item.category === category);

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  filtered.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: ₹${product.price}</p>
    `;
    container.appendChild(div);
  });
}
