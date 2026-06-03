const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); // <-- Nueva librería

const app = express();
const PORT = process.env.PORT || 3001;

// La URL de conexión viene del docker-compose.yml
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/usuariosdb";

app.use(cors());
app.use(express.json());

// 1. CONEXIÓN A LA BASE DE DATOS
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB (usuarios-db)"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB", err));

// 2. DEFINIR EL ESQUEMA Y MODELO
const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true }
});

// Nota: MongoDB genera automáticamente un ID único llamado _id
const Usuario = mongoose.model("Usuario", usuarioSchema);


// --- ENDPOINTS ---

app.get("/health", (req, res) => {
  res.json({ servicio: "usuarios-service", estado: "OK" });
});

// Crear un usuario (Guardar en base de datos)
app.post("/usuarios", async (req, res) => {
  try {
    const { nombre, email } = req.body;

    if (!nombre || !email) {
      return res.status(400).json({
        mensaje: "El nombre y el email son obligatorios"
      });
    }

    const nuevoUsuario = new Usuario({ nombre, email });
    await nuevoUsuario.save(); // <-- Mongoose lo guarda

    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener todos los usuarios
app.get("/usuarios", async (req, res) => {
  try {
    const usuarios = await Usuario.find(); // <-- Mongoose busca todos
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener un usuario por ID
app.get("/usuarios/:id", async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id); // <-- Búsqueda por _id
    
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: "ID inválido o error en el servidor" });
  }
});

app.listen(PORT, () => {
  console.log(`usuarios-service ejecutándose en puerto ${PORT}`);
});
