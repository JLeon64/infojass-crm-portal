import { Box, Container, Heading, Text, Flex, Button } from "@chakra-ui/react";
import { FiPhone, FiMonitor } from "react-icons/fi";

export default function CTABand() {
  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      py={{ base: 16, md: 24 }}
      bgGradient="linear(to-br, blue.600, blue.800)"
    >
      <Box
        position="absolute"
        inset={0}
        bgImage="linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)"
        bgSize="40px 40px"
      />
      <Container maxW="7xl" position="relative" zIndex={1}>
        <Flex
          flexDir={{ base: "column", lg: "row" }}
          alignItems="center"
          justifyContent="space-between"
          gap={10}
        >
          <Box maxW="500px" textAlign={{ base: "center", lg: "left" }}>
            <Heading
              as="h2"
              fontSize={{ base: "3xl", md: "4xl" }}
              fontWeight="800"
              letterSpacing="-0.02em"
              color="white"
              mb={4}
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              ¿Tienes una incidencia ahora mismo?
            </Heading>
            <Text fontSize="lg" color="whiteAlpha.800" lineHeight="1.6">
              Llámanos directamente. Atendemos en horario de oficina y
              gestionamos urgencias fuera de horario para contratos de
              mantenimiento.
            </Text>
          </Box>
          <Flex
            gap={4}
            flexWrap="wrap"
            justifyContent={{ base: "center", lg: "flex-end" }}
            flexShrink={0}
          >
            <Button
              as="a"
              href="tel:+34954583613"
              size="lg"
              bg="white"
              color="blue.600"
              _hover={{ bg: "whiteAlpha.900", transform: "translateY(-1px)" }}
              leftIcon={<FiPhone />}
              px={8}
            >
              954 58 36 13
            </Button>
            <Button
              as="a"
              href="https://anydesk.com/es/downloads/thank-you?dv=win_exe"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="outline"
              color="white"
              borderColor="whiteAlpha.500"
              _hover={{ bg: "whiteAlpha.200", borderColor: "white" }}
              leftIcon={<FiMonitor />}
              px={8}
            >
              Soporte remoto
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
