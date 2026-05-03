import { Box, Container, Heading, Text, Flex, Icon } from "@chakra-ui/react";
import { useLandingColors } from "../hooks/useLandingColors";
import { Link as RouterLink } from "react-router-dom";
import { FiArrowLeft, FiShield, FiFileText, FiInfo } from "react-icons/fi";

const contentMap = {
  "aviso-legal": {
    title: "Aviso Legal",
    icon: FiInfo,
    content: (
      <>
        <Text mb={4}>
          En cumplimiento con el deber de información recogido en artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico, a continuación se reflejan los siguientes datos: la empresa titular de dominio web es Infojass Informática S.L. con domicilio a estos efectos en Sevilla.
        </Text>
        <Heading as="h3" size="md" mb={2} mt={6} color="blue.800">Usuarios</Heading>
        <Text mb={4}>
          El acceso y/o uso de este portal de Infojass atribuye la condición de USUARIO, que acepta, desde dicho acceso y/o uso, las Condiciones Generales de Uso aquí reflejadas. Las citadas Condiciones serán de aplicación independientemente de las Condiciones Generales de Contratación que en su caso resulten de obligado cumplimiento.
        </Text>
        <Heading as="h3" size="md" mb={2} mt={6} color="blue.800">Uso del Portal</Heading>
        <Text mb={4}>
          Infojass proporciona el acceso a multitud de informaciones, servicios, programas o datos en Internet pertenecientes a Infojass o a sus licenciantes a los que el USUARIO pueda tener acceso. El USUARIO asume la responsabilidad del uso del portal.
        </Text>
      </>
    )
  },
  "privacidad": {
    title: "Política de Privacidad",
    icon: FiShield,
    content: (
      <>
        <Text mb={4}>
          Infojass Informática S.L. cumple con las directrices del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales y a la libre circulación de estos datos (RGPD), así como con la Ley Orgánica 3/2018.
        </Text>
        <Heading as="h3" size="md" mb={2} mt={6} color="blue.800">Recogida y Tratamiento de Datos</Heading>
        <Text mb={4}>
          Los datos personales recogidos a través del sitio web serán tratados de forma confidencial y quedarán incorporados a la correspondiente actividad de tratamiento titularidad de Infojass Informática S.L. La finalidad de la recogida es la gestión de las incidencias, prestación de servicios informáticos y respuesta a consultas de contacto.
        </Text>
        <Heading as="h3" size="md" mb={2} mt={6} color="blue.800">Derechos de los Usuarios</Heading>
        <Text mb={4}>
          Puede ejercer en todo momento sus derechos de acceso, rectificación, cancelación y oposición, así como los de limitación del tratamiento y portabilidad, dirigiéndose a nosotros a través de nuestro correo electrónico proporcionado en la sección de contacto (info@infojass.com), adjuntando copia de su DNI u otro documento de identidad equivalente.
        </Text>
      </>
    )
  },
  "cookies": {
    title: "Política de Cookies",
    icon: FiFileText,
    content: (
      <>
        <Text mb={4}>
          Una cookie es un fichero que se descarga en su ordenador al acceder a determinadas páginas web. Las cookies permiten a una página web, entre otras cosas, almacenar y recuperar información sobre los hábitos de navegación de un usuario o de su equipo y, dependiendo de la información que contengan, pueden utilizarse para reconocer al usuario.
        </Text>
        <Heading as="h3" size="md" mb={2} mt={6} color="blue.800">¿Qué tipos de cookies utilizamos?</Heading>
        <Text mb={4}>
          - <b>Cookies técnicas:</b> Son aquéllas estrictamente necesarias que permiten al usuario la navegación a través de la página web y la utilización de las diferentes opciones (por ejemplo, el mantenimiento de la sesión en el portal de clientes).<br/><br/>
          - <b>Cookies de personalización:</b> Permiten recordar información para que el usuario acceda al servicio con determinadas características que pueden diferenciar su experiencia de la de otros usuarios (por ejemplo, el idioma o aspecto visual).
        </Text>
        <Heading as="h3" size="md" mb={2} mt={6} color="blue.800">Revocación y eliminación de cookies</Heading>
        <Text mb={4}>
          Puedes permitir, bloquear o eliminar las cookies instaladas en tu equipo mediante la configuración de las opciones del navegador instalado en tu ordenador. Ten en cuenta que si bloqueas el uso de cookies en tu navegador es posible que algunos servicios o funcionalidades (como el inicio de sesión) no estén disponibles.
        </Text>
      </>
    )
  }
};

export default function Legal({ pageType }) {
  const data = contentMap[pageType];
  const { pageBackground: bg, cardBgElevated: cardBg } = useLandingColors();

  if (!data) return null;

  return (
    <Box minH="100vh" bg={bg} py={12}>
      <Container maxW="4xl">
        <Flex mb={8} align="center">
          <RouterLink to="/" style={{ display: "flex", alignItems: "center", color: "#3182ce", fontWeight: "600" }}>
            <Icon as={FiArrowLeft} mr={2} /> Volver a Infojass
          </RouterLink>
        </Flex>
        
        <Box bg={cardBg} p={{ base: 6, md: 12 }} borderRadius="2xl" boxShadow="sm" border="1px solid" borderColor="gray.100">
          <Flex align="center" mb={8} borderBottom="1px solid" borderColor="gray.100" pb={6}>
            <Icon as={data.icon} boxSize={8} color="blue.500" mr={4} />
            <Heading as="h1" size="xl" color="blue.900">{data.title}</Heading>
          </Flex>
          <Box color="gray.600" lineHeight="1.8" fontSize="md">
            {data.content}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
