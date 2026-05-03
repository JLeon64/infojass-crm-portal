import { Box, Container, Heading, Text, Grid } from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";

const SectorCard = ({ icon, title, desc }) => {
  const { cardBg, borderDefault, headingColor, bodyColor } = useLandingColors();
  return (
    <Box
      p={8}
      bg={cardBg}
      border="1px"
      borderColor={borderDefault}
      rounded="2xl"
      transition="all 0.3s"
      _hover={{
        borderColor: "blue.500",
        transform: "translateY(-2px)",
        boxShadow: "sm",
      }}
    >
      <Text fontSize="4xl" mb={4} display="block" lineHeight="1">
        {icon}
      </Text>
      <Heading
        as="h3"
        fontSize="md"
        mb={3}
        color={headingColor}
        fontFamily="'Plus Jakarta Sans', sans-serif"
      >
        {title}
      </Heading>
      <Text fontSize="sm" color={bodyColor} lineHeight="1.65">
        {desc}
      </Text>
    </Box>
  );
};

export default function Sectors() {
  const { cardBg, borderLight, bodyColor } = useLandingColors();
  return (
    <Box
      id="sectores"
      as="section"
      py={{ base: 16, md: 32 }}
      bg={cardBg}
      borderTop="1px"
      borderColor={borderLight}
    >
      <Container maxW="7xl">
        <Box textAlign="center" maxW="2xl" mx="auto" mb={{ base: 12, md: 16 }}>
          <Box
            as="span"
            display="inline-flex"
            px={3}
            py={1}
            mb={4}
            rounded="full"
            fontSize="xs"
            fontWeight="bold"
            textTransform="uppercase"
            letterSpacing="wider"
            color="blue.600"
            bg="blue.50"
            border="1px"
            borderColor="blue.100"
            _dark={{
              color: "blue.300",
              bg: "blue.900",
              borderColor: "blue.800",
            }}
          >
            Sectores
          </Box>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            mb={4}
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Adaptados a tu tipo de negocio
          </Heading>
          <Text fontSize="lg" color={bodyColor}>
            Conocemos los requisitos tecnológicos específicos de cada sector y
            adaptamos nuestra propuesta a tu realidad.
          </Text>
        </Box>

        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          }}
          gap={6}
        >
          <SectorCard
            icon="🏢"
            title="Pymes y asesorías"
            desc="Gestión de correo, servidores de ficheros, backup y soporte para oficinas sin límite de usuarios."
          />
          <SectorCard
            icon="🏥"
            title="Clínicas y salud"
            desc="Infraestructura segura para gestión de historiales, cumplimiento LOPD y disponibilidad crítica."
          />
          <SectorCard
            icon="🏗️"
            title="Construcción e industria"
            desc="Redes robustas para obras y naves, cámaras de vigilancia y acceso remoto seguro."
          />
          <SectorCard
            icon="🛒"
            title="Comercio y hostelería"
            desc="WiFi para clientes, sistemas de punto de venta, cámaras y conectividad de alta disponibilidad."
          />
          <SectorCard
            icon="⚖️"
            title="Despachos y profesionales"
            desc="Seguridad reforzada, cifrado de datos, M365 y copias de seguridad automatizadas."
          />
          <SectorCard
            icon="🚛"
            title="Transporte y logística"
            desc="Redes seguras para almacenes y flotas, gestión de dispositivos móviles y plataformas de rastreo en tiempo real."
          />
        </Grid>
      </Container>
    </Box>
  );
}
