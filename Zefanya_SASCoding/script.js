// --- DATA PRODUK (ARRAY OBJECT) ---
// Gambar menggunakan Unsplash Source
const products = [
    {
        id: 1,
        name: "Velvet Matte Lipstick",
        price: 24.00,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Luminous Skin Serum",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Rose Gold Palette",
        price: 38.50,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Hydrating Mist",
        price: 18.00,
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=600&auto=format&fit=crop"
    }
];

// Variabel untuk menampung item keranjang
let cart = [];

// --- FUNGSI RENDER PRODUK KE HTML ---
function renderProducts() {
    const productList = document.getElementById('product-list');
    
    // Looping setiap produk dan buat elemen HTML
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">$${product.price.toFixed(2)}</div>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Bag</button>
        `;
        
        productList.appendChild(productCard);
    });
}

// --- FUNGSI TAMBAH KE KERANJANG ---
function addToCart(id) {
    // Cari produk berdasarkan ID
    const product = products.find(p => p.id === id);
    
    // Masukkan ke array cart
    cart.push(product);
    
    // Update tampilan
    updateCartUI();
    
    // Buka sidebar otomatis agar user sadar barang masuk
    document.getElementById('sidebar-cart').classList.add('active');
}

// --- FUNGSI UPDATE TAMPILAN KERANJANG ---
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    // Reset isi HTML keranjang
    cartItemsContainer.innerHTML = '';
    
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your bag is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.innerHTML = `
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)} <i class="fas fa-trash" onclick="removeFromCart(${index})" style="cursor:pointer; margin-left:10px; color:red;"></i></span>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    // Update angka dan total
    cartCount.innerText = cart.length;
    cartTotal.innerText = total.toFixed(2);
}

// --- FUNGSI HAPUS DARI KERANJANG ---
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// --- FUNGSI TOGGLE SIDEBAR (BUKA/TUTUP) ---
function toggleCart() {
    const sidebar = document.getElementById('sidebar-cart');
    sidebar.classList.toggle('active');
}

// --- FUNGSI CHECKOUT / PEMBAYARAN ---
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add products first.");
    } else {
        // Simulasi proses pembayaran
        alert(`Proceeding to secure payment gateway...\nTotal: $${document.getElementById('cart-total').innerText}`);
        // Di real case, ini akan redirect ke Stripe/PayPal
    }
}

// --- JALANKAN FUNGSI SAAT HALAMAN LOAD ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});