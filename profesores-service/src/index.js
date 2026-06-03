const express = require('express');
const app = express();
const PORT = 3004;

// Middleware para procesar JSON
app.use(express.json());

// 4. Almacenamiento temporal en un arreglo
let profesores = [];

// 3. Endpoint: GET /profesores
app.get('/profesores', (req, res) => {
    res.json(profesores);
});

// 3. Endpoint: GET /profesores/:id
app.get('/profesores/:id', (req, res) => {
    const idParam = parseInt(req.params.id);
    const profesor = profesores.find(p => p.id === idParam);
    
    if (!profesor) {
        return res.status(404).json({ error: 'Profesor no encontrado' });
    }
    res.json(profesor);
});

// 3. Endpoint: POST /profesores
app.post('/profesores', (req, res) => {
    const nuevoProfesor = {
        id: profesores.length + 1, // Autoincremental simple
        nombre: req.body.nombre,
        especialidad: req.body.especialidad
    };
    profesores.push(nuevoProfesor);
    res.status(201).json(nuevoProfesor);
});

// 2. Iniciar en el puerto 3004
app.listen(PORT, () => {
    console.log(`Servicio de Profesores corriendo en el puerto ${PORT}`);
});
