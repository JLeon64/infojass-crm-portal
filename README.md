# Infojass CRM & Portal de Cliente

<div align="center">
  <img src="https://res.cloudinary.com/dcr1r7dl1/image/upload/v1776874452/full-logo_emrzdo.webp" alt="Infojass Logo" width="300"/>
  <br/><br/>
  <p><b>Modernización Web y Plataforma de Gestión de Incidencias</b></p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19"/>
    <img src="https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white" alt="Node.js"/>
    <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5"/>
    <img src="https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb&logoColor=white" alt="MongoDB"/>
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite"/>
  </p>
  <p><i>Trabajo de Fin de Grado — Desarrollo de Aplicaciones Web · The Power FP Oficial</i></p>
</div>

---

## Descripción

Portal web full-stack desarrollado para la empresa de soluciones informáticas **Infojass** (Sevilla). El proyecto cubre una doble necesidad:

- **Landing page corporativa** pública con información de servicios, portfolio y formulario de contacto.
- **Portal privado** que permite a los clientes gestionar sus incidencias de soporte técnico, integrado directamente con el ERP **STEL Order** como fuente de verdad.

Los técnicos de Infojass continúan trabajando en STEL Order como siempre; el portal es la interfaz del cliente final, no un sistema paralelo.

---

## Características

| Módulo | Descripción |
|---|---|
| Landing corporativa | Responsive, Dark/Light Mode, animaciones Framer Motion, cookie banner |
| Autenticación | Registro con aprobación manual, login con PASETO v3 (cifrado simétrico), sesiones de 8h |
| Roles | `SUPERADMIN` · `TECNICO` · `TRABAJADOR` · `PARTICULAR` con permisos diferenciados |
| Incidencias | Crear, consultar y editar tickets sincronizados en tiempo real con STEL Order |
| Adjuntos | Imagen opcional por incidencia (JPEG/PNG/WEBP, máx. 5 MB), visible en portal y en STEL |
| Gestión de usuarios | CRUD completo, flujo de aprobación/rechazo, notificaciones por email |
| Gestión de empresas | Sincronización bajo demanda con clientes de STEL Order (upsert idempotente) |
| Formulario de contacto | Envío real por SMTP desde la landing page |
| Páginas legales | Aviso legal, política de privacidad y cookies (RGPD/LSSI-CE) |

---

## Stack Tecnológico

### Backend
- **Node.js 18+** + **Express 5** — API RESTful
- **MongoDB 7** + **Mongoose 9** — Base de datos de identidades (IAM)
- **PASETO v3** — Tokens de sesión cifrados (AES-256-CTR + HMAC-SHA384)
- **bcrypt** — Hashing de contraseñas (salt factor 10)
- **multer** — Procesamiento y almacenamiento de imágenes adjuntas
- **nodemailer** — Notificaciones y formulario de contacto por SMTP
- **axios** — Integración con la API REST de STEL Order

### Frontend
- **React 19** + **Vite 8** — SPA con HMR y build optimizado
- **Chakra UI v2** — Sistema de diseño accesible con soporte nativo de Dark Mode
- **React Router DOM v7** — Enrutado declarativo con `ProtectedRoute`
- **Framer Motion** — Animaciones de la landing page
- **axios** — Cliente HTTP centralizado con interceptores de autenticación

---

## Estructura del Proyecto

```
infojass-crm-portal/          ← monorepo
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # Conexión a MongoDB
│   │   │   └── mailer.js          # Transporte SMTP (nodemailer)
│   │   ├── controllers/
│   │   │   ├── auth.controller.js      # login, register, perfil
│   │   │   ├── incident.controller.js  # getIncidents, newIncident, updateIncident
│   │   │   ├── user.controller.js      # CRUD usuarios, resolveUser
│   │   │   ├── empresa.controller.js   # listEmpresas, syncEmpresas, deleteEmpresa
│   │   │   └── contact.controller.js   # sendContact
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js      # Verificación PASETO → req.user
│   │   │   └── upload.middleware.js    # multer: validación tipo/tamaño, nombre único
│   │   ├── models/
│   │   │   ├── user.model.js           # User (email, password, rol, status, id_stelorder)
│   │   │   ├── incident.model.js       # Incident (id_stelorder, customer_id, imagePath)
│   │   │   └── empresa.model.js        # Empresa (nombre, id_stelorder, referencia)
│   │   └── routes/
│   │       ├── auth.routes.js
│   │       ├── incident.routes.js
│   │       ├── user.routes.js
│   │       ├── empresa.routes.js
│   │       └── contact.routes.js
│   ├── uploads/incidents/         # Imágenes adjuntas (excluido en .gitignore)
│   ├── index.js                   # Entry point — registra rutas y arranca Express
│   ├── seed.js                    # Poblar BD con usuarios y empresas de prueba
│   └── .env.example               # Plantilla de variables de entorno
│
└── frontend/
    ├── public/assets/             # Logos, favicon, imágenes estáticas
    └── src/
        ├── pages/
        │   ├── Landing.jsx        # Ruta /
        │   ├── Login.jsx          # Ruta /login
        │   ├── Dashboard.jsx      # Ruta /dashboard (protegida)
        │   └── Legal.jsx          # Rutas /aviso-legal /privacidad /cookies
        ├── components/
        │   ├── Landing/           # Hero, Services, Portfolio, Clients, Contact, Footer...
        │   ├── dashboard/         # IncidentTable, NewIncidentModal, IncidentDetailModal...
        │   ├── UserManagement.jsx # Panel SUPERADMIN — usuarios, solicitudes y empresas
        │   ├── ProtectedRoute.jsx # Guarda /dashboard, redirige a /login sin token
        │   └── ui/                # Wrappers de Chakra UI (provider, toaster, tooltip)
        ├── hooks/
        │   ├── useColors.js       # Tokens de color del dashboard (dark/light mode)
        │   └── useLandingColors.js
        ├── services/
        │   └── api.js             # Instancia axios con interceptores de auth y 401
        └── App.jsx                # Definición de rutas con React Router
```

