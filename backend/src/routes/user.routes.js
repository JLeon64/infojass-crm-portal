const express = require("express");
const userRoutes = express.Router();
const {
  getUsers,
  getEmpresas,
  getPendingUsers,
  resolveUser,
  deleteUser,
  createUser,
  updateUser,
  getAssignableClients,
} = require("../controllers/user.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

// Middleware auxiliar para verificar SuperAdmin
const verifySuperAdmin = (req, res, next) => {
  if (req.user.rol !== "SUPERADMIN") {
    return res
      .status(403)
      .json({ error: "Acceso denegado. Se requiere nivel SUPERADMIN." });
  }
  next();
};

const verifyTecnicoOrSuperAdmin = (req, res, next) => {
  if (req.user.rol !== "SUPERADMIN" && req.user.rol !== "TECNICO") {
    return res.status(403).json({ error: "Acceso denegado." });
  }
  next();
};

userRoutes.get("/", verifyToken, verifySuperAdmin, getUsers);
userRoutes.get(
  "/empresas",
  verifyToken,
  verifyTecnicoOrSuperAdmin,
  getEmpresas,
);
userRoutes.get(
  "/clients",
  verifyToken,
  verifyTecnicoOrSuperAdmin,
  getAssignableClients,
);
userRoutes.get("/pending", verifyToken, verifySuperAdmin, getPendingUsers);
userRoutes.post("/", verifyToken, verifySuperAdmin, createUser);
userRoutes.put("/:id/resolve", verifyToken, verifySuperAdmin, resolveUser);
userRoutes.put("/:id", verifyToken, verifySuperAdmin, updateUser);
userRoutes.delete("/:id", verifyToken, verifySuperAdmin, deleteUser);

module.exports = userRoutes;
