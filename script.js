





// ✅ Swiper setup
var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

// ✅ Cart selectors
const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const cartClose = document.querySelector(".close-btn");
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu')

// ✅ Cart open/close
cartIcon.addEventListener("click", () => {
  cartTab.classList.add("cart-tab-active");
});
cartClose.addEventListener("click", () => {
  cartTab.classList.remove("cart-tab-active");
});

//Opening menu-bar on mobile screen
hamburger.addEventListener('click', () =>{
  mobileMenu.classList.toggle('mobile-menu-active')
})

// ✅ Main data
let productList = [];
let cardProduct = [];

// ✅ Show product cards
const showCard = () => {
  productList.forEach((product) => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
      <div class="card-image">
        <img src="${product.image}">
      </div>
      <h4>${product.name}</h4>
      <p class="price">${product.price}</p>
      <button class="btn card-btn">Add to Cart</button>
    `;

    cardList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector('.card-btn');
    cardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      addToCard(product);
    });
  });
};

// ✅ Update total
const updateTotal = () => {
  let totalPrice = 0;
  let totalQuantity = 0;


  document.querySelectorAll('.item').forEach(item => {
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
    const quantity = parseInt(item.querySelector('.quantity-value').textContent.replace('$',''))


    totalPrice += price;
    totalQuantity += quantity;
  });
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
};

// ✅ Add to cart
const addToCard = (product) => {
  const existingProduct = cardProduct.find(item => item.id === product.id);
  if (existingProduct) return;

  cardProduct.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace('$', ''));

  const cardItem = document.createElement('div');
  cardItem.classList.add('item');

  cardItem.innerHTML = `
    <div class="item-image">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">${product.price}</h4>
    </div>
    <div class="flex">
      <a href="#" class="quantity-btn minus">
        <i class="ri-subtract-fill"></i>
      </a>
      <h4 class="quantity-value">${quantity}</h4>
      <a href="#" class="quantity-btn plus">
        <i class="ri-add-fill"></i>
      </a>
    </div>
  `;

  cartList.appendChild(cardItem);
  updateTotal();

  const plusBtn = cardItem.querySelector('.plus');
  const minusBtn = cardItem.querySelector('.minus');
  const quantityValue = cardItem.querySelector('.quantity-value');
  const itemTotal = cardItem.querySelector('.item-total');

  // ✅ Quantity increase
  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotal();
  });

  // ✅ Quantity decrease / remove
  minusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotal();
    } else {
      cardItem.classList.add('slide-out');
      setTimeout(() => {
        cardItem.remove();
        cardProduct = cardProduct.filter(item => item.id !== product.id);
        updateTotal();
      }, 300);
    }
  });
};

// ✅ Load products
const initApp = () => {
  fetch("Products.json")
    .then((response) => response.json())
    .then((data) => {
      productList = data;
      showCard();
    });
};

initApp();

        const model = document.getElementById('signupmodel')
        const openBtn = document.querySelectorAll('.opensignup')
        const closeBtn = document.getElementById('closesignup')

        openBtn.forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault()
            model.classList.remove('hidden')
            document.body.style.overflow = 'hidden'
          })
        })
        closeBtn.addEventListener('click', () => {
            model.classList.add('hidden')
            document.body.style.overflow = 'auto'
        })

        model.addEventListener('click', (e) => {
            if(e.target === model){
                document.body.style.overflow = 'auto'
                model.classList.add('hidden')
            }
        })