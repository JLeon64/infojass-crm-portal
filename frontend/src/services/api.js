import axios from "axios";

// Creamos una instancia centralizada de Axios para la conexión con el Backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

// Interceptor para inyectar automáticamente el token en cada petición si existe
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Interceptor para atrapar errores 401 (No autorizado) a nivel global y expulsar al usuario.
// Se excluyen los endpoints de autenticación (/login, /register) para que sus errores
// lleguen al catch del formulario en lugar de provocar una recarga de página.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";
    const isAuthEndpoint = url.endsWith("/login") || url.endsWith("/register");
    if (error.response?.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
      localStorage.removeItem("userRole");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default api;
