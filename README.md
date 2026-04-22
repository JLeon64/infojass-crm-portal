# 🚀 Infojass CRM & Portal de Cliente

<div align="center">
  <img src="https://res.cloudinary.com/dcr1r7dl1/image/upload/v1776874452/full-logo_emrzdo.webp" alt="Infojass Logo" width="300"/>
  <br/>
  <p><b>Modernización Web y Plataforma de Gestión de Incidencias para Clientes.</b></p>
  <p><i>Trabajo de Fin de Grado (TFG) - Desarrollo de Aplicaciones Web</i></p>
</div>

---

## 📖 Sobre el Proyecto

Este repositorio contiene el código fuente para el **Portal de Cliente y CRM de Infojass**. 
Nace con un doble propósito:

1. **Proyecto Real**: Modernizar la presencia online de la empresa de soluciones informáticas *Infojass* y proporcionar una plataforma web funcional para que sus clientes puedan gestionar el soporte técnico y sus incidencias de manera autónoma.
2. **Proyecto Académico**: Sirve como Trabajo de Fin de Grado (TFG), demostrando la aplicación práctica de tecnologías full-stack modernas, arquitecturas escalables, diseño de UI/UX y metodologías ágiles.

## ✨ Características Principales

- 🏢 **Landing Page Corporativa**: Diseño atractivo, moderno y responsive, optimizado para SEO. Incluye transiciones fluidas, carrusel de clientes y soporte nativo para temas Claro/Oscuro (*Dark/Light Mode*).
- 🔐 **Sistema de Roles y Autenticación**: Gestión de accesos estricta basada en roles (SuperAdmin, Técnico, Trabajador, Particular) utilizando tokens seguros con **PASETOv3** (Platform-Agnostic Security Tokens), previniendo vulnerabilidades comunes.
- 🎫 **Gestión Integral de Incidencias (Tickets)**: Creación, seguimiento, modificación de estados y resolución del ciclo de vida de las incidencias en tiempo real.
- 🔌 **Integración con STEL Order API**: Sincronización bidireccional entre esta plataforma web y el ERP STEL Order para mantener la consistencia de datos entre el área de soporte y la facturación.
- 📱 **Experiencia de Usuario (UX/UI)**: Interfaz construida con Chakra UI, pensada *Mobile-First*, garantizando usabilidad en cualquier dispositivo, buscando un diseño limpio y minimalista.

## 🛠️ Stack Tecnológico

**Frontend:**
- [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- [Chakra UI](https://chakra-ui.com/) (Librería de componentes y sistema de diseño)
- [React Router](https://reactrouter.com/) (Navegación declarativa)

**Backend:**
- [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) (API RESTful)
- [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/) (Base de datos NoSQL)
- [PASETO](https://paseto.io/) (v3) & [Bcrypt](https://www.npmjs.com/package/bcrypt) (Autenticación robusta y encriptado)
- Integración externa con API REST de STEL Order.

## 🏗️ Arquitectura del Proyecto

El proyecto está estructurado en un monorepo que separa las responsabilidades del cliente y el servidor:

```text
crm-infojass/
├── frontend/       # Aplicación SPA React (Landing Page + Portal Cliente)
│   ├── public/     # Assets estáticos (imágenes, iconos)
│   ├── src/        
│   │   ├── components/ # Componentes UI reutilizables
│   │   ├── assets/     # Hojas de estilo y recursos compilados
│   │   └── ...
│   └── package.json
└── backend/        # API REST Node.js
    ├── src/
    │   ├── controllers/# Lógica de negocio
    │   ├── models/     # Esquemas de Mongoose
    │   ├── routes/     # Endpoints de la API
    │   ├── middlewares/# Verificación PASETO, subida de archivos, etc.
    ├── uploads/    # Archivos locales subidos por usuarios (ignorado en git)
    └── package.json
```

## 🚀 Instalación y Ejecución en Local

### Prerrequisitos
- Node.js (v18 o superior)
- MongoDB instalado localmente o acceso a un clúster en MongoDB Atlas.
- (Opcional) Credenciales de acceso a la API de STEL Order para sincronización.

### Configuración del Servidor (Backend)
1. Navega al directorio backend: `cd backend`
2. Instala las dependencias: `npm install`
3. Crea un archivo `.env` tomando como referencia el `.env.example` y configura tus variables (`PORT`, `MONGO_URI`, claves de PASETO, etc.).
4. *(Opcional)* Si deseas poblar la base de datos con usuarios y empresas de prueba: `node seed.js`
5. Inicia el servidor de desarrollo: `npm run dev`

### Configuración del Cliente (Frontend)
1. Abre una nueva terminal y navega al directorio frontend: `cd frontend`
2. Instala las dependencias: `npm install`
3. Inicia el servidor de desarrollo de Vite: `npm run dev`

---
## 🌟 Agradecimientos
- A **Jose Antonio Yébenes**, gerente de *Infojass*, por permitirme libertad absoluta con el proyecto  y ayundándome con ideas de diseño y escritura.

- A mi tutor, **Raúl** quien me ayudo con el *síndrome del lienzo en blanco*, arrojándome luz durante la primera etapa.

- A todas las comunidades, blogs, tutoriales y repositorios tan bien documentados y explicados que me resultaron de infinita ayuda cuando lo necesité.

## 👨‍💻 Autor

- **Javier Pérez León**
- **Tutor Académico**: Raul Albiol Salguero



<div align="center">
  <br/>
  <i>Desarrollado con ❤️ combinando exigencia académica y necesidades reales.</i>
</div>
