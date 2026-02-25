const quote = document.getElementById("quote");
const form = document.getElementById("form");
const submitBtn = document.querySelector('button[type="submit"]');
let cart = JSON.parse(localStorage.getItem("cart")) || [];
window.addEventListener("load" , function(){
    const reviewsContainer = document.getElementById("reviews");
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.forEach(review => {
      const reviewDiv = document.createElement("section");
      reviewDiv.className = "event-section";
      reviewDiv.innerHTML = `
        <h2>${review.title}</h2>
        <p>${review.message}</p>
      `;
      reviewsContainer.appendChild(reviewDiv);
    });})
quoteGenerator()
function quoteGenerator(){
  fetch("https://api.kanye.rest/")
    .then(response => response.json())
    .then(data => {
      quote.textContent = data.quote;
    })
    .catch(error => {
      alert("Failed to fetch quote. Please try again later.");
    });
}
function addReview() {
  const reviewsContainer = document.getElementById("reviews");
  const newReview = document.createElement("section");
  newReview.className = "event-section";
  newReview.innerHTML = `
    <h2>New Review</h2>
    <p>Thank you for your review!</p>
  `;
  reviewsContainer.appendChild(newReview);

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const reviewData = {
    title: "New Review",
    message: "Thank you for your review!"
  };
  reviews.push(reviewData);
  localStorage.setItem("reviews", JSON.stringify(reviews));
}
function clearReviews() {
  const reviewsContainer = document.getElementById("reviews");
  reviewsContainer.innerHTML = "";
  localStorage.removeItem("reviews");
}
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});
function addToCart(name,price){
  const product = {
    name: name,
    price: price
  };
  cart.push(product);
  saveCart();
  updateCartUI();
}
function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}
function getTotal(){
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }
  return total;
}
function updateCartUI(){
  const cartList = document.getElementById("cart-list");
  document.getElementById("total").textContent = "Total: $" + getTotal();
  document.getElementById("cart-count").textContent = "Items in Cart: " + cart.length;
  for (let i = 0; i < cart.length; i++) {
    const li = document.createElement("li");
    li.textContent = cart[i].name + " - $" + cart[i].price;
    cartList.appendChild(li);
  }
}
function clearCart(){
  cart = [];
  document.getElementById("total").textContent = "Total: $0";
  saveCart();
  updateCartUI();
}
updateCartUI();