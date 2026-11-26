const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const API_URL = `https://fakestoreapi.com/products/${id}`

const imageContainer = document.querySelector("#image-container")
const Title = document.querySelector("#title")
const Price = document.querySelector("#price")
const Category = document.querySelector("#category")
const Rating = document.querySelector("#ratings")
const Description = document.querySelector("#description")


async function productDetail() {
    let response = await fetch(API_URL)
    let data = await response.json()
    console.log(data)
    
    
imageContainer.innerHTML = `
    <img id="image" src="${data.image}">
`;

Title.textContent = data.title;
Price.textContent = `$${data.price}`;
Category.textContent = data.category;
Rating.textContent = data.rating.rate;
Description.textContent = data.description;
};


productDetail();