# 🛒 Web Shop --- README

## 📖 Deskripsi

Web Shop ini adalah aplikasi e-commerce sederhana berbasis web yang
dibangun menggunakan **HTML, JavaScript, dan Tailwind CSS**.\
Proyek ini memiliki dua role utama: **Admin** dan **User**, serta sudah
dilengkapi sistem **authentication** dan **authorization** yang
tersimpan menggunakan **localStorage**.

------------------------------------------------------------------------

## 👥 Role & Fitur

### 🧑‍💼 Admin

Admin memiliki hak akses penuh terhadap sistem: - CRUD (Create, Read,
Update, Delete) produk. - Melihat daftar pengguna. - Menghapus akun user
bila diperlukan. - Mengatur stok dan harga produk. - Mengakses dashboard
statistik penjualan.

### 👤 User

User memiliki akses terbatas untuk pengalaman berbelanja: - Melihat dan
mencari produk. - Menambahkan produk ke keranjang. - Melakukan checkout
(simulasi transaksi). - Mengedit profil dan logout. - Data keranjang dan
user tersimpan di localStorage.

------------------------------------------------------------------------

## 🔐 Authentication & Authorization

### Authentication

Autentikasi dilakukan dengan mencocokkan data login (email & password)
yang tersimpan di `localStorage`.\
Saat user login berhasil, data user aktif disimpan di localStorage:

``` js
localStorage.setItem("activeUser", JSON.stringify(userData));
```

### Authorization

Otorisasi mengatur hak akses berdasarkan **role**: - Jika
`role === "admin"`, diarahkan ke halaman `admin-dashboard.html`. - Jika
`role === "user"`, diarahkan ke halaman `shop.html`. - Akses halaman
dicek dengan fungsi:

``` js
const currentUser = JSON.parse(localStorage.getItem("activeUser"));
if (currentUser.role !== "admin") {
  window.location.href = "/shop.html";
}
```

------------------------------------------------------------------------

## 🎨 Styling dengan Tailwind CSS

Aplikasi menggunakan **Tailwind CSS** untuk mempercepat pembuatan UI
yang responsif dan modern.

Instalasi (via CDN):

``` html
<script src="https://cdn.tailwindcss.com"></script>
```

Contoh penggunaan:

``` html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Add to Cart
</button>
```

------------------------------------------------------------------------

## 💾 Local Storage Implementation

Data yang disimpan: - **Users** → daftar akun user dan admin. -
**Products** → data produk (nama, harga, stok, gambar). - **Cart** →
item yang dimasukkan user ke keranjang. - **Active User** → data user
yang sedang login.

Contoh struktur:

``` js
{
  users: [{ id: 1, name: "Admin", email: "admin@mail.com", role: "admin", password: "12345" }],
  products: [{ id: 1, name: "Laptop", price: 5000000, stock: 10 }],
  cart: [{ productId: 1, qty: 2 }],
}
```

------------------------------------------------------------------------

## 🚀 Cara Menjalankan

1.  Clone repository:

    ``` bash
    git clone https://github.com/username/web-shop.git
    cd web-shop
    ```

2.  Buka file `index.html` di browser.

3.  Login menggunakan akun yang sudah terdaftar atau buat akun baru.

4.  Gunakan fitur sesuai role (Admin/User).

------------------------------------------------------------------------

## 🧩 Teknologi yang Digunakan

-   **HTML5**
-   **JavaScript (Vanilla)**
-   **Tailwind CSS**
-   **LocalStorage API**
