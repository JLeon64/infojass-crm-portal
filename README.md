# Infojass CRM & Portal de Cliente

<div align="center">
  <img src="https://res.cloudinary.com/dcr1r7dl1/image/upload/v1776874452/full-logo_emrzdo.webp" alt="Infojass Logo" width="300"/>
  <br/>
  <p><b>Modernización Web y Plataforma de Gestión de Incidencias para Clientes.</b></p>
  <p><i>Trabajo de Fin de Grado (TFG) — Desarrollo de Aplicaciones Web</i></p>
</div>

---

## Sobre el Proyecto

Este repositorio contiene el código fuente del **Portal de Cliente y CRM de Infojass**.
Nace con un doble propósito:

1. **Proyecto Real**: Modernizar la presencia online de la empresa de soluciones informáticas *Infojass* y proporcionar una plataforma web funcional para que sus clientes puedan gestionar el soporte técnico y sus incidencias de manera autónoma.
2. **Proyecto Académico**: Sirve como Trabajo de Fin de Grado (TFG), demostrando la aplicación práctica de tecnologías full-stack modernas, arquitectura escalable, diseño UI/UX y buenas prácticas de desarrollo.

## Características Principales

- **Landing Page Corporativa** — Diseño responsive con soporte nativo Dark/Light Mode, carrusel de clientes, portafolio de webs y formulario de contacto con envío real por email.
- **Autenticación y Roles** — Sistema de acceso basado en roles (SuperAdmin, Técnico, Trabajador, Particular) con tokens **PASETOv3** simétrico y contraseñas cifradas con Bcrypt.
- **Gestión de Incidencias (Tickets)** — Creación, seguimiento y resolución de tickets con soporte para imágenes adjuntas y sincronización en tiempo real con STEL Order.
- **Integración STEL Order API** — Sincronización bidireccional entre el portal web y el ERP STEL Order para mantener la consistencia entre soporte y facturación.
- **Panel de Administración** — Gestión completa de usuarios (crear, editar, eliminar), flujo de aprobación/rechazo de solicitudes de registro, y sincronización de empresas cliente desde STEL Order.
- **Notificaciones por Email** — Emails automáticos de resolución de cuentas con plantillas HTML personalizadas (Nodemailer + SMTP).
- **Páginas Legales** — Aviso legal, política de privacidad y política de cookies (RGPD/LSSI-CE).

## Stack Tecnológico

**Frontend**
- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Chakra UI v2](https://chakra-ui.com/) — sistema de diseño con Dark Mode
- [React Router v7](https://reactrouter.com/) — navegación declarativa
- [Framer Motion](https://www.framer.com/motion/) — animaciones
- [Axios](https://axios-http.com/) — cliente HTTP con interceptores de autenticación

**Backend**
- [Node.js](https://nodejs.org/) + [Express 5](https://expressjs.com/) — API RESTful
- [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/) — base de datos NoSQL
- [PASETOv3](https://paseto.io/) + [Bcrypt](https://www.npmjs.com/package/bcrypt) — autenticación segura
- [Nodemailer](https://nodemailer.com/) — envío de emails vía SMTP
- [Multer](https://github.com/expressjs/multer) — subida de archivos
- [Axios](https://axios-http.com/) — integración con API REST de STEL Order

## Arquitectura del Proyecto

```
infojass-crm-portal/
├── frontend/
│   ├── public/assets/          # Imágenes, logos, favicon
│   └── src/
│       ├── hooks/              # useColors, useLandingColors (tokens de dark mode)
│       ├── pages/              # Landing, Login, Dashboard, Legal
│       ├── components/
│       │   ├── dashboard/      # DashboardHeader, IncidentTable, modals, badges
│       │   ├── Landing/        # Secciones de la landing page
│       │   └── ui/             # Wrappers de Chakra UI
│       └── services/api.js     # Instancia axios centralizada con interceptores
└── backend/
    ├── src/
    │   ├── controllers/        # auth, incidents, users, empresas, contact
    │   ├── models/             # Esquemas Mongoose: User, Incident, Empresa
    │   ├── routes/             # Endpoints de la API
    │   ├── config/             # Conexión DB, configuración Nodemailer
    │   └── middlewares/        # Verificación PASETO, subida de archivos (Multer)
    ├── uploads/                # Imágenes adjuntas a incidencias (excluido en .gitignore)
    └── seed.js                 # Script para poblar la BD con datos de prueba
```

## Instalación y Ejecución en Local

### Prerrequisitos
- Node.js v18 o superior
- MongoDB local o clúster en [MongoDB Atlas](https://www.mongodb.com/atlas)
- *(Opcional)* Credenciales de la API de STEL Order
- *(Opcional)* Servidor SMTP para el envío de emails

### Backend

```bash
cd backend
npm install
```

Crea `backend/.env` a partir de `backend/.env.example` y configura:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 3000) |
| `DB_URL` | URI de conexión a MongoDB |
| `PASETO_KEY` | Clave hexadecimal de 32 bytes para firmar tokens |
| `STEL_API_KEY` | API Key de STEL Order |
| `PUBLIC_BASE_URL` | URL pública del backend (para adjuntos en STEL) |
| `FRONTEND_URL` | URL del frontend (usada en emails de aprobación) |
| `SMTP_HOST` | Servidor SMTP |
| `SMTP_USER` | Usuario/email SMTP (remitente) |
| `SMTP_PASS` | Contraseña SMTP |
| `SMTP_CONTACT_TO` | Email donde se reciben los mensajes del formulario de contacto (debe ser diferente a `SMTP_USER` para evitar filtros self-send) |

```bash
node seed.js      # Opcional: poblar BD con datos de prueba
npm run dev       # Servidor de desarrollo con nodemon
```

### Frontend

```bash
cd frontend
npm install
```

Crea `frontend/.env` si el backend no corre en el puerto por defecto:

```env
VITE_API_URL=http://localhost:3000
```

```bash
npm run dev       # Servidor de desarrollo Vite (http://localhost:5173)
npm run build     # Build de producción → dist/
```

## Despliegue

El proyecto está diseñado para desplegarse con las siguientes configuraciones recomendadas:

- **Frontend** → [Vercel](https://vercel.com/) (detección automática de Vite). Configura `VITE_API_URL` en las variables de entorno del proyecto apuntando a la URL del backend en producción.
- **Backend** → Cualquier plataforma que soporte Node.js (Railway, Render, VPS...). Configura todas las variables del `.env.example` en el panel de entorno de la plataforma elegida.
- **Base de datos** → [MongoDB Atlas](https://www.mongodb.com/atlas) (tier gratuito suficiente para el proyecto).

> **Importante**: Nunca subas el archivo `.env` al repositorio. Está incluido en `.gitignore`.

---

## Agradecimientos

- A **Jose Antonio Yébenes**, gerente de *Infojass*, por permitirme libertad absoluta con el proyecto y ayudarme con ideas de diseño y contenido.
- A mi tutor **Raúl**, quien me ayudó con el síndrome del lienzo en blanco arrojando luz durante la primera etapa.
- A todas las comunidades, documentaciones y repositorios que me resultaron de ayuda cuando lo necesité.

## Autor

**Javier Pérez León**  
Tutor Académico: Raúl Albiol Salguero

<div align="center">
  <br/>
  <i>Desarrollado combinando exigencia académica y necesidades reales.</i>
</div>
