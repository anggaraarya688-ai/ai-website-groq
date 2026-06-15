# 🤖 AI Website dengan Groq API

Website AI Assistant yang powerful dengan fitur lengkap, dibangun menggunakan HTML, CSS, dan JavaScript vanilla.

## ✨ Fitur Utama

### 🔐 Autentikasi
- Sistem registrasi pengguna
- Login dengan email dan password
- Data pengguna disimpan di localStorage
- Logout aman

### 💬 Chat AI
- Chat dengan AI powered by Groq API
- Riwayat chat yang tersimpan
- Kemampuan membuat chat baru
- Tampilan UI yang modern dan responsif

### 🎨 Interface
- Desain modern dengan gradient warna
- Sidebar untuk navigasi
- Chat bubble yang intuitif
- Responsive design untuk mobile
- Animasi smooth

### ⚙️ Settings
- Input API Key Groq
- Verifikasi API Key
- Status indicator

## 🚀 Cara Penggunaan

### 1. Setup
- Clone repository ini
- Buka file `index.html` di browser

### 2. Registrasi Akun
- Klik tab "Daftar"
- Isi form dengan data Anda
- Password minimal 6 karakter
- Klik tombol "Daftar"

### 3. Login
- Klik tab "Login"
- Masukkan email dan password
- Klik tombol "Login"

### 4. Setup API Key
- Dapatkan API Key dari [Groq Console](https://console.groq.com/keys)
- Masukkan API Key di field "API Key Groq"
- Klik tombol "💾 Simpan"
- Tunggu konfirmasi "✅ API Key sudah diatur"

### 5. Mulai Chat
- Klik "+ Chat Baru" untuk membuat chat baru
- Ketik pertanyaan Anda
- Tekan Enter atau klik tombol "📤 Kirim"
- Tunggu respons dari AI

## 📁 Struktur File

```
ai-website-groq/
├── index.html          # File HTML utama
├── css/
│   └── style.css       # Styling
├── js/
│   ├── auth.js         # Logika autentikasi
│   └── app.js          # Logika aplikasi
└── README.md           # Dokumentasi
```

## 🔧 Teknologi

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Storage**: LocalStorage (Browser)
- **API**: Groq API
- **Model**: Mixtral-8x7b-32768

## 📝 Catatan Penting

1. **API Key**: Jangan share API Key Anda kepada orang lain
2. **Keamanan**: Password disimpan di localStorage (untuk demo saja, tidak aman untuk production)
3. **Data**: Semua data disimpan di browser local, bukan di server
4. **Model**: Menggunakan model `mixtral-8x7b-32768` dari Groq

## 🌐 Groq API Configuration

Model yang digunakan:
```
model: 'mixtral-8x7b-32768'
temperature: 0.7
max_tokens: 1024
```

Anda bisa mengubah parameter ini di file `js/app.js` pada fungsi `sendMessage()`

## 🎯 Model Available di Groq

- `mixtral-8x7b-32768` - Model default
- `llama2-70b-4096`
- `gemma-7b-it`

Ubah model dengan mengganti nilai di `body.model` pada request API.

## 📱 Responsive

Website ini responsive untuk:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🔄 Update Chat List

Chat list akan otomatis update ketika:
- Membuat chat baru
- Mengirim pesan
- Menghapus chat

## 💾 Storage Keys

- `users` - List semua user terdaftar
- `currentUser` - User yang sedang login
- `chats_{userId}` - Chat untuk user tertentu
- `groq_api_key` - Simpanan API Key

## 🎨 Customization

### Mengubah Warna
Edit file `css/style.css`, cari:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Mengubah Model AI
Edit file `js/app.js`, cari `model:` dan ubah nilainya

## ⚠️ Troubleshooting

### API Error 401
- API Key tidak valid
- Periksa kembali API Key Anda

### API Error 429
- Rate limit terlampaui
- Tunggu beberapa saat sebelum melakukan request baru

### Chat tidak muncul
- Refresh browser
- Cek console untuk error messages

## 📄 Lisensi

Free to use and modify

## 👨‍💻 Author

Created with ❤️

---

**Selamat menggunakan AI Assistant Anda! 🚀**