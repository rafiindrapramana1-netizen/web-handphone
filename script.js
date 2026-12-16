
// ===============================
// KONFIGURASI SUPABASE
// ===============================

const SUPABASE_URL = "https://rbvfuhxraepevqqnxwaq.supabase.co";

const SUPABASE_KEY = "sb_publishable_gwzwQ_zYzNn3CBrxqPK83A_4mcgYMgq";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ===============================
// ELEMEN LOGIN DAN REGISTER
// ===============================

const authForm = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authTitle = document.getElementById("authTitle");
const authButton = document.getElementById("authButton");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");
const authMessage = document.getElementById("authMessage");
const userStatus = document.getElementById("userStatus");
const logoutBtn = document.getElementById("logoutBtn");

let isRegister = false;
let currentUser = null;

// ===============================
// MODE LOGIN DAN REGISTER
// ===============================

switchAuth.addEventListener("click", function () {
    isRegister = !isRegister;

    authTitle.textContent = isRegister
        ? "Daftar Akun"
        : "Login Akun";

    authButton.textContent = isRegister
        ? "Daftar"
        : "Login";

    switchText.textContent = isRegister
        ? "Sudah punya akun?"
        : "Belum punya akun?";

    switchAuth.textContent = isRegister
        ? "Login"
        : "Daftar";

    authMessage.textContent = "";
});

// ===============================
// LOGIN DAN REGISTER SUPABASE
// ===============================

authForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    authButton.disabled = true;
    authButton.textContent = "Memproses...";

    try {
        let result;

        if (isRegister) {
            result = await supabaseClient.auth.signUp({
                email: email,
                password: password
            });

            if (result.error) {
                throw result.error;
            }

            if (result.data.session) {
                authMessage.textContent = "Pendaftaran berhasil!";
                authMessage.style.color = "green";
            } else {
                authMessage.textContent =
                    "Pendaftaran berhasil. Silakan cek email untuk konfirmasi akun.";
                authMessage.style.color = "green";
            }

        } else {
            result = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (result.error) {
                throw result.error;
            }

            authMessage.textContent = "Login berhasil!";
            authMessage.style.color = "green";
        }

        if (result.data.session) {
            currentUser = result.data.user;
            updateUserDisplay(currentUser);
        }

        authForm.reset();

    } catch (error) {
        authMessage.textContent = error.message;
        authMessage.style.color = "red";

    } finally {
        authButton.disabled = false;
        authButton.textContent = isRegister ? "Daftar" : "Login";
    }
});

// ===============================
// TAMPILAN STATUS PENGGUNA
// ===============================

function updateUserDisplay(user) {
    if (user) {
        currentUser = user;
        userStatus.textContent = user.email;
        logoutBtn.hidden = false;
    } else {
        currentUser = null;
        userStatus.textContent = "Belum login";
        logoutBtn.hidden = true;
    }
}

// ===============================
// LOGOUT
// ===============================

logoutBtn.addEventListener("click", async function () {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    updateUserDisplay(null);
    alert("Berhasil logout.");
});

// ===============================
// CEK SESSION SAAT HALAMAN DIBUKA
// ===============================

async function checkSession() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error(error.message);
        return;
    }

    updateUserDisplay(data.session?.user || null);
}

checkSession();

supabaseClient.auth.onAuthStateChange((event, session) => {
    updateUserDisplay(session?.user || null);
});

// ===============================
// DATA PRODUK
// ===============================

const products = [
    {
        id: 1,
        name: "iPhone 15",
        price: 14000000,
        image: "https://placehold.co/300x220?text=iPhone+15"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        price: 12000000,
        image: "https://placehold.co/300x220?text=Samsung+S24"
    },
    {
        id: 3,
        name: "Xiaomi Redmi Note 13",
        price: 2500000,
        image: "https://placehold.co/300x220?text=Redmi+Note+13"
    },
    {
        id: 4,
        name: "Oppo Reno 11",
        price: 5000000,
        image: "https://placehold.co/300x220?text=Oppo+Reno+11"
    },
    {
        id: 5,
        name: "Vivo V30",
        price: 6000000,
        image: "https://placehold.co/300x220?text=Vivo+V30"
    },
    {
        id: 6,
        name: "Realme 12 Pro",
        price: 4500000,
        image: "https://placehold.co/300x220?text=Realme+12+Pro"
    },
    {
        id: 7,
        name: "Infinix Note 40",
        price: 2500000,
        image: "https://placehold.co/300x220?text=Infinix+Note+40"
    },
    {
        id: 8,
        name: "Poco X6 Pro",
        price: 4000000,
        image: "https://placehold.co/300x220?text=Poco+X6+Pro"
    }
];

// ===============================
// MENAMPILKAN PRODUK
// ===============================

const productList = document.getElementById("productList");

function displayProducts(data) {
    productList.innerHTML = "";

    if (data.length === 0) {
        productList.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    data.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${formatRupiah(product.price)}</p>
            <button onclick="addToCart(${product.id})">
                Tambah ke Keranjang
            </button>
        `;

        productList.appendChild(card);
    });
}

displayProducts(products);

// ===============================
// PENCARIAN PRODUK
// ===============================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(filteredProducts);
});

// ===============================
// KERANJANG BELANJA
// ===============================

let cart = [];

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    displayCart();
}

function displayCart() {
    const cartList = document.getElementById("cartList");
    const cartTotal = document.getElementById("cartTotal");

    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = "<p>Keranjang masih kosong.</p>";
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <span>
                ${item.name} x ${item.quantity}
            </span>

            <span>
                ${formatRupiah(item.price * item.quantity)}
            </span>

            <button onclick="removeFromCart(${item.id})">
                Hapus
            </button>
        `;

        cartList.appendChild(cartItem);
    });

    cartTotal.textContent = formatRupiah(total);
}

// ===============================
// FORMAT RUPIAH
// ===============================

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// ===============================
// CHECKOUT
// ===============================

document.getElementById("checkoutBtn").addEventListener("click", function () {
    if (!currentUser) {
        alert("Silakan login terlebih dahulu sebelum checkout.");
        document.getElementById("login").scrollIntoView({
            behavior: "smooth"
        });
        return;
    }

    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong.");
        return;
    }

    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    alert(
        "Checkout berhasil disimulasikan!\n" +
        "Akun: " + currentUser.email + "\n" +
        "Total: " + formatRupiah(total)
    );

    cart = [];
    displayCart();
});

displayCart();
