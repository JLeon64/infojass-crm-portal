const express = require("express");
const userRoutes = express.Router();
const {
  getUsers,
  deleteUser,
  createUser,
  updateUser
} = require("../controllers/user.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

// Middleware auxiliar para verificar SuperAdmin
const verifySuperAdmin = (req, res, next) => {
  if (req.user.rol !== "SUPERADMIN") {
    return res.status(403).json({ error: "Acceso denegado. Se requiere nivel SUPERADMIN." });
  }
  next();
};

userRoutes.get("/", verifyToken, verifySuperAdmin, getUsers);
userRoutes.post("/", verifyToken, verifySuperAdmin, createUser);
userRoutes.put("/:id", verifyToken, verifySuperAdmin, updateUser);
userRoutes.delete("/:id", verifyToken, verifySuperAdmin, deleteUser);

module.exports = userRoutes;
