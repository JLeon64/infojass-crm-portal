const { V3 } = require("paseto");
const { createSecretKey } = require("crypto");
const PASETO_KEY = createSecretKey(Buffer.from(process.env.PASETO_KEY));

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ error: "Acceso denegado. Token inválido o no proporcionado." });
    }

    const token = authHeader.split(" ")[1];

    const payload = await V3.decrypt(token, PASETO_KEY);
    req.user = payload;
    next();
  } catch (error) {
    console.error("Error de validación: ", error.message);
    return res.status(401).json({ error: "Token inválido o expirado." });
  }
};

module.exports = { verifyToken };
