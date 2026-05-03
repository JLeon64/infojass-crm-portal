const Empresa = require("../models/empresa.model");
const axios = require("axios");

// Lista las empresas registradas en MongoDB
const getEmpresas = async (req, res) => {
  try {
    const empresas = await Empresa.find({}).sort({ referencia: 1 });
    return res.status(200).json({ data: empresas });
  } catch (error) {
    return res.status(500).json({ error: "Error al obtener las empresas." });
  }
};

// Sincroniza todos los clientes activos de STEL Order con MongoDB.
// Crea los que no existen y actualiza nombre/referencia de los que ya están.
const syncEmpresas = async (req, res) => {
  try {
    const response = await axios.get("https://app.stelorder.com/app/clients", {
      headers: { APIKEY: process.env.STEL_API_KEY },
    });

    const stelClients = response.data.filter((c) => !c.deleted);

    let creados = 0;
    let actualizados = 0;

    for (const c of stelClients) {
      const nombre = c["legal-name"] || c.name;
      const referencia = c["full-reference"];

      const resultado = await Empresa.findOneAndUpdate(
        { id_stelorder: c.id },
        { nombre, referencia },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      );

      // Si createdAt y updatedAt son iguales, es nuevo
      const esNuevo =
        resultado.createdAt.getTime() === resultado.updatedAt.getTime();
      esNuevo ? creados++ : actualizados++;
    }

    return res.status(200).json({
      message: "Sincronización completada.",
      creados,
      actualizados,
      total: stelClients.length,
    });
  } catch (error) {
    console.error(
      "Error sincronizando empresas:",
      error?.response?.data || error.message,
    );
    return res
      .status(500)
      .json({ error: "No se pudo sincronizar con STEL Order." });
  }
};

// Elimina una empresa de MongoDB (no la borra de STEL Order)
const deleteEmpresa = async (req, res) => {
  try {
    const { id } = req.params;
    await Empresa.findByIdAndDelete(id);
    return res
      .status(200)
      .json({ message: "Empresa eliminada de la plataforma." });
  } catch (error) {
    return res.status(500).json({ error: "Error al eliminar la empresa." });
  }
};

module.exports = { getEmpresas, syncEmpresas, deleteEmpresa };
