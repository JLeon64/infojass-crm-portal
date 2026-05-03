const express = require("express");
const contactRoutes = express.Router();
const { sendContactEmail } = require("../controllers/contact.controller");

contactRoutes.post("/", sendContactEmail);

module.exports = contactRoutes;
