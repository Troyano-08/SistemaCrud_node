# SANTRIX STUDIO CRUD

Sistema web CRUD completo para la empresa SANTRIX STUDIO, desarrollado con Node.js, Express, MySQL, EJS y consultas SQL directas mediante `mysql2`.

## Qué hace el proyecto

Permite administrar desde navegador:

- Dashboard principal con métricas rápidas
- CRUD de clientes
- CRUD de servicios
- CRUD de proyectos con relaciones a cliente, servicio y usuario
- CRUD de pagos con relación a proyectos
- CRUD de usuarios sin autenticación

## Tecnologías usadas

- Node.js
- Express
- MySQL
- mysql2
- EJS
- dotenv
- method-override
- CSS propio

## Estructura principal

```text
crud_node/
├── app.js
├── package.json
├── .env.example
├── config/
│   └── db.js
├── controllers/
├── models/
├── routes/
├── views/
│   ├── partials/
│   ├── clientes/
│   ├── servicios/
│   ├── proyectos/
│   ├── pagos/
│   ├── usuarios/
│   └── error/
└── public/
    └── css/
        └── styles.css
```

## Configuración del entorno

1. Crea un archivo `.env` en la raíz del proyecto.
2. Usa este contenido como base:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=santrix_studio_db
DB_PORT=3306
PORT=3000
```

## Instalación

Dentro del proyecto ejecuta:

```bash
npm install
```

## Ejecución

Para iniciar el sistema:

```bash
npm start
```

La aplicación quedará disponible en:

```text
http://localhost:3000
```

## Rutas principales

- `/` Dashboard
- `/clientes` Gestión de clientes
- `/servicios` Gestión de servicios
- `/proyectos` Gestión de proyectos
- `/pagos` Gestión de pagos
- `/usuarios` Gestión de usuarios

## Notas de uso

- La base de datos esperada es `santrix_studio_db`.
- No se usa ORM; toda la persistencia se maneja con SQL directo.
- Para edición y eliminación se usa `method-override` con `_method`.
- Si lo deseas, puedes instalar `nodemon` por tu cuenta para desarrollo, pero no es obligatorio.
