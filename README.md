# 2D-Shape-Side-Matching

![main window](public/main.png)

Aplikasi berbasis web untuk mencocokkan bentuk 2D berdasarkan profil sisi mereka. Sistem ini mengekstraksi sisi dari gambar bentuk dan membandingkannya satu sama lain untuk menemukan kecocokan terbaik, meskipun gambar telah diputar atau dimodifikasi.

## Fitur Program
### Fitur utama
- Upload dan simpan gambar bentuk untuk database pencocokan
- Ekstraksi profil sisi gambar bentuk yang dipilih
- Perbandingan profil sisi menggunakan *Weighted Levenshtein Distance*
- Rotasi gambar otomatis untuk mendeteksi kecocokan dari berbagai sudut
- Antarmuka web interaktif 

#### Penting!! Rotation Step itu artinya langkah derajat rotasi sampai maksimum 360 (contoh : rotation step 10, artinya akan dicari side profile pada sudut rotasi 0, 10, 20, 30, ..., 350)

### Bonus
- Memerika keserupaan warna (color similarity) untuk menentukan shape mana yang paling cocok secara warna
- Docker & Deploy dengan railway (cuma berhasil frontend, backend mabok)

## Teknologi dan Framework

- **Frontend:** Next.js, Tailwind CSS
- **Backend:** FastAPI, SQLAlchemy, Python
- **Database:** SQLite 

## Screenshot Hasil Percobaan

| Input 1 | Input 2 | Result |
|--------|---------|----------------|
| ![shape1](public/shape1.png) | ![shape2](public/shape2.png) | ![match](public/result1.png) |
| ![shape1](public/shape3.png) | ![shape2](public/shape4.png) | ![match](public/result2.png) |
| ![shape1](public/shape1.png) | ![shape2](public/shape3.png) | ![match](public/result-no.png) |

## Cara Menjalankan Program

### Pertama-tama, clone repository dulu

```bash
git clone https://github.com/TKurr/2D-Shape-Side-Matching.git
cd 2D-Shape-Side-Matching
```
### **Cara manual**
### 1. Setup Backend

```bash
cd backend
python -m venv venv
source venv/Scripts/activate
```
Bila pertama kali menjalankan, lakukan command:
```bash
pip install -r requirements.txt
```
Lalu jalankan backend
```bash
uvicorn app.main:app --reload
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```
Kelar

---
### **Cara Docker**
Pastikan sudah ada docker desktop dan dinyalakan
```bash
docker-compose up --build
```

