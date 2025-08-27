const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: "localhost",
  user: "root", // tu usuario de MySQL
  password: "", // tu contraseña de MySQL
  database: "crud_db",
});

conexion.connect((err) => {
  if (err) throw err;
  console.log("Conectado a MySQL ✅");
});

module.exports = conexion;
