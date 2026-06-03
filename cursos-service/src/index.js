const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27018/cursosdb";

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB (cursos-db)"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB", err));

const cursoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  creditos: { type: Number, required: true }
});
const Curso = mongoose.model("Curso", cursoSchema);

app.get("/health", (req, res) => res.json({ servicio: "cursos-service", estado: "OK" }));

app.post("/cursos", async (req, res) => {
  try {
    const { nombre, creditos } = req.body;
    if (!nombre || !creditos) return res.status(400).json({ mensaje: "Datos incompletos" });
    const nuevoCurso = new Curso({ nombre, creditos });
    await nuevoCurso.save();
    res.status(201).json(nuevoCurso);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get("/cursos", async (req, res) => {
  try { res.json(await Curso.find()); }
  catch (error) { res.status(500).json({ error: error.message }); }
});

app.get("/cursos/:id", async (req, res) => {
  try {
    const curso = await Curso.findById(req.params.id);
    if (!curso) return res.status(404).json({ mensaje: "Curso no encontrado" });
    res.json(curso);
  } catch (error) { res.status(500).json({ error: "ID inválido" }); }
});

app.listen(PORT, () => console.log(`cursos-service en puerto ${PORT}`));
