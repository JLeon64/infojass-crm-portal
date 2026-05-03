const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const { V3 } = require("paseto");
const { createSecretKey } = require("crypto");
const PASETO_KEY = createSecretKey(Buffer.from(process.env.PASETO_KEY));

const login = async (req, res) => {
  try {
    let { email, password } = req.body;
    if (!email || !password || email.trim() === "" || password.trim() === "") {
      return res
        .status(400)
        .json({ error: "Email y contraseña son obligatorios y no pueden estar vacíos." });
    }

    email = email.trim();
    password = password.trim();

    // Búsqueda en Mongoose con empresa poblada
    const usuario = await User.findOne({ email }).populate("id_empresa");
    if (!usuario) {
      return res
        .status(401)
        .json({ error: "Usuario o contraseña incorrectos." });
    }

    // Verificación con Bcrypt
    const passwordCorrecta = await bcrypt.compare(password, usuario.password);
    if (!passwordCorrecta) {
      return res
        .status(401)
        .json({ error: "Usuario o contraseña incorrectos." });
    }

    // Bloquear acceso si la cuenta no está activa
    if (usuario.status !== "ACTIVE") {
      const msg =
        usuario.status === "PENDING"
          ? "Tu solicitud de acceso está pendiente de aprobación por el administrador."
          : "Tu solicitud de acceso fue rechazada. Contacta con el administrador para más información.";
      return res.status(403).json({ error: msg });
    }

    // El Ticket de PASETO
    const payload = {
      id: usuario._id,
      rol: usuario.rol,
      id_stelorder: usuario.id_stelorder,
    };

    // Token encriptado
    const token = await V3.encrypt(payload, PASETO_KEY, {
      expiresIn: "8h",
    });

    // Acceso concedido
    return res.status(200).json({
      mensaje: "Sesión iniciada correctamente.",
      token: token,
      usuario: {
        email: usuario.email,
        rol: usuario.rol,
        name: usuario.name,
        empresa: usuario.id_empresa
          ? { nombre: usuario.id_empresa.nombre, referencia: usuario.id_empresa.referencia }
          : null,
      },
    });
  } catch (error) {
    console.error("Error en al iniciar sesión:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

const register = async (req, res) => {
  try {
    let { email, password, name, tipo_solicitado } = req.body;

    // Validaciones básicas
    if (!email || !password || !name || !tipo_solicitado) {
      return res.status(400).json({
        error: "Email, contraseña, nombre y tipo de cuenta son obligatorios.",
      });
    }

    email = email.trim().toLowerCase();
    name = name.trim();

    if (!["EMPRESA", "PARTICULAR"].includes(tipo_solicitado)) {
      return res.status(400).json({
        error: "El tipo de cuenta debe ser 'EMPRESA' o 'PARTICULAR'.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: "La contraseña debe tener al menos 8 caracteres.",
      });
    }

    // Comprobar si el email ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (existingUser.status === "REJECTED") {
        // Cuenta rechazada: resetear y volver a poner en PENDING
        existingUser.password = await bcrypt.hash(password, 10);
        existingUser.name = name;
        existingUser.tipo_solicitado = tipo_solicitado;
        existingUser.status = "PENDING";
        existingUser.rol = null;
        await existingUser.save();
        return res.status(201).json({
          message: "Solicitud enviada correctamente. Recibirás un email cuando el administrador revise tu solicitud.",
        });
      }
      if (existingUser.status === "PENDING") {
        return res.status(409).json({
          error: "Ya tienes una solicitud pendiente de aprobación con este email.",
        });
      }
      return res.status(409).json({
        error: "Ya existe una cuenta activa con ese email.",
      });
    }

    const encryptedPass = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      password: encryptedPass,
      name,
      rol: null,
      status: "PENDING",
      tipo_solicitado,
    });

    await newUser.save();

    return res.status(201).json({
      message:
        "Solicitud enviada correctamente. Recibirás un email cuando el administrador revise tu solicitud.",
    });
  } catch (error) {
    console.error("Error en registro:", error);
    return res.status(500).json({ error: "Error interno del servidor." });
  }
};

module.exports = { login, register };
