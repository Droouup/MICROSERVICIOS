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


1. ¿Qué ventaja tiene separar usuarios, cursos y matrículas en servicios diferentes? 
Permite que el sistema sea más ordenado al aislar responsabilidades. Facilita el mantenimiento, permite que diferentes desarrolladores trabajen en partes distintas al mismo tiempo, y si un servicio necesita más recursos (por ejemplo, si hay muchas consultas de matrículas), se puede escalar solo ese servicio sin afectar al resto.  

2. ¿Qué problema aparece si un microservicio se apaga? 
Si un servicio se apaga, las operaciones que dependen estrictamente de él fallarán. Por ejemplo, si se apaga usuarios-service, no podrás crear ni consultar usuarios, y la creación de matrículas fallará. Sin embargo, la ventaja es que el resto del sistema sobrevive: aún podrías seguir consultando cursos sin problemas.  

3. ¿Por qué el API Gateway no debe guardar directamente todos los datos? 
Porque su única responsabilidad es ser el punto de entrada principal ("Centralizar las peticiones del cliente" ) y redirigir el tráfico hacia los servicios correctos. Si guardara datos, se convertiría en un cuello de botella, mezclaría responsabilidades y rompería el principio fundamental de los microservicios, que es la separación y descentralización.  

4. ¿Qué diferencia hay entre ejecutar los servicios manualmente y ejecutarlos con Docker Compose? 
Ejecutarlos manualmente requiere abrir una terminal diferente para cada servicio (en tu caso, cuatro terminales) y gestionar los puertos a mano. Docker Compose permite levantar toda la infraestructura y sus configuraciones con un solo comando (docker compose up), aislando cada servicio en contenedores independientes que se comunican entre sí mediante una red interna automática. 
 
5. ¿Qué cambiaría si se agregara una base de datos independiente para cada microservicio? 
El cambio principal es que los datos no se perderían al reiniciar los servicios, es decir, habría persistencia de datos. Además, cada microservicio sería verdaderamente autónomo, ya que no dependería de la memoria temporal del servidor. A nivel de arquitectura, tendrías que levantar contenedores adicionales para las bases de datos (como PostgreSQL o MongoDB) y conectarlos a sus respectivos microservicios a través del archivo docker-compose.yml
