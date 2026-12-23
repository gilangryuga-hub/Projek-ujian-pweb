# Catatan Tugas Kuliah (ReactJS)

Aplikasi web sederhana untuk mencatat tugas kuliah, dibuat dengan ReactJS (Vite) dan localStorage.

## Fitur
- Tambah tugas (Create)
- Lihat dan cari tugas (Read)
- Ubah tugas (Update)
- Hapus tugas (Delete)

## Teknologi
ReactJS, Vite, JavaScript (JSX), CSS, localStorage.

## Struktur Folder
```
catatan-tugas-react/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── TugasForm.jsx
│       └── TugasTable.jsx
├── .vscode/
└── .gitignore
```

## Cara Menjalankan
Pastikan Node.js (versi 20.19 atau lebih baru) sudah terpasang.

```bash
npm install
npm run dev
```

Lalu buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Build
```bash
npm run build
```

Data tersimpan di browser yang dipakai (localStorage).
