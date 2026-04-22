const express = require("express");
const authRoutes = express.Router();
const { login } = require("../controllers/auth.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

// POSTs
authRoutes.post("/login", login);

// GETs
authRoutes.get("/perfil", verifyToken, (req, res) => {
  res.status(200).json({ mensaje: "Has pasado", datos_usuario: req.user });
});

module.exports = authRoutes;