---

## Instalación

### Prerrequisitos

- **Node.js** v18 o superior
- **MongoDB** local o clúster en [MongoDB Atlas](https://www.mongodb.com/atlas) (tier gratuito)
- Credenciales de la **API de STEL Order** (necesarias para la gestión de incidencias)
- Cuenta **SMTP** para el envío de emails (Gmail, SendGrid, Brevo, etc.)

---

### Backend

```bash
cd backend
npm install
```

Copia `.env.example` como `.env` y completa todas las variables:

```bash
cp .env.example .env
```

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `DB_URL` | URI de conexión a MongoDB | `mongodb://localhost:27017/infojass` |
| `PASETO_KEY` | Clave hex de 64 caracteres (32 bytes) para cifrar tokens | `a1b2c3...` |
| `STEL_API_KEY` | API Key de STEL Order | `sk-...` |
| `PUBLIC_BASE_URL` | URL pública del backend (para adjuntos en STEL) | `https://api.infojass.com` |
| `FRONTEND_URL` | URL del frontend (CORS + emails) | `https://portal.infojass.com` |
| `SMTP_HOST` | Servidor SMTP | `smtp.gmail.com` |
| `SMTP_PORT` | Puerto SMTP | `587` |
| `SMTP_SECURE` | TLS directo (`true`) o STARTTLS (`false`) | `false` |
| `SMTP_USER` | Usuario/email del remitente | `noreply@infojass.com` |
| `SMTP_PASS` | Contraseña o App Password del remitente | `...` |
| `SMTP_FROM` | Nombre y email del remitente | `"Infojass" <noreply@infojass.com>` |
| `SMTP_CONTACT_TO` | Email donde llegan los mensajes del formulario de contacto | `info@infojass.com` |

> `SMTP_CONTACT_TO` debe ser diferente de `SMTP_USER` para evitar filtros anti-self-send de algunos proveedores.

```bash
node seed.js    # Opcional: puebla la BD con usuarios y empresas de prueba
npm run dev     # Inicia el servidor con nodemon (recarga automática)
npm start       # Inicia el servidor sin nodemon (producción)
```

---

### Frontend

```bash
cd frontend
npm install
```

Crea `frontend/.env` si el backend no corre en `localhost:3000`:

```env
VITE_API_URL=http://localhost:3000
```

```bash
npm run dev       # Servidor de desarrollo Vite → http://localhost:5173
npm run build     # Build de producción → dist/
npm run preview   # Vista previa del build de producción
npm run lint      # Análisis estático con ESLint
```

---

## Despliegue

### Frontend → Vercel

1. Conecta el repositorio en [vercel.com](https://vercel.com) e indica `frontend/` como directorio raíz.
2. Vercel detecta Vite automáticamente: build command `npm run build`, output `dist/`.
3. Añade `VITE_API_URL` en *Project Settings → Environment Variables* apuntando al backend en producción.
4. El fichero `frontend/vercel.json` incluye la regla de reescritura necesaria para que React Router funcione al acceder directamente a cualquier ruta:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Backend → VPS / PaaS

Despliega en cualquier plataforma con soporte Node.js (Railway, Render, Hetzner, DigitalOcean, etc.):

1. Configura todas las variables de entorno del `.env.example` en el panel de la plataforma.
2. Asegúrate de que `PUBLIC_BASE_URL` apunta a la URL pública del servidor (necesario para que STEL Order descargue las imágenes adjuntas).
3. Restringe CORS a `FRONTEND_URL` — en desarrollo está abierto, en producción solo debe aceptar el dominio del frontend.

### Base de datos → MongoDB Atlas

El tier gratuito de MongoDB Atlas es suficiente para el volumen de datos de este proyecto. Añade la IP del servidor backend a la lista de acceso del clúster.

---

## Notas de Desarrollo

**Adjuntos de imagen en entorno local**
STEL Order descarga las imágenes desde la URL pública del backend (`PUBLIC_BASE_URL`). En desarrollo local (`localhost`), STEL no puede alcanzar esa URL, por lo que los adjuntos no se vinculan en el ERP aunque sí se guardan en `uploads/incidents/` y son visibles en el portal. En producción bajo un dominio público funciona correctamente.

**Codificación UTF-8 en STEL Order**
La API de STEL Order presenta un comportamiento no documentado con caracteres especiales (acentos, ñ) en el cuerpo JSON. El controlador de incidencias implementa una codificación manual de escape Unicode antes de cada petición POST/PUT para evitar la corrupción de texto.

**IDs de estado de incidencia**
Los estados de STEL Order se identifican por números enteros internos de la instancia de Infojass (`895020` → Pendiente, `895000` → Resuelta). Están definidos en el frontend como constantes.

---

## Scripts de prueba

```bash
# Desde la raíz de backend/
node test-stel.js           # Verifica la conexión con la API de STEL Order
node check-trabajador.js    # Consulta un trabajador específico en STEL Order
```

---

## Autor

**Javier Pérez León**
Tutor académico: Raúl Albiol Salguero
Centro: The Power FP Oficial (PROMETEO) — Desarrollo de Aplicaciones Web

---

## Agradecimientos

- A **Jose Antonio Yébenes**, gerente de Infojass, por la confianza y libertad absolutas durante el desarrollo.
- A **Raúl**, tutor académico, por la orientación en la etapa inicial del proyecto.
- A las comunidades de React, Node.js, Chakra UI y MongoDB cuya documentación ha sido fuente constante de consulta.
