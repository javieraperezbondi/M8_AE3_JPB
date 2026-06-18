// Importación del framework Express
const express = require("express");

console.log("1. Express cargado correctamente");

// Inicialización de la aplicación
const app = express();

// Middleware para procesar datos JSON
app.use(express.json());

console.log("2. Intentando cargar las rutas...");

// Importación de las rutas de archivos
const filesRoutes = require("./routes/filesroutes");

console.log("3. Rutas cargadas correctamente");

// Registro de las rutas en la aplicación
app.use("/", filesRoutes);

// Inicio del servidor en el puerto 3000
app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000");
});