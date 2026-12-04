# 🍽️ Sistema de Gestión para Restaurante

Sistema web para la gestión y administración de un restaurante, desarrollado mediante una **arquitectura monolítica modular de tres capas**, que permite organizar las funcionalidades del negocio de manera estructurada y facilitar su mantenimiento.

## 📌 Descripción del proyecto

El sistema permite gestionar las operaciones principales de un restaurante, incluyendo autenticación de usuarios, administración de mesas, registro de ventas, procesamiento de pagos y generación de reportes.

La aplicación cuenta con un sistema de autenticación basado en sesiones, protección de rutas y conexión a una base de datos MySQL.

## 🚀 Funcionalidades principales

- **Autenticación:** inicio de sesión y gestión de sesiones de usuario.
- **Seguridad:** protección de rutas y límite de intentos de autenticación.
- **Gestión de mesas:** administración y consulta de mesas del restaurante.
- **Gestión de ventas:** registro de ventas mediante transacciones.
- **Gestión de pagos:** procesamiento de pagos mediante procedimientos almacenados.
- **Cálculo de IGV:** aplicación del impuesto correspondiente a las ventas.
- **Reportes:** generación de información para el seguimiento de las operaciones.
- **Interfaz web:** páginas para el acceso y uso del sistema.

## 🏗️ Arquitectura del sistema

El proyecto utiliza una **arquitectura monolítica modular de tres capas**, separando las responsabilidades para mejorar la organización, el mantenimiento y la escalabilidad del código.

| Capa | Directorio | Responsabilidad |
|---|---|---|
| Presentación | `src/presentacion/` | Rutas, controladores y middlewares. |
| Negocio | `src/negocio/` | Lógica de negocio y servicios. |
| Datos | `src/datos/` | Acceso a MySQL mediante repositorios. |

## 📂 Estructura del proyecto

```text
sistema-restaurante/
│
├── public/
│   ├── index.html
│   ├── login.html
│   └── img/
│       └── RESTAURANTE.jpg
│
├── src/
│   ├── server.js
│   ├── app.js
│   │
│   ├── config/
│   │   └── Configuración y conexión a MySQL
│   │
│   ├── presentacion/
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── middlewares/
│   │
│   ├── negocio/
│   │   └── services/
│   │       ├── auth
│   │       ├── venta
│   │       ├── pago
│   │       ├── mesa
│   │       └── reporte
│   │
│   └── datos/
│       └── repositories/
│
├── scripts/
│   └── crear-usuario.js
│
├── docs/
│   └── ARQUITECTURA.md
│
├── .env.example
├── .gitignore
├── LEEME.md
├── package.json
└── README.md
```

## 🛠️ Tecnologías utilizadas

- **Backend:** Node.js
- **Servidor:** Express.js
- **Base de datos:** MySQL
- **Frontend:** HTML, CSS y JavaScript
- **Gestión de dependencias:** npm
- **Control de versiones:** Git y GitHub

## 📋 Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js
- npm
- MySQL Server
- Git

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone URL_DE_TU_REPOSITORIO
```

### 2. Ingresar al directorio

```bash
cd sistema-restaurante
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crea una copia del archivo `.env.example` y renómbrala como `.env`.

En Windows CMD:

```cmd
copy .env.example .env
```

En Linux o macOS:

```bash
cp .env.example .env
```

Configura las credenciales de conexión a MySQL según los nombres de variables definidos en `.env.example`.

### 5. Configurar la base de datos

- Inicia el servicio de MySQL.
- Crea la base de datos del sistema.
- Importa el archivo SQL de la base de datos.
- Verifica que las credenciales configuradas en `.env` sean correctas.

### 6. Iniciar el servidor

```bash
npm start
```

### 7. Acceder al sistema

Abre el navegador y visita:

```text
http://localhost:3000
```

El sistema redirigirá al usuario a la pantalla de inicio de sesión.

## 👤 Crear un usuario

Para registrar un nuevo usuario mediante el script incluido en el proyecto, ejecuta:

```bash
npm run crear-usuario
```

## 🔐 Seguridad

- Autenticación mediante sesiones.
- Protección de endpoints que requieren iniciar sesión.
- Control de intentos de acceso.
- Variables de entorno para las credenciales de conexión.
- Operaciones de venta protegidas mediante transacciones en MySQL.

**Importante:** No publiques el archivo `.env` ni credenciales de acceso en el repositorio.

## 📖 Documentación

Para conocer más detalles sobre la organización y el funcionamiento interno del proyecto, consulta:

- `docs/ARQUITECTURA.md`: documentación de la arquitectura del sistema.
- `LEEME.md`: instrucciones adicionales del proyecto.

## 👨‍💻 Autor

**Eber Peñaloza**

Proyecto académico de desarrollo de software.

---

⭐ Si este proyecto te resulta interesante, no olvides darle una estrella al repositorio.