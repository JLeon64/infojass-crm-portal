import {
  Box,
  Container,
  Heading,
  Text,
  Grid,
  Flex,
  Icon,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";
import {
  FiUsers,
  FiClock,
  FiActivity,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";

const AboutCard = ({ icon, title, text, isOffset }) => {
  const {
    cardBgAccent: cardBgOffset,
    cardBgElevated: cardBgNormal,
    borderAccent: cardBorderOffset,
    borderSubtle: cardBorderNormal,
    iconBgStrong: iconBg,
    iconColor,
    headingColor: titleColor,
    bodyColor: textColor,
  } = useLandingColors();

  return (
    <Flex
      alignItems="center"
      gap={5}
      p={6}
      rounded="xl"
      transition="all 0.3s"
      bg={isOffset ? cardBgOffset : cardBgNormal}
      border="1px"
      borderColor={isOffset ? cardBorderOffset : cardBorderNormal}
      ml={isOffset ? 6 : 0}
      _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
    >
      <Flex
        w="48px"
        h="48px"
        rounded="lg"
        shrink={0}
        alignItems="center"
        justifyContent="center"
        bg={iconBg}
        color={iconColor}
      >
        <Icon as={icon} boxSize={6} />
      </Flex>
      <Box>
        <Text
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="lg"
          fontWeight="800"
          color={titleColor}
          lineHeight="1.2"
        >
          {title}
        </Text>
        <Text fontSize="sm" color={textColor} mt={1} lineHeight="1.4">
          {text}
        </Text>
      </Box>
    </Flex>
  );
};

export default function About() {
  const {
    bodyColor: textColor,
    headingColor,
    pageBackground,
    borderDefault,
    iconBg,
    iconColor,
    borderSubtle,
  } = useLandingColors();

  return (
    <Box as="section" id="nosotros" py={{ base: 16, md: 32 }}>
      <Container maxW="7xl">
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
          gap={{ base: 12, lg: 20 }}
          alignItems="center"
        >
          <Box order={{ base: 2, lg: 1 }}>
            <Flex
              flexDir="column"
              gap={4}
              p={{ base: 5, md: 8 }}
              rounded="2xl"
              bg={pageBackground}
              border="1px"
              borderColor={borderDefault}
            >
              <AboutCard
                icon={FiUsers}
                title="Experiencia"
                text="Más de 25 años respaldando a empresas en Andalucía."
              />
              <AboutCard
                icon={FiActivity}
                title="Estabilidad"
                text="Mantenimiento preventivo y equipos siempre operativos."
                isOffset
              />
              <AboutCard
                icon={FiClock}
                title="Agilidad"
                text="Soporte y respuesta inmediata ante cualquier incidencia."
              />
            </Flex>
          </Box>

          <Box order={{ base: 1, lg: 2 }}>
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
              Quiénes somos
            </Box>
            <Heading
              as="h2"
              fontSize={{ base: "3xl", md: "4xl" }}
              mb={6}
              fontFamily="'Plus Jakarta Sans', sans-serif"
              color={headingColor}
            >
              IT que funciona, cuando más lo necesitas
            </Heading>
            <Text fontSize="lg" color={textColor} mb={5} lineHeight="1.7">
              En Infojass llevamos más de 25 años resolviendo retos
              tecnológicos. No somos un call center: somos tu departamento IT
              externalizado, con nombres y caras reales que conocen tu
              infraestructura al detalle.
            </Text>
            <Text fontSize="lg" color={textColor} mb={8} lineHeight="1.7">
              Trabajamos principalmente con pymes que no pueden permitirse un
              técnico a jornada completa, pero sí necesitan el nivel de servicio
              de una empresa grande.
            </Text>

            <Flex
              flexDir="column"
              gap={5}
              pt={8}
              borderTop="1px"
              borderColor={borderSubtle}
            >
              <Flex gap={4}>
                <Flex
                  w={10}
                  h={10}
                  rounded="md"
                  align="center"
                  justify="center"
                  shrink={0}
                  bg={iconBg}
                  color={iconColor}
                >
                  <Icon as={FiShield} boxSize={5} />
                </Flex>
                <Box>
                  <Text fontWeight="700" color={headingColor} mb={1}>
                    Transparencia total
                  </Text>
                  <Text fontSize="sm" color={textColor}>
                    Tarifas claras sin letra pequeña. Sabrás exactamente qué
                    pagas y por qué.
                  </Text>
                </Box>
              </Flex>
              <Flex gap={4}>
                <Flex
                  w={10}
                  h={10}
                  rounded="md"
                  align="center"
                  justify="center"
                  shrink={0}
                  bg={iconBg}
                  color={iconColor}
                >
                  <Icon as={FiClock} boxSize={5} />
                </Flex>
                <Box>
                  <Text fontWeight="700" color={headingColor} mb={1}>
                    Respuesta rápida
                  </Text>
                  <Text fontSize="sm" color={textColor}>
                    Incidencias críticas atendidas en menos de 2 horas. Tu
                    tiempo es nuestro tiempo.
                  </Text>
                </Box>
              </Flex>
              <Flex gap={4}>
                <Flex
                  w={10}
                  h={10}
                  rounded="md"
                  align="center"
                  justify="center"
                  shrink={0}
                  bg={iconBg}
                  color={iconColor}
                >
                  <Icon as={FiTrendingUp} boxSize={5} />
                </Flex>
                <Box>
                  <Text fontWeight="700" color={headingColor} mb={1}>
                    Relación a largo plazo
                  </Text>
                  <Text fontSize="sm" color={textColor}>
                    Nos interesa que tu empresa crezca. Planificamos tu
                    tecnología mirando al futuro.
                  </Text>
                </Box>
              </Flex>
            </Flex>
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}
