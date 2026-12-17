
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
const loginSection = document.getElementById("login")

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

            alert("Login Berhasil.")
            // authMessage.textContent = "Login berhasil!";
            // authMessage.style.color = "green";
            loginSection.style.display = 'none'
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
        userStatus.textContent = "";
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
    loginSection.style.display = 'flex'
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
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRFA1_tCQjvTDz7Pde_DL94bitZbHYzz5jf_CHghgC07en2KBBLgRuE-Rcl61x1x8_GFK8QRsynMSs6ZcKpOSAJuPsmqyxMfko4U8P7bz0N6wErc5Xe5mKF2Fr5WRNi83aB4VoLmtY&usqp=CAc"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        price: 12000000,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSnVnO30olD_3wv7KqtGHezjssPAZdRJf0IxydG1K1sxVfCWehg8qy55FPUIosm3elSOWVqv-XFFEQbSyLrsIAToBkvPM3z1rm0FSAdYYAu75XwpQS10PHcVQ04v6V152qVrDOZxT6ekA&usqp=CAc"
    },
    {
        id: 3,
        name: "Xiaomi Redmi Note 13",
        price: 2500000,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRTNgAsDcgr01vaufQovFWqNC89zLyetEJsE40Hmm4bUozw6rgEJ5N2xL--S3kO6e6JtdCazlajkxkzlG33dBGQq6znxkJEHzFTU6g3u6fC2xh5tTluZj39N6QXqmlED58VxbEYQrg&usqp=CAc  "
    },
    {
        id: 4,
        name: "Oppo Reno 11",
        price: 5000000,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQt7yEAUuzOsXhIQ12X-tH6rsFX866D8grKJf3C6q_HN5QihmkAiJrKf8CO0K62N23_zDlx5b5Q8fGD_qdXlFFx4BentLQDBtpyCkROkzUF&usqp=CAc"
    },
    {
        id: 5,
        name: "Vivo V30",
        price: 6000000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXHgFWMW-WdAxb19PMNH6Ftw4djQD2wObgt_dN90xQ2w&s=10"
    },
    {
        id: 6,
        name: "Realme 12 Pro",
        price: 4500000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMB0oc7GdTiaV9NeMNPhIpuk6_5Xj3nEdMlURvjihnzg&s=10"
    },
    {
        id: 7,
        name: "Infinix Note 40",
        price: 2500000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDK4_ujQKGtw_QevAc-d5BpUBQoKL90NQM1DewNFNPg&s=10"
    },
    {
        id: 8,
        name: "Poco X6 Pro",
        price: 4000000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0S5cjxQxqfoKJM-StMPZS47Fr6PZAgbyzPwLJr4AZLQ&s=10"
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
