const Incident = require("../models/incident.model");
const User = require("../models/user.model");
const axios = require("axios");

const newIncident = async (req, res) => {
  try {
    let { description } = req.body;
    const userId = req.user.id;

    if (!description) {
      return res.status(400).json({ error: "La descripción es obligatoria" });
    }

    let attachmentUrl = "";
    if (req.file) {
      // Configuracion para que apunte al puerto del host. Para prod, se debe usar una URL publica.
      const baseUrl = req.protocol + "://" + req.get("host");
      attachmentUrl = `${baseUrl}/uploads/incidents/${req.file.filename}`;
      description += `\n\n🔗 Imagen Adjunta: ${attachmentUrl}`;
    }

    // Comprobacion del ID de cliente de Stel Order
    const mongoUser = await User.findById(userId);
    if (!mongoUser.id_stelorder) {
      return res
        .status(403)
        .json({ error: "Tu cuenta no está vinculadad a ningún cliente." });
    }

    // Preparacion de paquete JSON como se indica en la documentacion
    const stelPacket = {
      "account-id": mongoUser.id_stelorder,
      description: description,
      priority: "NORMAL",
    };
    // Convertimos manualmente el payload para codificar acentos como unicode points para evitar el bug de STEL Order
    let stelPacketRawBody = JSON.stringify(stelPacket).replace(
      /[\u007F-\uFFFF]/g,
      function (chr) {
        return "\\u" + ("0000" + chr.charCodeAt(0).toString(16)).slice(-4);
      },
    );

    // Envio de la peticion POST
    const stelResponse = await axios.post(
      "https://app.stelorder.com/app/incidents",
      stelPacketRawBody,
      {
        headers: {
          APIKEY: process.env.STEL_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );

    // Respuesta completa de Stel Order
    const stelIncident = stelResponse.data;
    // Guardamos en Mongo
    const newMongoIncident = new Incident({
      id_stelorder: stelIncident.id,
      reference: stelIncident["full-reference"],
      customer_id: mongoUser._id,
      description: stelIncident.description,
      priority: stelIncident.priority,
      state_id: stelIncident["incident-state-id"],
    });

    await newMongoIncident.save();

    return res.status(201).json({
      message: "Incidencia creada correctamente",
      Incident: newMongoIncident,
    });
  } catch (error) {
    const statusC = error?.response?.status;
    let fallbackMsg = "Error del servidor al crear la incidencia.";
    if (statusC === 401 || statusC === 403) {
      fallbackMsg =
        "La cuenta STEL Order tiene credenciales inválidas para crear incidencias.";
    }

    return res
      .status(statusC || 500)
      .json({
        error: fallbackMsg,
        details: error?.response?.data || error.message,
      });
  }
};

const getIncidents = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.rol;

    // Populating id_empresa para obtener su id_stelorder si procede
    const mongoUser = await User.findById(userId).populate("id_empresa");

    // Recogemos todas las incidencias de la API de STEL
    const stelResponse = await axios.get(
      "https://app.stelorder.com/app/incidents",
      {
        headers: {
          APIKEY: process.env.STEL_API_KEY,
          "Content-Type": "application/json; charset=utf-8",
        },
      },
    );

    let stelIncidents = stelResponse.data;

    // LÓGICA DE FILTRADO POR ROLES:
    if (userRole === "PARTICULAR") {
      if (!mongoUser.id_stelorder) {
        return res
          .status(403)
          .json({ error: "Cuenta PARTICULAR sin vincular a Cliente STEL." });
      }
      // Solo ve lo suyo
      stelIncidents = stelIncidents.filter(
        (inc) => inc["account-id"] === mongoUser.id_stelorder,
      );
    } else if (userRole === "TRABAJADOR") {
      if (!mongoUser.id_empresa || !mongoUser.id_empresa.id_stelorder) {
        return res
          .status(403)
          .json({
            error:
              "Este trabajador no tiene una Empresa asignada con Cliente STEL válido.",
          });
      }
      // Ve todas las de la empresa a la que pertenece
      const empresaStelId = mongoUser.id_empresa.id_stelorder;
      stelIncidents = stelIncidents.filter(
        (inc) => inc["account-id"] === empresaStelId,
      );
    }
    // Si es TECNICO o SUPERADMIN no filtramos el array principal, ven todas (o el frontend las filtra / busca luego).

    // Buscar en Mongo los dueños de estas incidencias optimizado mediante un IN
    const stelIds = stelIncidents.map((i) => i.id);
    const localIncidents = await Incident.find({
      id_stelorder: { $in: stelIds },
    }).populate({
      path: "customer_id",
      populate: { path: "id_empresa" },
    });

    const localIncidentMap = new Map();
    localIncidents.forEach((inc) => {
      if (inc.customer_id) {
        let creatorString = inc.customer_id.name;
        if (inc.customer_id.id_empresa && inc.customer_id.id_empresa.nombre) {
          creatorString += ` - ${inc.customer_id.id_empresa.nombre}`;
        }
        localIncidentMap.set(inc.id_stelorder, creatorString);
      }
    });

    // Mapeamos el JSON de STEL a formato adecuado para React
    const cleanIncidents = stelIncidents.map((inc) => ({
      _id: inc.id,
      accountId: inc["account-id"],
      reference: inc["full-reference"],
      description: inc.description || "Sin descripción",
      priority: inc.priority || "NORMAL",
      stateId: inc["incident-state-id"],
      createdAt: inc["creation-date"] || new Date(),
      closedAt: inc["closing-date"] || null,
      creatorString: localIncidentMap.get(inc.id) || "STEL Origin",
    }));

    // Ordenamos de más reciente a más antigua
    cleanIncidents.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );

    return res.status(200).json({ data: cleanIncidents });
  } catch (error) {
    const statusC = error?.response?.status;
    let fallbackMsg = "Error obteniendo incidencias de STEL Order";
    if (statusC === 401 || statusC === 403) {
      fallbackMsg = "La APIKEY de STEL Order parece inválida o revocada.";
    } else if (statusC >= 500) {
      fallbackMsg = "STEL Order no está disponible temporalmente.";
    }

    return res
      .status(statusC || 500)
      .json({
        error: fallbackMsg,
        details: error?.response?.data || error.message,
      });
  }
};

