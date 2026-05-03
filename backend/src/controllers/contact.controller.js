const { sendContactEmail } = require("../config/mailer");

const sendContactForm = async (req, res) => {
  try {
    const { nombre, empresa, email, telefono, servicio, mensaje } = req.body;

    if (!nombre || !email || !mensaje) {
      return res.status(400).json({
        error: "Los campos nombre, email y mensaje son obligatorios.",
      });
    }

    await sendContactEmail({
      nombre,
      empresa,
      email,
      telefono,
      servicio,
      mensaje,
    });

    return res.status(200).json({ message: "Mensaje enviado correctamente." });
  } catch (error) {
    console.error("Error enviando email de contacto:", error.message);
    return res.status(500).json({
      error:
        "No se pudo enviar el mensaje. Por favor, inténtalo de nuevo o contacta directamente por teléfono.",
    });
  }
};

module.exports = { sendContactEmail: sendContactForm };
