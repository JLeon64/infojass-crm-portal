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

    // Búsqueda en Mongoose
    const usuario = await User.findOne({ email });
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
      },
    });
  } catch (error) {
    console.error("Error en al iniciar sesión:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = { login };
