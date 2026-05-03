const express = require("express");
const authRoutes = express.Router();
const { login, register } = require("../controllers/auth.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

authRoutes.post("/login", login);
authRoutes.post("/register", register);

module.exports = authRoutes;
