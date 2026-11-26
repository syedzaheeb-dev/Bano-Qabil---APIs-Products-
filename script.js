
const products = document.getElementById("products");

async function getProducts() {

    let response = await fetch("https://fakestoreapi.com/products");

    let data = await response.json();

    data.forEach(product => {

        products.innerHTML += `
        
            <div class="card" onclick="openProduct(${product.id})">
                <img src="${product.image}">
                <h3>${product.title}</h3>
                <p>$${product.price}</p>
                <p>⭐ ${product.rating.rate}</p>
                <button>View Details</button>
            </div>
        
        `;

    });

}

getProducts();


function openProduct(id) {
    window.location.href = `product.html?id=${id}`;
}
