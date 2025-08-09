# Judol Detector 💲💳💰🤑💸

![main window](public/main.png)

Aplikasi berbasis web untuk mendeteksi komentar YouTube yang mengandung unsur judi online (judol). Sistem ini juga memungkinkan pengguna mengunggah daftar komentar dan secara otomatis mengklasifikasikannya menggunakan model deteksi yang telah dilatih.

## Fitur Program
### Fitur utama
- Menerima input keyword berupa file .txt dan link video youtube.
- Mampu membaca komen dengan font yang unik, seperti Mathematical Italic, Mathematical Sans-Serif Bold, Mathematical Sans-Serif Bold Italic, Fullwidth, dan Monospace.
- Menerapkan 4 algoritma untuk menyocokan komen youtube berdasarkan kumpulan keyword yang telah diupload
  - Regex
  - KMP
  - BM
  - Rabin Karp

### Bonus
- Menerima input comments berupa file.txt (setiap komen dipisahkan ;).
- Mampu mengupload kumpulan comment input ke sebuah video tujuan
- Mampu menghapus semua komen yang terdeteksi dengan algoritma penyocokan (hanya pada akun youtube sendiri) 
- Mampu membaca komen dengan lebih banyak font yang unik

## Teknologi dan Framework

- **Frontend:** Next.js, Tailwind CSS, TypeScript  
- **Backend:** Node.js (API Routes di Next.js)  
- **Autentikasi:** Google OAuth 2.0

## Cara Menjalankan Program

### Pertama-tama, clone repository dulu
```bash
git clone https://github.com/TKurr/Judol-Detector.git
cd Judol-Detector
```

### Install Dependensi
```bash
npm install
```

### Jalankan development server
```bash
npm run dev
```

### lalu masuk ke
```bash
http://localhost:3000
```

### Untuk menggunakan fitur bonus insert dan delete, harus masuk dan verify pada link berikut
```bash
https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&scope=https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fyoutube.force-ssl&response_type=code&client_id=608864712499-clknutd7lvvrb9bohbcvv5scrvf9km8t.apps.googleusercontent.com&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fapi%2Foauth2callback
```

### Jangan lupa bikin .env.local, isinya adalah
```bash
YOUTUBE_API_KEY=XXXXXXXXXXXXXX
```

### Jangan lupa bikin .env.local, isinya adalah
```bash
YOUTUBE_API_KEY=XXXXXXXXXXXXXX
GOOGLE_CLIENT_ID=XXXXXXXXXXXXXX
GOOGLE_CLIENT_SECRET=XXXXXXXXXXXXXX
GOOGLE_REDIRECT_URI=http://localhost:3000/api/oauth2callback
```

## Deployed Website Domain : https://judol-detector-tkurr.vercel.app/
