require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const connectDB = require("./src/config/db");
const User = require("./src/models/user.model");
const Empresa = require("./src/models/empresa.model");
const Incident = require("./src/models/incident.model");

const seedDB = async () => {
  await connectDB();

  try {
    console.log("Limpiando base de datos...");
    await User.deleteMany({});
    await Empresa.deleteMany({});
    await Incident.deleteMany({});

    console.log("Generando Empresa...");
    const empresa1 = new Empresa({
      nombre: "Acme Corp (ID Ficticio)",
      id_stelorder: 123456,
    });
    await empresa1.save();

    console.log("Generando Usuarios de prueba...");
    const encryptedPass = await bcrypt.hash("password", 10);

    const usersToCreate = [
      {
        email: "superadmin@infojass.net",
        name: "Admin Suprema",
        password: encryptedPass,
        rol: "SUPERADMIN",
        is_vip: true,
      },
      {
        email: "tecnico@infojass.net",
        name: "Técnico Juan",
        password: encryptedPass,
        rol: "TECNICO",
      },
      {
        email: "trabajador@infojass.net",
        name: "Trabajador Acme",
        password: encryptedPass,
        rol: "TRABAJADOR",
        id_empresa: empresa1._id,
      },
      {
        email: "particular@infojass.net",
        name: "Cliente Particular",
        password: encryptedPass,
        rol: "PARTICULAR",
        id_stelorder: 999999,
      },
    ];

    await User.insertMany(usersToCreate);

    console.log("¡Semilla plantada correctamente!");
    console.log("Credenciales generadas:");
    usersToCreate.forEach((u) =>
      console.log(`- ${u.email} / password (${u.rol})`),
    );

    process.exit(0);
  } catch (error) {
    console.error("Error poblando DB: ", error);
    process.exit(1);
  }
};

seedDB();
