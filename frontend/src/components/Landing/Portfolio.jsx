import {
  Box,
  Container,
  Heading,
  Text,
  Grid,
  Flex,
  Button,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";
import { FiExternalLink, FiArrowRight } from "react-icons/fi";

const PortfolioCard = ({ href, bgGradient, title, tag, desc, url }) => {
  const {
    cardBg,
    borderDefault: borderColor,
    headingColor,
    bodyColor,
    dimColor,
  } = useLandingColors();

  return (
    <Box
      as="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      display="flex"
      flexDir="column"
      overflow="hidden"
      textDecoration="none"
      bg={cardBg}
      border="1px"
      borderColor={borderColor}
      rounded="2xl"
      transition="all 0.3s"
      role="group"
      _hover={{
        borderColor: "blue.500",
        transform: "translateY(-4px)",
        boxShadow: "xl",
      }}
    >
      <Box
        position="relative"
        overflow="hidden"
        pt="56.25%"
        bg="gray.100"
        _dark={{ bg: "gray.800" }}
      >
        <Box
          position="absolute"
          inset={0}
          display="flex"
          flexDir="column"
          bgGradient={bgGradient}
          transition="transform 0.4s"
          _groupHover={{ transform: "scale(1.04)" }}
        >
          {/* Mock Browser Header */}
          <Flex
            h="28px"
            alignItems="center"
            px={4}
            borderBottom="1px"
            borderColor="blackAlpha.200"
            bg="blackAlpha.100"
            shrink={0}
            gap={2}
          >
            <Box
              w="9px"
              h="9px"
              rounded="full"
              bg="#ff5f57"
              boxShadow="14px 0 0 #febc2e, 28px 0 0 #28c840"
            />
          </Flex>
          {/* Mock Body */}
          <Flex
            flex={1}
            alignItems="center"
            justifyContent="center"
            px={6}
            gap={6}
          >
            <Box
              w="52px"
              h="52px"
              rounded="xl"
              bg="blackAlpha.500"
              flexShrink={0}
            />
            <Flex flexDir="column" gap={2} flex={1}>
              <Box h="12px" w="70%" rounded="full" bg="blackAlpha.400" />
              <Box h="8px" w="90%" rounded="full" bg="blackAlpha.300" />
              <Box h="8px" w="50%" rounded="full" bg="blackAlpha.200" />
            </Flex>
          </Flex>
        </Box>

        {/* Overlay Hover */}
        <Flex
          position="absolute"
          inset={0}
          bg="rgba(0, 0, 0, 0.1)"
          backdropFilter="blur(4px)"
          alignItems="center"
          justifyContent="center"
          opacity={0}
          transition="opacity 0.5s"
          _groupHover={{ opacity: 1 }}
        >
          <Flex
            alignItems="center"
            gap={2}
            color="white"
            bg="whiteAlpha.200"
            border="1.5px solid"
            borderColor="whiteAlpha.400"
            px={5}
            py={3}
            rounded="full"
            fontSize="sm"
            fontWeight="bold"
            _hover={{ bg: "whiteAlpha.400" }}
          >
            Ver web <FiExternalLink />
          </Flex>
        </Flex>
      </Box>

      <Flex flexDir="column" gap={2} p={6} flex={1}>
        <Text
          fontSize="xs"
          fontWeight="700"
          letterSpacing="wider"
          textTransform="uppercase"
          color="blue.500"
        >
          {tag}
        </Text>
        <Heading
          as="h3"
          fontSize="lg"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          color={headingColor}
        >
          {title}
        </Heading>
        <Text fontSize="sm" color={bodyColor} flex={1}>
          {desc}
        </Text>
        <Text fontSize="xs" color={dimColor} fontFamily="monospace" mt={1}>
          {url}
        </Text>
      </Flex>
    </Box>
  );
};

export default function Portfolio() {
  const { pageBackground, bodyColor, cardBgElevated, borderSubtle } =
    useLandingColors();
  return (
    <Box
      id="portfolio"
      as="section"
      py={{ base: 16, md: 32 }}
      bg={pageBackground}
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
            Portfolio web
          </Box>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            mb={4}
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Nuestras Webs
          </Heading>
          <Text fontSize="lg" color={bodyColor}>
            Diseñamos y mantenemos la presencia digital de nuestras empresas:
            desde tiendas online hasta webs corporativas con reservas.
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
          <PortfolioCard
            href="https://www.mueblesestilosevilla.com"
            title="Muebles Estilo Sevilla"
            tag="Tienda online — Muebles"
            desc="Tienda de muebles con catálogo online y más de 2.000 m² de exposición en Sevilla."
            url="mueblesestilosevilla.com"
            bgGradient="linear(to-br, orange.100, orange.800)"
          />
          <PortfolioCard
            href="https://www.cutemsa.es"
            title="Cutemsa"
            tag="Web corporativa — Instalaciones"
            desc="Empresa instaladora de gas, calefacción y energía solar con presencia en Andalucía y Extremadura."
            url="cutemsa.es"
            bgGradient="linear(to-br, blue.100, blue.800)"
          />
          <PortfolioCard
            href="https://www.tablaoelarenal.com"
            title="Tablao El Arenal"
            tag="Web con reservas — Cultura"
            desc="Referente del flamenco en Sevilla con espectáculos nocturnos, cena y reservas online."
            url="tablaoelarenal.com"
            bgGradient="linear(to-br, red.100, red.800)"
          />
        </Grid>

        <Flex
          mt={12}
          p={{ base: 6, md: 8 }}
          flexDir={{ base: "column", md: "row" }}
          alignItems="center"
          justify="space-between"
          gap={6}
          bg={cardBgElevated}
          border="1px"
          borderColor={borderSubtle}
          rounded="2xl"
        >
          <Heading
            as="h4"
            fontSize="xl"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            ¿Quieres una web como estas para tu negocio?
          </Heading>
          <Button
            as="a"
            href="#contacto"
            size="lg"
            colorScheme="blue"
            rightIcon={<FiArrowRight />}
            px={8}
          >
            Pide un presupuesto
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
