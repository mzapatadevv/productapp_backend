const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Obtener todos los productos
app.get("/productos", (req, res) => {
  db.query("SELECT * FROM productos", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Obtener un producto por id
app.get("/productos/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM productos WHERE id_producto = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(404).json({ message: "Producto no encontrado" });
    res.json(result[0]);
  });
});

// Crear un producto
app.post("/productos", (req, res) => {
  const { nombre_producto, descripcion_producto, cantidad_producto, precio_producto } = req.body;
  db.query(
    "INSERT INTO productos (nombre_producto, descripcion_producto, cantidad_producto, precio_producto) VALUES (?, ?, ?, ?)",
    [nombre_producto, descripcion_producto, cantidad_producto, precio_producto],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({
        id: result.insertId,
        nombre_producto,
        descripcion_producto,
        cantidad_producto,
        precio_producto
      });
    }
  );
});

// Actualizar un producto
app.put("/productos/:id", (req, res) => {
  const { id } = req.params;
  const { nombre_producto, descripcion_producto, cantidad_producto, precio_producto } = req.body;

  db.query(
    "UPDATE productos SET nombre_producto = ?, descripcion_producto = ?, cantidad_producto = ?, precio_producto = ? WHERE id_producto = ?",
    [nombre_producto, descripcion_producto, cantidad_producto, precio_producto, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Producto actualizado correctamente" });
    }
  );
});

// Eliminar un producto
app.delete("/productos/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM productos WHERE id_producto = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Producto eliminado correctamente" });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
