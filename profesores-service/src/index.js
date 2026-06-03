const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3004;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27020/profesoresdb";

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB (profesores-db)"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB", err));

const profesorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especialidad: { type: String, required: true }
});
const Profesor = mongoose.model("Profesor", profesorSchema);

app.post("/profesores", async (req, res) => {
  try {
    const { nombre, especialidad } = req.body;
    if (!nombre || !especialidad) return res.status(400).json({ mensaje: "Datos incompletos" });
    const nuevoProfesor = new Profesor({ nombre, especialidad });
    await nuevoProfesor.save();
    res.status(201).json(nuevoProfesor);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get("/profesores", async (req, res) => {
  try { res.json(await Profesor.find()); }
  catch (error) { res.status(500).json({ error: error.message }); }
});

app.get("/profesores/:id", async (req, res) => {
  try {
    const profesor = await Profesor.findById(req.params.id);
    if (!profesor) return res.status(404).json({ mensaje: "Profesor no encontrado" });
    res.json(profesor);
  } catch (error) { res.status(500).json({ error: "ID inválido" }); }
});

app.listen(PORT, () => console.log(`profesores-service en puerto ${PORT}`));
