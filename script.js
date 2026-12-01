// ==========================================
// DADOS DOS PRODUTOS
// ==========================================

// Lista de produtos da loja

const products = [
    {
        id: 1,
        name: "Camiseta Básica",
        category: "Feminino",
        price: 49.90,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600"
    },

    {
        id: 2,
        name: "Jaqueta Jeans",
        category: "Masculino",
        price: 129.90,
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
    },

    {
        id: 3,
        name: "Bolsa Casual",
        category: "Acessórios",
        price: 89.90,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },

    {
        id: 4,
        name: "Moletom Style",
        category: "Masculino",
        price: 99.90,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },

    {
        id: 5,
        name: "Blusa Moderna",
        category: "Feminino",
        price: 69.90,
        image: "https://images.unsplash.com/photo-1564257577-6a4b0d4b5f8e?w=600"
    },

    {
        id: 6,
        name: "Óculos Fashion",
        category: "Acessórios",
        price: 59.90,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    }
];


// ==========================================
// VARIÁVEIS
// ==========================================

let cart = [];

const productList = document.getElementById("product-list");

const searchInput = document.getElementById("search");

const filterSelect = document.getElementById("filter");

const cartCount = document.getElementById("cart-count");

const cartItems = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");


// ==========================================
// EXIBIR PRODUTOS
// ==========================================

function displayProducts(list) {

    productList.innerHTML = "";

    // Verifica se existem produtos
    document.getElementById("no-products").hidden = list.length !== 0;

    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-price">
                    R$ ${product.price.toFixed(2).replace(".", ",")}
                </p>

                <button class="add-button"
                        data-id="${product.id}">
                    Adicionar à sacola
                </button>

            </div>
        `;

        productList.appendChild(card);

    });

}


// Exibe todos os produtos ao abrir o site
displayProducts(products);


// ==========================================
// PESQUISA DE PRODUTOS
// ==========================================

function filterProducts() {

    const search = searchInput.value.toLowerCase();

    const category = filterSelect.value;

    const filtered = products.filter(product => {

        const matchesName = product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "Todos" || product.category === category;

        return matchesName && matchesCategory;

    });

    displayProducts(filtered);

}


// Atualiza os produtos ao digitar
searchInput.addEventListener("input", filterProducts);


// Atualiza os produtos ao escolher uma categoria
filterSelect.addEventListener("change", filterProducts);


// ==========================================
// FILTROS DAS CATEGORIAS
// ==========================================

const categoryButtons = document.querySelectorAll(".category-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        filterSelect.value = category;

        // Limpa a pesquisa anterior
        searchInput.value = "";

        filterProducts();

        // Vai até a seção de produtos
        document.getElementById("produtos").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ==========================================
// ADICIONAR PRODUTOS À SACOLA
// ==========================================

productList.addEventListener("click", event => {

    if (event.target.classList.contains("add-button")) {

        const id = Number(event.target.dataset.id);

        addToCart(id);

    }

});


function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    // Verifica se o produto já está na sacola
    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert(product.name + " foi adicionado à sua sacola!");

}


// ==========================================
// ATUALIZAR SACOLA
// ==========================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let quantityTotal = 0;

    cart.forEach(product => {

        total += product.price * product.quantity;

        quantityTotal += product.quantity;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <div>

                <h4>${product.name}</h4>

                <p>
                    R$ ${(product.price * product.quantity)
                        .toFixed(2).replace(".", ",")}
                </p>

                <div class="cart-actions">

                    <button data-action="decrease"
                            data-id="${product.id}">
                        -
                    </button>

                    <span>${product.quantity}</span>

                    <button data-action="increase"
                            data-id="${product.id}">
                        +
                    </button>

                    <button class="cart-remove"
                            data-action="remove"
                            data-id="${product.id}">
                        Remover
                    </button>

                </div>

            </div>

        `;

        cartItems.appendChild(item);

    });

    // Atualiza a quantidade de produtos
    cartCount.textContent = quantityTotal;

    // Atualiza o valor total
    cartTotal.textContent = total.toFixed(2).replace(".", ",");

    // Mensagem quando a sacola está vazia
    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Sua sacola está vazia.</p>";

    }

}


// ==========================================
// ALTERAR QUANTIDADE DOS PRODUTOS
// ==========================================

cartItems.addEventListener("click", event => {

    const action = event.target.dataset.action;

    const id = Number(event.target.dataset.id);

    if (!action) return;

    const product = cart.find(item => item.id === id);

    if (!product) return;

    if (action === "increase") {

        product.quantity++;

    }

    if (action === "decrease") {

        product.quantity--;

        if (product.quantity <= 0) {

            cart = cart.filter(item => item.id !== id);

        }

    }

    if (action === "remove") {

        cart = cart.filter(item => item.id !== id);

    }

    updateCart();

});


// ==========================================
// ABRIR E FECHAR SACOLA
// ==========================================

const cartOverlay = document.getElementById("cart-overlay");

const openCart = document.getElementById("open-cart");

const closeCart = document.getElementById("close-cart");


// Abrir sacola
openCart.addEventListener("click", () => {

    cartOverlay.classList.add("active");

});


// Fechar sacola
closeCart.addEventListener("click", () => {

    cartOverlay.classList.remove("active");

});


// Fechar clicando fora do painel
cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {

        cartOverlay.classList.remove("active");

    }

});


// ==========================================
// FINALIZAR PEDIDO
// ==========================================

document.getElementById("checkout").addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Sua sacola está vazia!");

        return;

    }

    const confirmation = confirm(
        "Deseja confirmar seu pedido?"
    );

    if (confirmation) {

        alert(
            "Pedido demonstrativo realizado com sucesso! Obrigado por comprar na Style."
        );

        // Limpa a sacola
        cart = [];

        updateCart();

        cartOverlay.classList.remove("active");

    }

});


// ==========================================
// MENU RESPONSIVO
// ==========================================

const menuToggle = document.getElementById("menu-toggle");

const menu = document.getElementById("menu");


// Abre e fecha o menu
menuToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

});


// Fecha o menu depois de clicar em um link
const menuLinks = document.querySelectorAll("nav a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});


// ==========================================
// FORMULÁRIO DE CADASTRO
// ==========================================

const newsletterForm = document.getElementById("newsletter-form");

const formMessage = document.getElementById("form-message");


newsletterForm.addEventListener("submit", event => {

    // Impede o recarregamento da página
    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();

    const email = document.getElementById("customer-email").value.trim();

    // Verifica os campos
    if (name === "" || email === "") {

        formMessage.textContent = "Preencha todos os campos!";

        return;

    }

    // Verifica o formato do e-mail
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Digite um e-mail válido!";

        return;

    }

    // Exibe mensagem de sucesso
    formMessage.textContent =
        "Cadastro realizado com sucesso, " + name + "!";

    // Limpa os campos
    newsletterForm.reset();

});
