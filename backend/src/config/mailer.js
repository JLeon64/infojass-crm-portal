const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Layout compartido
const layout = (body) => `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">

        <!-- Cabecera -->
        <tr>
          <td style="background:#1a365d;padding:28px 40px;">
            <p style="margin:0;font-size:22px;font-weight:bold;color:#ffffff;letter-spacing:1px;">INFOJASS</p>
            <p style="margin:4px 0 0;font-size:13px;color:#90cdf4;letter-spacing:0.5px;">Portal de Soporte Técnico</p>
          </td>
        </tr>

        <!-- Cuerpo -->
        <tr>
          <td style="padding:36px 40px 28px;">
            ${body}
          </td>
        </tr>

        <!-- Pie -->
        <tr>
          <td style="background:#f7fafc;border-top:1px solid #e2e8f0;padding:18px 40px;text-align:center;">
            <p style="margin:0;font-size:11px;color:#a0aec0;line-height:1.6;">
              Este es un mensaje <strong>automático</strong> generado por Infojass.<br>
              Por favor, <strong>no respondas a este correo</strong>.<br>
              Para cualquier consulta, escríbenos a
              <a href="mailto:${process.env.SMTP_USER}" style="color:#3182ce;text-decoration:none;">${process.env.SMTP_USER}</a>
              o llámanos al <strong>954 58 36 13</strong>.
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

// Botón CTA reutilizable
const ctaButton = (href, label) => `
  <table cellpadding="0" cellspacing="0" style="margin:28px auto 0;">
    <tr>
      <td style="background:#2b6cb0;border-radius:7px;">
        <a href="${href}" target="_blank"
           style="display:inline-block;padding:13px 32px;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">
          ${label}
        </a>
      </td>
    </tr>
  </table>`;

// Notificación de aprobación / rechazo
const sendResolutionEmail = async (to, action, name) => {
  const isApproved = action === "APPROVE";
  const portalUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/login`;

  const subject = isApproved
    ? "Tu acceso al Portal de Infojass ha sido activado"
    : "Actualización sobre tu solicitud de acceso a Infojass";

  const body = isApproved
    ? `
      <p style="margin:0 0 8px;font-size:16px;font-weight:bold;color:#1a365d;">Hola, ${name} 👋</p>
      <p style="margin:0 0 20px;font-size:14px;color:#4a5568;line-height:1.7;">
        Tu solicitud de acceso al <strong>Portal de Clientes de Infojass</strong> ha sido
        <strong style="color:#276749;">aprobada</strong>. Ya puedes acceder con el email
        y la contraseña que registraste.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fff4;border-left:4px solid #38a169;border-radius:4px;margin-bottom:24px;">
        <tr><td style="padding:14px 18px;font-size:13px;color:#276749;line-height:1.6;">
          ✅ Acceso activado
        </td></tr>
      </table>
      ${ctaButton(portalUrl, "Acceder al Portal →")}`
    : `
      <p style="margin:0 0 8px;font-size:16px;font-weight:bold;color:#1a365d;">Hola, ${name}</p>
      <p style="margin:0 0 20px;font-size:14px;color:#4a5568;line-height:1.7;">
        Hemos revisado tu solicitud de acceso al <strong>Portal de Clientes de Infojass</strong>
        y en este momento ha sido rechazada.
      </p>
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#fff5f5;border-left:4px solid #e53e3e;border-radius:4px;margin-bottom:24px;">
        <tr><td style="padding:14px 18px;font-size:13px;color:#c53030;line-height:1.6;">
          Si crees que se trata de un error, contáctanos directamente por teléfono o email
          y revisaremos tu caso lo antes posible.
        </td></tr>
      </table>`;

  await transporter.sendMail({
    from: `"Infojass Portal" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html: layout(body),
  });
};

// Formulario de contacto de la landing
const sendContactEmail = async ({
  nombre,
  empresa,
  email,
  telefono,
  servicio,
  mensaje,
}) => {
  const filas = [
    ["Nombre", nombre],
    empresa ? ["Empresa", empresa] : null,
    ["Email", `<a href="mailto:${email}" style="color:#3182ce;">${email}</a>`],
    telefono
      ? [
          "Teléfono",
          `<a href="tel:${telefono}" style="color:#3182ce;">${telefono}</a>`,
        ]
      : null,
    ["Servicio", servicio || "No especificado"],
  ]
    .filter(Boolean)
    .map(
      ([label, valor]) => `
      <tr>
        <td style="padding:9px 12px;font-weight:bold;color:#4a5568;font-size:13px;white-space:nowrap;vertical-align:top;width:130px;">${label}</td>
        <td style="padding:9px 12px;color:#1a202c;font-size:13px;">${valor}</td>
      </tr>`,
    )
    .join("");

  const body = `
    <p style="margin:0 0 4px;font-size:16px;font-weight:bold;color:#1a365d;">📬 Nueva consulta desde la web</p>
    <p style="margin:0 0 20px;font-size:13px;color:#718096;">Recibida a través del formulario de contacto de infojass.com</p>

    <table width="100%" cellpadding="0" cellspacing="0"
           style="border:1px solid #e2e8f0;border-radius:6px;border-collapse:collapse;margin-bottom:20px;">
      ${filas}
    </table>

    <p style="margin:0 0 8px;font-size:13px;font-weight:bold;color:#4a5568;">Mensaje</p>
    <div style="background:#f7fafc;border-left:4px solid #3182ce;border-radius:4px;
                padding:16px 18px;font-size:13px;color:#2d3748;line-height:1.7;white-space:pre-wrap;">${mensaje}</div>`;

  const contactTo = process.env.SMTP_CONTACT_TO || process.env.SMTP_USER;
  return transporter.sendMail({
    from: `"Formulario Web Infojass" <${process.env.SMTP_USER}>`,
    to: contactTo,
    replyTo: email,
    subject: `📬 Consulta web: ${nombre}${empresa ? ` — ${empresa}` : ""}`,
    html: layout(body),
  });
};

module.exports = { transporter, sendResolutionEmail, sendContactEmail };
