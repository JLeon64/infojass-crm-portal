import {
  Box,
  Container,
  Heading,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";

const ClientLogo = ({ src, alt, isText }) => {
  const bg = "white";
  const borderColor = useColorModeValue("gray.100", "gray.300");
  const hoverBg = "gray.50";
  const { mutedColor: textColor } = useLandingColors();

  return (
    <Box
      flexShrink={0}
      display="flex"
      alignItems="center"
      justifyContent="center"
      h={{ base: "80px", md: "90px" }}
      minW={{ base: "150px", md: "180px" }}
      px={5}
      py={4}
      bg={bg}
      border="1px"
      borderColor={borderColor}
      rounded="2xl"
      boxShadow="sm"
      transition="all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
      role="group"
      cursor="default"
      _hover={{
        borderColor: "blue.400",
        bg: hoverBg,
        transform: "translateY(-6px)",
        boxShadow: "xl",
      }}
    >
      {isText ? (
        <Text
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="xs"
          fontWeight="700"
          textAlign="center"
          lineHeight="1.3"
          color={textColor}
          transition="color 0.3s"
          _groupHover={{ color: "blue.500" }}
        >
          {src}
        </Text>
      ) : (
        <Box
          as="img"
          src={src}
          alt={alt}
          loading="lazy"
          maxH={{ base: "36px", md: "48px" }}
          maxW="140px"
          objectFit="contain"
          transition="all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
          _groupHover={{ transform: "scale(1.08)" }}
        />
      )}
    </Box>
  );
};

export default function Clients() {
  const { bodyColor } = useLandingColors();
  const maskImage =
    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)";

  return (
    <Box as="section" id="clientes" py={{ base: 16, md: 32 }} overflow="hidden">
      <Container maxW="7xl" mb={{ base: 10, md: 16 }}>
        <Box textAlign="center" maxW="2xl" mx="auto">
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
            Clientes
          </Box>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            mb={4}
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Empresas que confían en nosotros
          </Heading>
          <Text fontSize="lg" color={bodyColor}>
            Más de 50 empresas en Andalucía tienen sus sistemas en nuestras
            manos. Desde despachos jurídicos hasta industrias, pasando por
            grupos empresariales y comercios.
          </Text>
        </Box>
      </Container>

      {/* Ticker 1 */}
      <Box
        w="100%"
        position="relative"
        overflow="hidden"
        py={3}
        mb={4}
        sx={{ maskImage, WebkitMaskImage: maskImage }}
        className="clients-ticker-container"
      >
        <Box className="clients-ticker-track" aria-hidden="true">
          {[...Array(2)].map((_, idx) => (
            <Box display="flex" gap={4} key={idx}>
              <ClientLogo
                src="/assets/images/clients/rsm.webp"
                alt="RSM España"
              />
              <ClientLogo
                src="/assets/images/clients/vithas.webp"
                alt="Vithas"
              />
              <ClientLogo
                src="/assets/images/clients/tablaoelarenal.webp"
                alt="Tablao El Arenal"
              />
              <ClientLogo
                src="/assets/images/clients/faraone.webp"
                alt="Faraone"
              />
              <ClientLogo
                src="/assets/images/clients/rsmdelcarmen.webp"
                alt="Residencia Ntra. Sra. del Carmen"
              />
              <ClientLogo
                src="/assets/images/clients/naranfres.webp"
                alt="Naranfres"
              />
              <ClientLogo
                src="/assets/images/clients/nertis.webp"
                alt="Nertis Legal"
              />
              <ClientLogo
                src="/assets/images/clients/mueblesestilosevilla.webp"
                alt="Muebles Estilo Sevilla"
              />
              <ClientLogo
                src="/assets/images/clients/registropropiedad.webp"
                alt="Registros de la Propiedad de Sevilla"
              />
              <ClientLogo
                src="/assets/images/clients/grupoalquimia.webp"
                alt="Grupo Alquimia"
              />
              <ClientLogo
                src="/assets/images/clients/ce-consulting.webp"
                alt="Ce Consulting"
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Ticker 2 */}
      <Box
        w="100%"
        position="relative"
        overflow="hidden"
        py={3}
        mb={{ base: 12, md: 20 }}
        sx={{ maskImage, WebkitMaskImage: maskImage }}
        className="clients-ticker-container"
      >
        <Box
          className="clients-ticker-track clients-ticker-track--reverse"
          aria-hidden="true"
        >
          {[...Array(2)].map((_, idx) => (
            <Box display="flex" gap={4} key={idx}>
              <ClientLogo
                src="/assets/images/clients/grupoparrigar.webp"
                alt="Grupo Parrigar"
              />
              <ClientLogo
                src="/assets/images/clients/kociban.webp"
                alt="Kociban"
              />
              <ClientLogo
                src="/assets/images/clients/global-servicios.webp"
                alt="Global Servicios"
              />
              <ClientLogo
                src="/assets/images/clients/iaxxon.webp"
                alt="Iaxxon"
              />
              <ClientLogo
                src="/assets/images/clients/yerba-buena.webp"
                alt="Yerba Buena"
              />
              <ClientLogo
                src="/assets/images/clients/dogma-leco.webp"
                alt="Dogma Leco"
              />
              <ClientLogo
                src="/assets/images/clients/cateringbarros.webp"
                alt="Catering Barros"
              />
              <ClientLogo
                src="/assets/images/clients/hermanos-gonzalez.webp"
                alt="Hermanos González"
              />
              <ClientLogo
                src="/assets/images/clients/labanda.webp"
                alt="La Banda Hostel"
              />
              <ClientLogo
                src="/assets/images/clients/vegaehijos.webp"
                alt="Vega e Hijos"
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