const updateIncident = async (req, res) => {
  try {
    const { id } = req.params;
    const { description, priority, stateId } = req.body;

    const stelPacket = {};
    if (description) stelPacket.description = description;
    if (priority) stelPacket.priority = priority;
    if (stateId) stelPacket["incident-state-id"] = stateId;

    if (Object.keys(stelPacket).length === 0) {
      return res.status(400).json({ error: "No hay datos para actualizar" });
    }

    let stelPacketRawBody = JSON.stringify(stelPacket).replace(
      /[\u007F-\uFFFF]/g,
      function (chr) {
        return "\\u" + ("0000" + chr.charCodeAt(0).toString(16)).slice(-4);
      },
    );

    const stelResponse = await axios.put(
      `https://app.stelorder.com/app/incidents/${id}`,
      stelPacketRawBody,
      {
        headers: {
          APIKEY: process.env.STEL_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );

    // Actualizamos localmente
    const updatedMongo = await Incident.findOneAndUpdate(
      { id_stelorder: id },
      {
        description: stelResponse.data.description,
        priority: stelResponse.data.priority,
        state_id: stelResponse.data["incident-state-id"],
      },
      { new: true },
    );

    return res.status(200).json({
      message: "Incidencia actualizada con éxito",
      data: updatedMongo,
    });
  } catch (error) {
    const statusC = error?.response?.status;
    let fallbackMsg = "Error al actualizar la incidencia en STEL Order.";
    if (error?.response?.data) {
      const respErr = error.response.data;
      if (Array.isArray(respErr) && respErr[0]?.["error-code"] === "E000116") {
        fallbackMsg =
          "Múltiples documentos vinculados: No se puede editar un ticket facturado u operado profundamente en STEL.";
        return res.status(403).json({ error: fallbackMsg });
      }
    }
    return res
      .status(statusC || 500)
      .json({
        error: fallbackMsg,
        details: error?.response?.data || error.message,
      });
  }
};

module.exports = { newIncident, getIncidents, updateIncident };
