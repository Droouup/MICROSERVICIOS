# Sistema Académico - Microservicios

Proyecto práctico de arquitectura backend. Consiste en un sistema académico segmentado en microservicios independientes, orquestados mediante un API Gateway y contenerizados con Docker.

## Tecnologías utilizadas
* **Node.js & Express:** Creación de los servidores y endpoints REST.
* **Axios:** Comunicación interna entre el Gateway y los microservicios.
* **Docker & Docker Compose:** Contenerización y orquestación de todo el ecosistema.

## Estructura de Servicios
* `api-gateway` (Puerto 3000) - Puerta de entrada del cliente.
* `usuarios-service` (Puerto 3001) - Gestión de estudiantes.
* `cursos-service` (Puerto 3002) - Gestión de cursos.
* `matriculas-service` (Puerto 3003) - Registro de matrículas.
* `profesores-service` (Puerto 3004) - Gestión de profesores.
