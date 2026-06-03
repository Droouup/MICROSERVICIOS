const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3003;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27019/matriculasdb";

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB (matriculas-db)"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB", err));

const matriculaSchema = new mongoose.Schema({
  usuarioId: { type: String, required: true },
  cursoId: { type: String, required: true },
  fecha: { type: Date, default: Date.now }
});
const Matricula = mongoose.model("Matricula", matriculaSchema);

app.post("/matriculas", async (req, res) => {
  try {
    const { usuarioId, cursoId } = req.body;
    if (!usuarioId || !cursoId) return res.status(400).json({ mensaje: "IDs obligatorios" });
    const nuevaMatricula = new Matricula({ usuarioId, cursoId });
    await nuevaMatricula.save();
    res.status(201).json(nuevaMatricula);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get("/matriculas", async (req, res) => {
  try { res.json(await Matricula.find()); }
  catch (error) { res.status(500).json({ error: error.message }); }
});

app.listen(PORT, () => console.log(`matriculas-service en puerto ${PORT}`));
