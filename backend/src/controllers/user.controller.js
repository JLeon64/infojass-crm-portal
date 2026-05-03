const User = require("../models/user.model");
const Empresa = require("../models/empresa.model");
const bcrypt = require("bcrypt");
const { sendResolutionEmail } = require("../config/mailer");

const getUsers = async (req, res) => {
  try {
    const users = await User.find({ status: "ACTIVE" })
      .populate("id_empresa")
      .select("-password");
    return res.status(200).json({ data: users });
  } catch (error) {
    return res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

const getEmpresas = async (req, res) => {
  try {
    const empresas = await Empresa.find({});
    return res.status(200).json({ data: empresas });
  } catch (error) {
    return res.status(500).json({ error: "Error al obtener empresas" });
  }
};

const getPendingUsers = async (req, res) => {
  try {
    const pending = await User.find({ status: "PENDING" }).select("-password");
    return res.status(200).json({ data: pending });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Error al obtener solicitudes pendientes" });
  }
};

//
// Resuelve una solicitud de cuenta pendiente.
// Body: { action: "APPROVE" | "REJECT", rol?: string, id_empresa?: string }
// Si action === "APPROVE", se requiere `rol`
// `id_empresa` es opcional (solo para TRABAJADOR).
//
const resolveUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, rol, id_empresa } = req.body;

    if (!["APPROVE", "REJECT"].includes(action)) {
      return res
        .status(400)
        .json({ error: "La acción debe ser APPROVE o REJECT." });
    }

    const usuario = await User.findById(id);
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado." });
    }

    if (usuario.status !== "PENDING") {
      return res.status(400).json({ error: "Este usuario ya fue procesado." });
    }

    if (action === "APPROVE") {
      if (
        !rol ||
        !["SUPERADMIN", "TECNICO", "TRABAJADOR", "PARTICULAR"].includes(rol)
      ) {
        return res
          .status(400)
          .json({ error: "Se debe especificar un rol válido para aprobar." });
      }
      usuario.rol = rol;
      usuario.status = "ACTIVE";
      if (id_empresa) {
        usuario.id_empresa = id_empresa;
      }
    } else {
      usuario.status = "REJECTED";
    }

    await usuario.save();

    // Enviar email de resolución (no bloqueante — si falla el email, la resolución ya se guardó)
    try {
      await sendResolutionEmail(usuario.email, action, usuario.name);
    } catch (emailError) {
      console.error(
        "Aviso: no se pudo enviar el email de resolución:",
        emailError.message,
      );
    }

    return res.status(200).json({
      message:
        action === "APPROVE"
          ? "Usuario aprobado correctamente."
          : "Usuario rechazado.",
    });
  } catch (error) {
    console.error("Error en resolveUser:", error);
    return res
      .status(500)
      .json({ error: "Error interno al procesar la solicitud." });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (id === req.user.id) {
      return res.status(400).json({ error: "No puedes eliminarte a ti mismo" });
    }
    await User.findByIdAndDelete(id);
    return res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    return res.status(500).json({ error: "Error eliminando usuario" });
  }
};

const createUser = async (req, res) => {
  try {
    const { email, password, name, rol, id_empresa, id_stelorder } = req.body;

    if (!email || !password || !name || !rol) {
      return res
        .status(400)
        .json({ error: "Email, contraseña, nombre y rol son obligatorios." });
    }

    const encryptedPass = await bcrypt.hash(password, 10);
    const newUser = new User({
      email: email.trim().toLowerCase(),
      password: encryptedPass,
      name: name.trim(),
      rol,
      status: "ACTIVE",
      id_empresa: id_empresa || null,
      id_stelorder: id_stelorder || null,
    });
    await newUser.save();
    return res.status(201).json({ message: "Usuario creado", data: newUser });
  } catch (error) {
    console.error("Error en createUser:", error.message);
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "Ya existe un usuario registrado con ese email." });
    }
    return res
      .status(500)
      .json({ error: "Error creando usuario.", detail: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, password, name, rol, id_empresa, id_stelorder } = req.body;
    const updateData = { name, rol };
    if (email) updateData.email = email.trim().toLowerCase();
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }
    if (id_empresa !== undefined) updateData.id_empresa = id_empresa || null;
    if (id_stelorder !== undefined)
      updateData.id_stelorder = id_stelorder || null;

    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    return res
      .status(200)
      .json({ message: "Usuario modificado", data: updatedUser });
  } catch (error) {
    console.error("Error en updateUser:", error.message);
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "Ya existe un usuario registrado con ese email." });
    }
    return res
      .status(500)
      .json({ error: "Error modificando usuario.", detail: error.message });
  }
};

const getAssignableClients = async (req, res) => {
  try {
    const users = await User.find({
      status: "ACTIVE",
      rol: { $in: ["PARTICULAR", "TRABAJADOR"] },
    })
      .populate("id_empresa")
      .select("-password");

    const clients = users.map((u) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      rol: u.rol,
      empresa: u.id_empresa?.nombre || null,
      id_stelorder: u.id_stelorder || u.id_empresa?.id_stelorder || null,
    }));

    return res.status(200).json({ data: clients });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Error al obtener clientes asignables" });
  }
};

module.exports = {
  getUsers,
  getEmpresas,
  getPendingUsers,
  resolveUser,
  deleteUser,
  createUser,
  updateUser,
  getAssignableClients,
};
