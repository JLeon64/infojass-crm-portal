const express = require("express");
const incidentRoutes = express.Router();
const {
  newIncident,
  getIncidents,
  updateIncident,
} = require("../controllers/incident.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

incidentRoutes.post("/", verifyToken, upload.single("imagen"), newIncident);
incidentRoutes.get("/", verifyToken, getIncidents);
incidentRoutes.put("/:id", verifyToken, updateIncident);

module.exports = incidentRoutes;
