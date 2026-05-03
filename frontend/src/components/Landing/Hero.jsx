import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";

export default function Hero() {
  const bgGridLight =
    "linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px)";
  const bgGridDark =
    "linear-gradient(rgba(37, 99, 235, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.04) 1px, transparent 1px)";
  const bgGrid = useColorModeValue(bgGridLight, bgGridDark);
  const statBorder = useColorModeValue("gray.300", "gray.700"); // único en Hero
  const { headingColor: textColor, bodyColor: mutedColor } = useLandingColors();

  return (
    <Box
      position="relative"
      minH="60vh"
      display="flex"
      alignItems="center"
      overflow="hidden"
      py={{ base: 16, md: 32 }}
      id="inicio"
    >
      {/* Fondos & Glows */}
      <Box position="absolute" inset={0} zIndex={0}>
        <Box
          position="absolute"
          inset={0}
          bgImage={bgGrid}
          bgSize="60px 60px"
        />
        <Box
          position="absolute"
          w="600px"
          h="600px"
          rounded="full"
          filter="blur(120px)"
          pointerEvents="none"
          bg="radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)"
          top="-200px"
          right="-100px"
        />
        <Box
          position="absolute"
          w="400px"
          h="400px"
          rounded="full"
          filter="blur(120px)"
          pointerEvents="none"
          bg="radial-gradient(circle, rgba(14, 165, 233, 0.10) 0%, transparent 70%)"
          bottom="-100px"
          left="10%"
        />
      </Box>

      <Container maxW="7xl" position="relative" zIndex={1}>
        <Box maxW="820px" mx="auto" textAlign={{ base: "center", lg: "left" }}>
          <Heading
            as="h1"
            fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
            fontWeight="900"
            letterSpacing="-0.03em"
            lineHeight="1.1"
            color={textColor}
            mb={6}
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Tu infraestructura IT,
            <br />
            <Box as="span" color="blue.500">
              siempre en marcha
            </Box>
          </Heading>

          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color={mutedColor}
            lineHeight="1.6"
            maxW="600px"
            mb={{ base: 8, md: 10 }}
            mx={{ base: "auto", lg: "0" }}
          >
            Mantenemos los sistemas de multitud de empresas en Andalucía.
            Servidores, redes, Microsoft 365 y soporte remoto: todo bajo
            control, sin sorpresas.
          </Text>

          <Flex
            gap={4}
            flexWrap="wrap"
            mb={{ base: 12, md: 20 }}
            justifyContent={{ base: "center", lg: "flex-start" }}
          >
            <Button
              as="a"
              href="#contacto"
              size="lg"
              colorScheme="blue"
              rightIcon={<FiArrowRight />}
              px={8}
              fontFamily="'Inter', sans-serif"
              _hover={{
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px rgba(37, 99, 235, 0.35)",
              }}
            >
              Solicita consulta gratuita
            </Button>
            <Button
              as="a"
              href="#servicios"
              size="lg"
              variant="simple"
              colorScheme="blue"
              px={8}
              fontFamily="'Inter', sans-serif"
              _hover={{
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px rgba(37, 99, 235, 0.35)",
              }}
            >
              Ver servicios
            </Button>
          </Flex>

          {/* Stats */}
          <Flex
            alignItems="center"
            gap={{ base: 6, md: 10 }}
            flexWrap="wrap"
            justifyContent={{ base: "center", lg: "flex-start" }}
          >
            <Box>
              <Text
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={textColor}
                lineHeight="1"
              >
                50+
              </Text>
              <Text fontSize="sm" color={mutedColor} mt={1}>
                Empresas con contrato
              </Text>
            </Box>
            <Box
              w="1px"
              h="40px"
              bg={statBorder}
              display={{ base: "none", md: "block" }}
            />
            <Box>
              <Text
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={textColor}
                lineHeight="1"
              >
                25+
              </Text>
              <Text fontSize="sm" color={mutedColor} mt={1}>
                Años de experiencia
              </Text>
            </Box>
            <Box
              w="1px"
              h="40px"
              bg={statBorder}
              display={{ base: "none", md: "block" }}
            />
            <Box>
              <Text
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="800"
                color={textColor}
                lineHeight="1"
              >
                24h
              </Text>
              <Text fontSize="sm" color={mutedColor} mt={1}>
                Soporte remoto
              </Text>
            </Box>
          </Flex>
        </Box>
      </Container>

      {/* Flecha de scroll-down */}
      <Box
        as="a"
        href="#servicios"
        position="absolute"
        bottom={6}
        left="50%"
        transform="translateX(-50%)"
        color={mutedColor}
        opacity={0.6}
        _hover={{ opacity: 1 }}
        style={{ animation: "scroll-bounce 2s ease-in-out infinite" }}
      >
        <FiChevronDown size={28} />
      </Box>
    </Box>
  );
}
