// Import express
const express = require('express');
const app = express();

// Route utama: sambutan
app.get('/', (req, res) => {
  res.send('Selamat datang di server Kelompok Trio Mojang!');
});

// Route info: menampilkan waktu server dijalankan
app.get('/info', (req, res) => {
  const waktu = new Date();
  res.send(`Server berjalan pada waktu: ${waktu}`);
});

// Route anggota: menampilkan data JSON anggota kelompok
app.get('/anggota', (req, res) => {
  res.json({
    kelompok: "Trio Mojang",
    anggota: [
      { nama: 'Ratu Fawwaz Susilo', nim: '20240040288' },
      { nama: 'Bunga', nim: '20240040152' },
      { nama: 'Nisa', nim: '20240040234' }
    ]
  });
});

// Menjalankan server di port 8000
app.listen(8000, () => {
  console.log('Server Express berjalan di http://localhost:8000');
});
