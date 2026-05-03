require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const cors = require("cors");
const authRoutes = require("./src/routes/auth.routes");
const incidentRoutes = require("./src/routes/incident.routes");
const userRoutes = require("./src/routes/user.routes");
const contactRoutes = require("./src/routes/contact.routes");
const empresaRoutes = require("./src/routes/empresa.routes");

const path = require("path");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/", authRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/empresas", empresaRoutes);

//Rutas
app.use((req, res, next) => {
  return res.status(404).json({ error: "Route not found" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server @ http://localhost:${PORT} ✅`);
});
