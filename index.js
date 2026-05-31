const express = require("express");
const { sequelize, Pelicula } = require("./db");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Para sincronizar base de datos
sequelize.sync().then(async () => {

    // Insertar datos iniciales una sola vez
    const cantidad = await Pelicula.count();

    if (cantidad === 0) {
        await Pelicula.bulkCreate([
            { titulo: "Inception", anio: 2010 },
            { titulo: "Matrix", anio: 1999 },
            { titulo: "El Señor de los Anillos", anio: 2001 },
            { titulo: "El Padrino", anio: 1972 },
            { titulo: "Harry Potter", anio: 2001 },
            { titulo: "Sangre por Sangre", anio: 1993 }
        ]);
    }

    console.log("Base de datos conectada");
});


// GET para obtener todas las películas
app.get("/peliculas", async (req, res) => {

    const peliculas = await Pelicula.findAll();

    res.json(peliculas);
});


// GET para obtener una película por ID
app.get("/peliculas/:id", async (req, res) => {

    const pelicula = await Pelicula.findByPk(req.params.id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: "Película no encontrada"
        });
    }

    res.json(pelicula);
});


// POST para agregar película
app.post("/peliculas", async (req, res) => {

    const nuevaPelicula = await Pelicula.create({
        titulo: req.body.titulo,
        anio: req.body.anio
    });

    res.status(201).json(nuevaPelicula);
});


// PUT para actualizar película
app.put("/peliculas/:id", async (req, res) => {

    const pelicula = await Pelicula.findByPk(req.params.id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: "Película no encontrada"
        });
    }

    pelicula.titulo = req.body.titulo;
    pelicula.anio = req.body.anio;

    await pelicula.save();

    res.json({
        mensaje: "Película actualizada",
        pelicula
    });
});


// DELETE para eliminar película
app.delete("/peliculas/:id", async (req, res) => {

    const pelicula = await Pelicula.findByPk(req.params.id);

    if (!pelicula) {
        return res.status(404).json({
            mensaje: "Película no encontrada"
        });
    }

    await pelicula.destroy();

    res.json({
        mensaje: "Película eliminada"
    });
});


// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});