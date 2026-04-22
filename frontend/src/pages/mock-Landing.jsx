import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  SimpleGrid,
  VStack,
  Container,
  Divider,
  HStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <Box bg="gray.50" minH="100vh">
      {/* HERO */}
      <Box
        w="100%"
        minH="65vh"
        backgroundImage="linear-gradient(rgba(10, 15, 30, 0.8), rgba(10, 15, 30, 0.6)), url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=80')"
        backgroundSize="cover"
        backgroundPosition="center"
        position="relative"
      >
        {/* NAVBAR */}
        <Box
          position="fixed"
          top={0}
          w="100%"
          zIndex={1000}
          bg="rgba(15, 23, 42, 0.4)"
          backdropFilter="blur(16px) saturate(180%)"
          borderBottom="1px solid rgba(255, 255, 255, 0.1)"
          boxShadow="0 4px 30px rgba(0, 0, 0, 0.1)"
        >
          <Container maxW="container.xl">
            <Flex py={4} justify="space-between" align="center">
              <Heading color="white" size="lg" letterSpacing="tighter">
                Infojass
              </Heading>
              <HStack
                spacing={8}
                display={{ base: "none", md: "flex" }}
                color="gray.300"
                fontSize="sm"
                fontWeight="bold"
              >
                <Text color="blue.300" cursor="pointer">
                  INICIO
                </Text>
                <Text
                  _hover={{ color: "white" }}
                  cursor="pointer"
                  transition="color 0.2s"
                >
                  SERVICIOS
                </Text>
                <Text
                  _hover={{ color: "white" }}
                  cursor="pointer"
                  transition="color 0.2s"
                >
                  CONTACTO
                </Text>
                <Button
                  as={Link}
                  to="/login"
                  size="lg"
                  px={5}
                  py={7}
                  fontSize="xl"
                  colorScheme="blue"
                  bgGradient="linear(to-r, blue.500, cyan.400)"
                  _hover={{ bgGradient: "linear(to-r, blue.400, cyan.300)" }}
                  boxShadow="0px 0px 20px rgba(66, 153, 225, 0.6)"
                  borderRadius="md"
                >
                  Portal de Clientes
                </Button>
              </HStack>
            </Flex>
          </Container>
        </Box>

        {/* Contenido Principal */}
        <Container maxW="container.xl" pt={32}>
          <Flex direction="column" align="flex-start" maxW="600px">
            <Heading color="white" size="4xl" lineHeight="1.1" mb={2}>
              INFORMÁTICA
            </Heading>
            <Heading color="white" size="4xl" lineHeight="1.1" mb={2}>
              REDES
            </Heading>
            <Heading color="white" size="4xl" lineHeight="1.1" mb={12}>
              MANTENIMIENTO
            </Heading>
            <Flex w="100%" justify="flex-end" pr={{ base: 0, md: 10 }}></Flex>
          </Flex>
        </Container>
      </Box>

      {/* TARJETAS */}
      <Container maxW="container.xl" py={16}>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
          {/* Tarjeta Servicio */}
          <Box
            bg="white"
            p={10}
            borderRadius="xl"
            boxShadow="2xl"
            textAlign="center"
            transition="transform 0.3s"
            _hover={{ transform: "translateY(-5px)" }}
          >
            <Text fontSize="5xl" mb={4}>
              ⚙️
            </Text>
            <Heading size="md" color="blue.700" mb={4}>
              SERVICIO
            </Heading>
            <Text fontSize="sm" color="gray.600">
              Acércate a nosotros para recibir una variedad de servicios
              informáticos, desde la reparación de equipos hasta comprar tu
              equipamiento completo.
            </Text>
          </Box>

          {/* Tarjeta Valor */}
          <Box
            bg="white"
            p={10}
            borderRadius="xl"
            boxShadow="2xl"
            textAlign="center"
            transition="transform 0.3s"
            _hover={{ transform: "translateY(-5px)" }}
          >
            <Text fontSize="5xl" mb={4}>
              ⏱️
            </Text>
            <Heading size="md" color="blue.700" mb={4}>
              VALOR
            </Heading>
            <Text fontSize="sm" color="gray.600">
              Con un servicio profesional y tarifas competitivas, te daremos lo
              mejor por tu tiempo y dinero.
            </Text>
          </Box>

          {/* Tarjeta Integriad */}
          <Box
            bg="white"
            p={10}
            borderRadius="xl"
            boxShadow="2xl"
            textAlign="center"
            transition="transform 0.3s"
            _hover={{ transform: "translateY(-5px)" }}
          >
            <Text fontSize="5xl" mb={4}>
              📋
            </Text>
            <Heading size="md" color="blue.700" mb={4}>
              INTEGRIDAD
            </Heading>
            <Text fontSize="sm" color="gray.600">
              Creemos en tratar apropiadamente a nuestros clientes porque
              queremos servir a tu negocio ahora y en el futuro lejano.
            </Text>
          </Box>
        </SimpleGrid>
      </Container>

      {/* FOOTER */}
      <Container maxW="container.xl" pb={8}>
        <Divider borderColor="gray.300" mb={8} />
        <Flex
          justify="space-between"
          align="center"
          direction={{ base: "column", md: "row" }}
          gap={4}
        >
          <HStack spacing={6}>
            <Heading size="md" color="black">
              QNAP
            </Heading>
            <Heading size="sm" color="black">
              NAKIVO{" "}
              <Text as="span" fontSize="xs" fontWeight="normal">
                BRONZE PARTNER
              </Text>
            </Heading>
          </HStack>

          <Heading size="md" color="black">
            Infojass
          </Heading>

          <HStack spacing={4}>
            <Box
              w={8}
              h={8}
              bg="black"
              borderRadius="full"
              color="white"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              f
            </Box>
            <Box
              w={8}
              h={8}
              bg="black"
              borderRadius="full"
              color="white"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              X
            </Box>
          </HStack>
        </Flex>
        <Text textAlign="center" fontSize="xs" color="gray.500" mt={8}>
          Copyright - Todos los derechos reservados.
        </Text>
      </Container>
    </Box>
  );
}

export default Landing;
