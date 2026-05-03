const Incident = require("../models/incident.model");
const User = require("../models/user.model");
const axios = require("axios");

const newIncident = async (req, res) => {
  try {
    // Con multer, req.body ya contiene los campos de texto del multipart/form-data
    const description = req.body?.description;
    const userId = req.user.id;

    if (!description || !description.trim()) {
      return res.status(400).json({ error: "La descripción es obligatoria" });
    }

    const userRole = req.user.rol;
    const selectedUserId = req.body?.selected_user_id;

    const mongoUser = await User.findById(userId).populate("id_empresa");
    let accountId = null;
    let incidentCustomerId = mongoUser._id;

    if (userRole === "SUPERADMIN" || userRole === "TECNICO") {
      if (selectedUserId && selectedUserId !== "unassigned") {
        const selectedClient =
          await User.findById(selectedUserId).populate("id_empresa");
        if (selectedClient) {
          accountId =
            selectedClient.id_stelorder ||
            selectedClient.id_empresa?.id_stelorder ||
            null;
          incidentCustomerId = selectedClient._id;
        }
      }
      // Si no hay cliente seleccionado, la incidencia queda sin account-id (STEL lo permite)
    } else {
      // Para PARTICULAR o TRABAJADOR, el account-id se deriva de su propio perfil
      accountId = mongoUser?.id_stelorder;
      if (!accountId && mongoUser?.id_empresa?.id_stelorder) {
        accountId = mongoUser.id_empresa.id_stelorder;
      }

      if (!accountId) {
        return res.status(403).json({
          error: "Tu cuenta no está vinculada a ningún cliente o empresa.",
        });
      }
    }

    // Crear la incidencia en STEL Order con JSON puro
    const stelPacket = {
      "account-id": accountId,
      description: description.trim(),
      priority: "NORMAL",
    };

    // Codificamos acentos como unicode escape para evitar el bug de STEL Order con UTF-8
    const stelPacketRawBody = JSON.stringify(stelPacket).replace(
      /[\u007F-\uFFFF]/g,
      (chr) => "\\u" + ("0000" + chr.charCodeAt(0).toString(16)).slice(-4),
    );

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

    const stelIncident = stelResponse.data;

    // Si hay imagen, adjuntarla via entityAttachments
    // STEL Order descarga la imagen desde una URL pública; no acepta archivos directos.
    if (req.file) {
      try {
        // El servidor ya expone /uploads como estático. En producción esta URL debe ser pública.
        const baseUrl =
          process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get("host")}`;
        const fileUrl = `${baseUrl}/uploads/incidents/${req.file.filename}`;

        await axios.post(
          "https://app.stelorder.com/app/entityAttachments",
          {
            "file-url": fileUrl,
            "entity-id": stelIncident.id,
            "entity-type": "INCIDENT",
          },
          {
            headers: {
              APIKEY: process.env.STEL_API_KEY,
              "Content-Type": "application/json",
            },
          },
        );
      } catch (attachErr) {
        // El adjunto no es crítico; logueamos el error pero no cancelamos la incidencia
        console.error(
          "Aviso: la incidencia se creó pero no se pudo adjuntar la imagen:",
          attachErr?.response?.data || attachErr.message,
        );
      }
    }

    // Guardamos en Mongo
    const newMongoIncident = new Incident({
      id_stelorder: stelIncident.id,
      reference: stelIncident["full-reference"],
      customer_id: incidentCustomerId,
      description: stelIncident.description,
      priority: stelIncident.priority,
      state_id: stelIncident["incident-state-id"],
      imagePath: req.file?.filename || null,
    });

    await newMongoIncident.save();

    return res.status(201).json({
      message: "Incidencia creada correctamente",
      Incident: newMongoIncident,
    });
  } catch (error) {
    console.error(
      "STEL Order Incident Creation Error:",
      error?.response?.data || error.message,
    );
    const statusCode = error?.response?.status;
    let fallbackMsg = "Error del servidor al crear la incidencia.";
    if (statusCode === 401 || statusCode === 403) {
      fallbackMsg =
        "La cuenta STEL Order tiene credenciales inválidas para crear incidencias.";
    }

    return res.status(statusCode || 500).json({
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
      // Solo ve lo suyo (comparación tipada para evitar null === null)
      const ownId = Number(mongoUser.id_stelorder);
      stelIncidents = stelIncidents.filter(
        (inc) =>
          inc["account-id"] != null && Number(inc["account-id"]) === ownId,
      );
    } else if (userRole === "TRABAJADOR") {
      if (!mongoUser.id_empresa || !mongoUser.id_empresa.id_stelorder) {
        return res.status(403).json({
          error:
            "Este trabajador no tiene una Empresa asignada con Cliente STEL válido.",
        });
      }
      // Ve todas las de la empresa a la que pertenece
      const empresaStelId = Number(mongoUser.id_empresa.id_stelorder);
      stelIncidents = stelIncidents.filter(
        (inc) =>
          inc["account-id"] != null &&
          Number(inc["account-id"]) === empresaStelId,
      );
    }
    // Si es TECNICO o SUPERADMIN no filtramos el array principal, ven todas.

    // Normalizar IDs a Number para evitar mismatch String/Number en el Map
    const stelIds = stelIncidents.map((i) => Number(i.id));
    const localIncidents = await Incident.find({
      id_stelorder: { $in: stelIds },
    }).populate({
      path: "customer_id",
      populate: { path: "id_empresa" },
    });

    const buildCreatorString = (inc) => {
      if (!inc.customer_id) return null;
      let s = inc.customer_id.name;
      if (inc.customer_id.id_empresa?.nombre)
        s += ` - ${inc.customer_id.id_empresa.nombre}`;
      return s;
    };

    const localIncidentMap = new Map();
    localIncidents.forEach((inc) => {
      localIncidentMap.set(Number(inc.id_stelorder), {
        creatorString: buildCreatorString(inc),
        imagePath: inc.imagePath || null,
        createdAt: inc.createdAt || null, // UTC real de MongoDB (no el de STEL, que está mal etiquetado)
      });
    });

    // Mapeamos el JSON de STEL a formato adecuado para React
    const cleanIncidents = stelIncidents.map((inc) => {
      const local = localIncidentMap.get(Number(inc.id)) || {};
      return {
        _id: inc.id,
        accountId: inc["account-id"],
        reference: inc["full-reference"],
        description: inc.description || "Sin descripción",
        priority: inc.priority || "NORMAL",
        stateId: inc["incident-state-id"],
        createdAt: local.createdAt || inc["creation-date"] || new Date(),
        closedAt: inc["closing-date"] || null,
        creatorString: local.creatorString || "STEL Origin",
        imagePath: local.imagePath || null,
      };
    });

    // Para TECNICO/SUPERADMIN: añadir incidencias del portal que STEL no devolvió
    // (puede ocurrir si STEL pagina resultados o filtra por algún criterio interno)
    if (userRole === "SUPERADMIN" || userRole === "TECNICO") {
      const missingLocal = await Incident.find({
        id_stelorder: { $nin: stelIds },
      }).populate({
        path: "customer_id",
        populate: { path: "id_empresa" },
      });

      for (const inc of missingLocal) {
        cleanIncidents.push({
          _id: inc.id_stelorder,
          accountId: null,
          reference: inc.reference,
          description: inc.description,
          priority: inc.priority || "NORMAL",
          stateId: inc.state_id,
          createdAt: inc.createdAt,
          closedAt: inc.close_date || null,
          creatorString: buildCreatorString(inc) || "STEL Origin",
          imagePath: inc.imagePath || null,
        });
      }
    }

    // Ordenamos de más reciente a más antigua
    cleanIncidents.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );

    return res.status(200).json({ data: cleanIncidents });
  } catch (error) {
    const statusCode = error?.response?.status;
    let fallbackMsg = "Error obteniendo incidencias de STEL Order";
    if (statusCode === 401 || statusCode === 403) {
      fallbackMsg = "La APIKEY de STEL Order parece inválida o revocada.";
    } else if (statusCode >= 500) {
      fallbackMsg = "STEL Order no está disponible temporalmente.";
    }

    return res.status(statusCode || 500).json({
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

    // Encuentra caracteres entre \u007F(127) y \uFFFF(6535) = todo lo que no es ASCII básico.(á, ñ, €...)
    // Obtiene codigo numerico > Convierte a HEX > Agrega "0000" > Conserva los ultimos 4 chars > Agrega prefijo \u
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
    const statusCode = error?.response?.status;
    let fallbackMsg = "Error al actualizar la incidencia en STEL Order.";
    if (error?.response?.data) {
      const respErr = error.response.data;
      if (Array.isArray(respErr) && respErr[0]?.["error-code"] === "E000116") {
        fallbackMsg =
          "Múltiples documentos vinculados: No se puede editar un ticket facturado u operado profundamente en STEL.";
        return res.status(403).json({ error: fallbackMsg });
      }
    }
    return res.status(statusCode || 500).json({
      error: fallbackMsg,
      details: error?.response?.data || error.message,
    });
  }
};

module.exports = { newIncident, getIncidents, updateIncident };
