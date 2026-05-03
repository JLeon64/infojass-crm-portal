const express = require("express");
const empresaRoutes = express.Router();
const {
  getEmpresas,
  syncEmpresas,
  deleteEmpresa,
} = require("../controllers/empresa.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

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

empresaRoutes.get("/", verifyToken, verifyTecnicoOrSuperAdmin, getEmpresas);
empresaRoutes.post("/sync", verifyToken, verifySuperAdmin, syncEmpresas);
empresaRoutes.delete("/:id", verifyToken, verifySuperAdmin, deleteEmpresa);

module.exports = empresaRoutes;
