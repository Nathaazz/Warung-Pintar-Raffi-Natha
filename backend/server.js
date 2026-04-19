const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let barang = [];

app.get('/barang', (req, res) => {
    res.json(barang);
});

app.post('/barang', (req, res) => {
    const item = {
        id: Date.now(),
        nama: req.body.nama
    };
    barang.push(item);
    res.json(item);
});

app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});