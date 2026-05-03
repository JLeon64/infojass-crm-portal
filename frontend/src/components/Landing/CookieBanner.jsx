import { useState } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  Switch,
  Link,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";
import { keyframes } from "@emotion/react";
import { Link as RouterLink } from "react-router-dom";

// Animación solo en Y para no interferir con el centrado horizontal en desktop
const slideUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(
    () => !localStorage.getItem("cookieConsent"),
  );
  const [showToggles, setShowToggles] = useState(false);
  const [mapsEnabled, setMapsEnabled] = useState(false);

  const handleAcceptAll = () => {
    localStorage.setItem("cookieConsent", "all");
    setIsVisible(false);
  };
  const handleReject = () => {
    localStorage.setItem("cookieConsent", "essential");
    setIsVisible(false);
  };
  const handleSave = () => {
    localStorage.setItem("cookieConsent", mapsEnabled ? "all" : "essential");
    setIsVisible(false);
  };

  const {
    cardBg: bg, borderSubtle: borderColor, bodyColor: textColor, formBg: togglesBg,
  } = useLandingColors();

  if (!isVisible) return null;

  return (
    <Box
      position="fixed"
      zIndex={9999}
      // Mobile: barra pegada al fondo, ancho completo
      // Desktop: card centrada flotante con margen inferior
      bottom={{ base: 0, md: 6 }}
      left={{ base: 0, md: "50%" }}
      transform={{ base: "none", md: "translateX(-50%)" }}
      w={{ base: "100%", md: "min(680px, calc(100vw - 2rem))" }}
      bg={bg}
      borderWidth="1px"
      borderColor={borderColor}
      // Mobile: esquinas redondeadas solo arriba; Desktop: todas
      borderTopRadius="xl"
      borderBottomRadius={{ base: 0, md: "xl" }}
      shadow="2xl"
      p={{ base: 4, md: 6 }}
      animation={`${slideUp} 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards`}
    >
      <Flex flexDir="column" gap={4}>
        <Heading
          as="h3"
          fontSize="md"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          Usamos cookies
        </Heading>

        <Text fontSize="sm" color={textColor} lineHeight="1.6">
          Este sitio utiliza cookies técnicas (necesarias para el
          funcionamiento) y cookies de terceros de Google Maps (solo si las
          acepta). No usamos cookies de análisis ni publicidad. Más info en
          nuestra{" "}
          <Link
            as={RouterLink}
            to="/cookies"
            color="blue.500"
            textDecoration="underline"
          >
            Política de Cookies
          </Link>
          .
        </Text>

        {showToggles && (
          <Flex
            flexDir="column"
            gap={3}
            p={4}
            bg={togglesBg}
            border="1px"
            borderColor={borderColor}
            rounded="lg"
          >
            <Flex justify="space-between" align="center">
              <Box>
                <Text fontSize="sm" fontWeight="600">
                  Cookies técnicas
                </Text>
                <Text fontSize="xs" color="gray.500">
                  Necesarias para el funcionamiento del sitio.
                </Text>
              </Box>
              <Box
                px={3}
                py={1}
                fontSize="10px"
                fontWeight="700"
                color="green.500"
                bg="green.50"
                rounded="full"
                border="1px"
                borderColor="green.200"
                _dark={{
                  bg: "green.900",
                  borderColor: "green.700",
                  color: "green.300",
                }}
              >
                SIEMPRE ACTIVAS
              </Box>
            </Flex>
            <Flex justify="space-between" align="center">
              <Box>
                <Text fontSize="sm" fontWeight="600">
                  Google Maps (terceros)
                </Text>
                <Text fontSize="xs" color="gray.500">
                  Permite mostrar el mapa de ubicación.
                </Text>
              </Box>
              <Switch
                colorScheme="blue"
                isChecked={mapsEnabled}
                onChange={(e) => setMapsEnabled(e.target.checked)}
              />
            </Flex>
          </Flex>
        )}

        <Flex gap={2} flexWrap="wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowToggles(!showToggles)}
            flex={{ base: "1 1 100%", sm: "1 1 auto" }}
          >
            {showToggles ? "Ocultar ajustes" : "Gestionar"}
          </Button>

          {!showToggles ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleReject}
                flex={{ base: "1 1 calc(50% - 4px)", sm: "1 1 auto" }}
              >
                Rechazar
              </Button>
              <Button
                colorScheme="blue"
                size="sm"
                onClick={handleAcceptAll}
                flex={{ base: "1 1 calc(50% - 4px)", sm: "1 1 auto" }}
              >
                Aceptar todas
              </Button>
            </>
          ) : (
            <Button
              colorScheme="blue"
              size="sm"
              onClick={handleSave}
              flex={{ base: "1 1 100%", sm: "1 1 auto" }}
            >
              Guardar preferencias
            </Button>
          )}
        </Flex>
      </Flex>
    </Box>
  );
}
