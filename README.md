# Sistema Académico Full-Stack | Arquitectura de Microservicios

Aplicación web integral desarrollada con una arquitectura backend orientada a microservicios independientes, orquestados mediante un API Gateway y contenerizados con Docker. Incluye un panel de administración en el frontend para interactuar con los servicios.

## 🚀 Tecnologías y Herramientas
* **Frontend:** HTML5, JavaScript Vanilla, Bootstrap 5.
* **Backend:** Node.js, Express.
* **Base de Datos:** MongoDB, Mongoose.
* **Infraestructura:** Docker, Docker Compose.
* **Comunicación:** API REST, Axios (comunicación interna).

## 🏗️ Arquitectura del Sistema
El proyecto implementa el patrón **"Database per Service"** (Una base de datos por microservicio) para garantizar un bajo acoplamiento y alta disponibilidad.

1. **Frontend (Panel Web):** Interfaz gráfica de usuario.
2. **API Gateway (`puerto 3000`):** Enrutador centralizado que recibe las peticiones del cliente y las distribuye.
3. **Microservicios Node.js:**
   * `usuarios-service` (`:3001`): Gestión de estudiantes.
   * `cursos-service` (`:3002`): Gestión de malla curricular.
   * `matriculas-service` (`:3003`): Lógica de asignación y cruce de datos.
   * `profesores-service` (`:3004`): Gestión del cuerpo docente.
4. **Bases de Datos Independientes:** Cada microservicio cuenta con su propio contenedor de MongoDB exclusivo.

## ⚙️ Instalación y Uso
Toda la infraestructura (9 contenedores) se levanta con un único comando gracias a Docker Compose:

```bash
docker compose up --build -d
```

Luego de que los contenedores estén en ejecución, puedes levantar el frontend o consumir el API Gateway directamente desde `http://localhost:3000`.
