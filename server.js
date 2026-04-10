const express = require('express');
const path = require('path');
const app = express();

// Configuración de Motor de Plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Carpeta para archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Datos del Menú (Estandarización de datos)
const menu = [
    { id: 1, nombre: "Enchiladas Suizas", precio: 145, img: "https://images.unsplash.com/photo-1533614767277-99cd0d202dc1?w=500", desc: "Verdes, con mucho queso." },
    { id: 2, nombre: "Tacos de Pastor", precio: 95, img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500", desc: "Tradicionales con piña." },
    { id: 3, nombre: "Corte New York", precio: 380, img: "https://images.unsplash.com/photo-1546241072-48010ad28c2c?w=500", desc: "Calidad Premium 300g." }
];

app.get('/', (req, res) => {
    res.render('index', { menu });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});