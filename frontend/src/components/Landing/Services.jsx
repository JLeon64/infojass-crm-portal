import {
  Box,
  Container,
  Heading,
  Text,
  Grid,
  Flex,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";
import {
  FiMonitor,
  FiWifi,
  FiServer,
  FiCloud,
  FiDatabase,
  FiHeadphones,
  FiCamera,
  FiHardDrive,
  FiAirplay,
} from "react-icons/fi";

// eslint-disable-next-line no-unused-vars
const ServiceCard = ({
  icon: Icon,
  title,
  desc,
  features,
  isFeatured,
  isWeb,
}) => {
  const {
    serviceCardBg: bgDefault, serviceCardHoverBg: bgHover, serviceCardBorder: borderColor,
    serviceIconBg, serviceFeatureBg: featureBg, serviceFeatureText: featureColor,
    serviceFeatureBg: hoverBorderColor, serviceAccent: accentColor,
    headingColor, bodyColor: textColor,
  } = useLandingColors();

  return (
    <Flex
      direction="column"
      p={{ base: 7, md: 9 }}
      bg={bgDefault}
      border="1px solid"
      borderColor={borderColor}
      rounded="3xl"
      transition="all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
      role="group"
      gridColumn={isFeatured ? { base: "span 1", md: "span 2" } : "span 1"}
      position="relative"
      overflow="hidden"
      _hover={{
        transform: "translateY(-8px)",
        boxShadow: "2xl",
        bg: bgHover,
        borderColor: hoverBorderColor,
      }}
    >
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        h="4px"
        bgGradient="linear(to-r, blue.400, cyan.400)"
        opacity={isFeatured || isWeb ? 1 : 0}
        transition="opacity 0.4s"
        _groupHover={{ opacity: 1 }}
      />

      <Flex alignItems="flex-start" mb={6}>
        <Flex
          w={16}
          h={16}
          alignItems="center"
          justifyContent="center"
          rounded="2xl"
          transition="all 0.4s ease"
          bg={serviceIconBg}
          color={accentColor}
          _groupHover={{
            bg: accentColor,
            color: "white",
            transform: "scale(1.1) rotate(-8deg)",
            boxShadow: "lg",
          }}
        >
          <Icon size={28} strokeWidth={1.5} />
        </Flex>
      </Flex>

      <Heading
        as="h3"
        fontSize="2xl"
        mb={4}
        color={headingColor}
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        letterSpacing="tight"
      >
        {title}
      </Heading>

      <Text fontSize="md" color={textColor} lineHeight="1.7" mb="auto">
        {desc}
      </Text>

      {features && (
        <Flex
          flexDir="column"
          gap={3}
          mt={8}
          pt={6}
          borderTop="1px solid"
          borderColor={borderColor}
        >
          {features.map((feature, i) => (
            <Flex key={i} alignItems="center" gap={3}>
              <Flex
                w={5}
                h={5}
                rounded="full"
                bg={featureBg}
                alignItems="center"
                justifyContent="center"
                shrink={0}
              >
                <Box w={2} h={2} rounded="full" bg={accentColor} />
              </Flex>
              <Text fontSize="sm" fontWeight="600" color={featureColor}>
                {feature}
              </Text>
            </Flex>
          ))}
        </Flex>
      )}
    </Flex>
  );
};

export default function Services() {
  const { bodyColor: textColor } = useLandingColors();
  return (
    <Box id="servicios" as="section" py={{ base: 16, md: 32 }}>
      <Container maxW="7xl">
        <Box textAlign="center" maxW="2xl" mx="auto" mb={{ base: 12, md: 20 }}>
          <Box
            as="span"
            display="inline-flex"
            alignItems="center"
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
            Servicios
          </Box>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            mb={4}
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Todo lo que tu empresa necesita, en un solo proveedor
          </Heading>
          <Text fontSize="lg" color={textColor}>
            Desde el puesto de trabajo hasta el servidor, cubrimos cada capa de
            tu infraestructura tecnológica.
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
          <ServiceCard
            isFeatured
            icon={FiMonitor}
            title="Mantenimiento IT"
            desc="Contratos de mantenimiento mensual para que tus equipos, servidores y red funcionen sin interrupciones. Revisiones periódicas, actualizaciones y resolución proactiva de incidencias."
            features={[
              "Mantenimiento preventivo y correctivo",
              "Monitorización remota",
              "Gestión de parches y actualizaciones",
            ]}
          />
          <ServiceCard
            icon={FiWifi}
            title="Redes y comunicaciones"
            desc="Diseño, instalación y mantenimiento de infraestructuras de red cableadas e inalámbricas. WiFi empresarial, VLANs, VPN y sistemas de seguridad perimetral."
          />
          <ServiceCard
            icon={FiServer}
            title="Servidores y virtualización"
            desc="Implantación y gestión de entornos virtualizados con VMware ESXi e Hyper-V. Migraciones, alta disponibilidad y optimización de recursos empresariales."
          />
          <ServiceCard
            icon={FiCloud}
            title="Microsoft 365"
            desc="Gestión completa de tenants de M365: Exchange Online, SharePoint, Teams, OneDrive... Migraciones desde entornos locales y soporte."
          />
          <ServiceCard
            icon={FiDatabase}
            title="Backup y recuperación"
            desc="Soluciones de copia de seguridad con Veeam, Nakivo y QNAP. Estrategias 3-2-1 para proteger tus datos críticos."
          />
          <ServiceCard
            icon={FiHeadphones}
            title="Soporte remoto"
            desc="Asistencia técnica de respuesta rápida. Resolución de incidencias sin desplazamientos, con herramientas seguras y tiempos garantizados."
          />
          <ServiceCard
            icon={FiCamera}
            title="Cámaras de vigilancia"
            desc="Instalación y configuración de CCTV IP para oficinas y naves industriales. Grabación en NVR, acceso remoto y mantenimiento."
          />
          <ServiceCard
            icon={FiHardDrive}
            title="Hardware y consumibles"
            desc="Suministro de equipos, periféricos y consumibles. Asesoramiento objetivo para adquirir la solución correcta con garantía."
          />
          <ServiceCard
            isWeb
            icon={FiAirplay}
            title="Diseño web"
            desc="Creamos webs corporativas y e-commerce. Diseño profesional, SEO, mantenimiento continuo y actualizaciones incluidas."
            features={[
              "Webs corporativas",
              "Tiendas Online",
              "Mantenimiento y rediseño",
            ]}
          />
        </Grid>
      </Container>
    </Box>
  );
}
