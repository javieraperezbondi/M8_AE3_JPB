// Importación de módulos necesarios
const express = require("express");
const multer = require("multer");
const fs = require("fs");

const router = express.Router();

// Configuración del almacenamiento de archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Configuración de Multer con límite de 20 MB
const upload = multer({
  storage,
  limits: {
    fileSize: 20 * 1024 * 1024,
  },
});

// Endpoint para subir archivos
router.post(
  "/upload",
  upload.single("archivo"),
  (req, res) => {
    res.status(201).json({
      mensaje: "Archivo subido correctamente",
      archivo: req.file.filename,
    });
  }
);

// Endpoint para listar archivos
router.get("/files", (req, res) => {
  fs.readdir("uploads", (err, files) => {
    if (err) {
      return res.status(500).json({
        error: "No se pudieron leer los archivos",
      });
    }

    res.status(200).json(files);
  });
});

// Exportación del router
module.exports = router;