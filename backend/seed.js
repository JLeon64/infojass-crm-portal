// SEED GENERADA

require("dotenv").config();
const axios = require("axios");
const bcrypt = require("bcrypt");
const connectDB = require("./src/config/db");
const User = require("./src/models/user.model");
const Empresa = require("./src/models/empresa.model");
const Incident = require("./src/models/incident.model");

const STEL_HEADERS = { APIKEY: process.env.STEL_API_KEY };
const PASSWORD = "password";

// ── Helpers ──────────────────────────────────────────────────────────────────

const stelDelete = async (id) => {
  await axios.delete(`https://app.stelorder.com/app/incidents/${id}`, {
    headers: STEL_HEADERS,
  });
};

// ── Pasos ────────────────────────────────────────────────────────────────────

async function limpiarIncidenciasStel() {
  const incidencias = await Incident.find(
    { id_stelorder: { $exists: true } },
    "id_stelorder reference",
  );

  if (incidencias.length === 0) {
    console.log("  (no hay incidencias en Mongo que eliminar de STEL)");
    return;
  }

  let ok = 0;
  let fail = 0;
  for (const inc of incidencias) {
    try {
      await stelDelete(inc.id_stelorder);
      ok++;
    } catch {
      fail++;
    }
  }
  console.log(
    `  ${ok} eliminadas de STEL Order${fail ? `, ${fail} fallidas (ya inexistentes o sin permiso)` : ""}`,
  );
}

async function sincronizarEmpresas() {
  const { data } = await axios.get("https://app.stelorder.com/app/clients", {
    headers: STEL_HEADERS,
  });

  const clientes = data.filter((c) => !c.deleted);
  const empresas = [];

  for (const c of clientes) {
    const empresa = await Empresa.create({
      nombre: c["legal-name"] || c.name,
      id_stelorder: c.id,
      referencia: c["full-reference"],
    });
    empresas.push(empresa);
    console.log(`  ✓ [${c["full-reference"]}] ${c["legal-name"] || c.name}`);
  }

  return empresas;
}

async function crearUsuarios(empresas, hash) {
  const fijos = [
    {
      email: "superadmin@infojass.net",
      name: "Admin Infojass",
      password: hash,
      rol: "SUPERADMIN",
      status: "ACTIVE",
    },
    {
      email: "tecnico@infojass.net",
      name: "Técnico Infojass",
      password: hash,
      rol: "TECNICO",
      status: "ACTIVE",
    },
    {
      email: "particular@infojass.net",
      name: "Cliente Particular",
      password: hash,
      rol: "PARTICULAR",
      status: "ACTIVE",
    },
  ];

  const trabajadores = empresas.map((empresa, i) => ({
    email: `trabajador${i + 1}@infojass.net`,
    name: `Trabajador — ${empresa.nombre}`,
    password: hash,
    rol: "TRABAJADOR",
    status: "ACTIVE",
    id_empresa: empresa._id,
  }));

  const todos = [...fijos, ...trabajadores];
  await User.insertMany(todos);
  return { fijos, trabajadores };
}

// ── Main ─────────────────────────────────────────────────────────────────────

const seedDB = async () => {
  await connectDB();

  try {
    // 1. Eliminar incidencias de prueba en STEL Order
    console.log("\n[ 1/4 ] Eliminando incidencias de STEL Order...");
    await limpiarIncidenciasStel();

    // 2. Limpiar MongoDB
    console.log("\n[ 2/4 ] Limpiando base de datos...");
    await Incident.deleteMany({});
    await User.deleteMany({});
    await Empresa.deleteMany({});
    console.log("  Colecciones vaciadas");

    // 3. Sincronizar empresas desde STEL Order
    console.log("\n[ 3/4 ] Sincronizando empresas desde STEL Order...");
    const empresas = await sincronizarEmpresas();

    // 4. Crear usuarios de prueba
    console.log("\n[ 4/4 ] Creando usuarios de prueba...");
    const hash = await bcrypt.hash(PASSWORD, 10);
    const { fijos, trabajadores } = await crearUsuarios(empresas, hash);

    // ── Resumen ───────────────────────────────────────────────────────────────
    console.log(
      "\n─────────────────────────────────────────────────────────────",
    );
    console.log(`✅ Semilla plantada — contraseña de todos: "${PASSWORD}"`);
    console.log(
      "─────────────────────────────────────────────────────────────",
    );

    console.log("\n  USUARIOS FIJOS:");
    fijos.forEach((u) => console.log(`    ${u.email.padEnd(34)} [${u.rol}]`));

    console.log("\n  TRABAJADORES:");
    trabajadores.forEach((u, i) =>
      console.log(
        `    ${u.email.padEnd(34)} [TRABAJADOR] → ${empresas[i].nombre}`,
      ),
    );

    console.log(`\n  Empresas sincronizadas: ${empresas.length}`);
    console.log(
      "─────────────────────────────────────────────────────────────\n",
    );

    process.exit(0);
  } catch (error) {
    console.error(
      "\n❌ Error en el seed:",
      error?.response?.data || error.message,
    );
    process.exit(1);
  }
};

seedDB();
