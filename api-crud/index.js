const express = require("express");
const conexion = require("./db");

const app = express();
app.use(express.json()); // Para leer JSON en el body

// 🟢 Ruta de prueba
app.get("/", (req, res) => {
  res.send("API CRUD con Express y MySQL 🚀");
});

// 🔵 GET: Obtener todos los usuarios
app.get("/usuarios", (req, res) => {
  conexion.query("SELECT * FROM usuarios", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// 🟢 GET: Obtener un usuario por ID
app.get("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  conexion.query("SELECT * FROM usuarios WHERE id = ?", [id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

// 🟡 POST: Agregar un usuario
app.post("/usuarios", (req, res) => {
  const { nombre, email, edad } = req.body;
  const sql = "INSERT INTO usuarios (nombre, email, edad) VALUES (?, ?, ?)";
  conexion.query(sql, [nombre, email, edad], (err, result) => {
    if (err) throw err;
    res.json({ mensaje: "Usuario agregado ✅", id: result.insertId });
  });
});

// 🟠 PUT: Actualizar un usuario
app.put("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, email, edad } = req.body;
  const sql = "UPDATE usuarios SET nombre=?, email=?, edad=? WHERE id=?";
  conexion.query(sql, [nombre, email, edad, id], (err) => {
    if (err) throw err;
    res.json({ mensaje: "Usuario actualizado ✅" });
  });
});

// 🔴 DELETE: Eliminar un usuario
app.delete("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  conexion.query("DELETE FROM usuarios WHERE id = ?", [id], (err) => {
    if (err) throw err;
    res.json({ mensaje: "Usuario eliminado ✅" });
  });
});

// 🚀 Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
