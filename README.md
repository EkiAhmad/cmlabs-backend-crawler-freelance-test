# 🌐 Web Crawler API (SPA / SSR / PWA)

Backend crawler sederhana menggunakan Node.js untuk mengambil HTML hasil render dari berbagai jenis website modern seperti SPA, SSR, dan PWA.

---

## 🚀 Tech Stack

* Node.js
* Express.js
* Puppeteer (Headless Chrome)

---

## ✨ Features

* Crawl website modern (SPA, SSR, PWA)
* Mengambil HTML hasil render JavaScript
* Menyimpan hasil dalam file `.html`
* Menyimpan screenshot halaman
* Penamaan file otomatis berdasarkan domain dan tanggal

---

## 📦 Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/EkiAhmad/cmlabs-backend-crawler-freelance-test.git
cd cmlabs-backend-crawler-freelance-test
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Jalankan Server

```bash
node index.js
```

Server akan berjalan di:

```
http://localhost:3000
```

---

## 📡 API Usage

### Endpoint

```
POST /crawl
```

### Request Body (JSON)

```json
{
  "url": "https://example.com"
}
```

---

### Response

```json
{
  "success": true,
  "html": "crawl_example_2026-04-09.html",
  "screenshot": "screenshot_example_2026-04-09.png"
}
```

---

## 📂 Output

Hasil crawling akan disimpan di folder:

```
/results
```

Contoh:

```
results/
├── crawl_cmlabs_2026-04-09.html
├── screenshot_cmlabs_2026-04-09.png
```

---

## 🌍 Tested Websites

Berikut contoh website yang berhasil di-crawl:

* https://cmlabs.co
* https://sequence.day
* https://www.niagahoster.co.id

---

## ⚠️ Notes

* Beberapa website (seperti e-commerce besar) memiliki proteksi anti-bot sehingga mungkin tidak dapat di-crawl.
* Puppeteer digunakan agar halaman yang menggunakan JavaScript tetap bisa di-render dengan baik.

---

## 🧠 Technical Approach

Crawler menggunakan Puppeteer untuk menjalankan headless browser (Chromium), sehingga:

* JavaScript pada halaman akan dieksekusi
* HTML yang diambil adalah hasil render final
* Mendukung website modern (SPA, SSR, PWA)

---

## 👨‍💻 Author

Developed for technical test submission.

---
