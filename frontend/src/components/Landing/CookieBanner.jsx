import { useState } from "react";
import { Box, Flex, Heading, Text, Button, Switch, useColorModeValue } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";

const slideUp = keyframes`
  from { opacity: 0; transform: translate(-50%, 20px); }
  to { opacity: 1; transform: translate(-50%, 0); }
`;

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(() => !localStorage.getItem("cookieConsent"));
  const [showToggles, setShowToggles] = useState(false);
  const [mapsEnabled, setMapsEnabled] = useState(false);

  const handleAcceptAll = () => {
    localStorage.setItem("cookieConsent", "all");
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem("cookieConsent", mapsEnabled ? "all" : "essential");
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "essential");
    setIsVisible(false);
  };

  const bg = useColorModeValue("white", "gray.900");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const textColor = useColorModeValue("gray.600", "gray.400");
  const togglesBg = useColorModeValue("gray.50", "gray.800");
  
  if (!isVisible) return null;

  return (
    <Box
      position="fixed" zIndex={9999}
      bottom={{ base: 0, md: 6 }} left={{ base: 0, md: "50%" }}
      transform={{ base: "none", md: "translateX(-50%)" }}
      w={{ base: "100%", md: "min(680px, calc(100vw - 2rem))" }}
      bg={bg}
      borderWidth="1px" borderColor={borderColor}
      rounded={{ base: "t-xl", md: "xl" }} shadow="2xl"
      p={6}
      animation={`${slideUp} 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards`}
    >
      <Flex flexDir="column" gap={4}>
        <Heading as="h3" fontSize="lg" fontFamily="'Plus Jakarta Sans', sans-serif">Usamos cookies</Heading>
        <Text fontSize="sm" color={textColor} lineHeight="1.6">
          Este sitio utiliza cookies técnicas (necesarias para el funcionamiento) y cookies de terceros de Google Maps (solo si las acepta). No usamos cookies de análisis ni publicidad.
        </Text>
        
        {showToggles && (
          <Flex flexDir="column" gap={3} mt={2} p={4} bg={togglesBg} border="1px" borderColor={borderColor} rounded="lg">
            <Flex justifyContent="space-between" alignItems="center">
              <Box>
                <Text fontSize="sm" fontWeight="600">Cookies técnicas</Text>
                <Text fontSize="xs" color="gray.500">Necesarias para el funcionamiento del sitio.</Text>
              </Box>
              <Box px={3} py={1} fontSize="10px" fontWeight="700" color="green.500" bg="green.50" rounded="full" border="1px" borderColor="green.200" _dark={{ bg: "green.900", borderColor: "green.700", color: "green.300" }}>
                SIEMPRE ACTIVAS
              </Box>
            </Flex>
            <Flex justifyContent="space-between" alignItems="center">
              <Box>
                <Text fontSize="sm" fontWeight="600">Google Maps (terceros)</Text>
                <Text fontSize="xs" color="gray.500">Permite mostrar el mapa de ubicación.</Text>
              </Box>
              <Switch colorScheme="blue" isChecked={mapsEnabled} onChange={(e) => setMapsEnabled(e.target.checked)} />
            </Flex>
          </Flex>
        )}

        <Flex gap={3} mt={4} flexWrap="wrap">
          <Button variant="outline" flex={{ base: "1 1 100%", sm: 1 }} size="sm" onClick={() => setShowToggles(!showToggles)}>
            {showToggles ? 'Ocultar ajustes' : 'Gestionar'}
          </Button>
          {!showToggles ? (
            <>
              <Button variant="outline" flex={{ base: "1 1 45%", sm: 1 }} size="sm" onClick={handleReject}>Rechazar todas</Button>
              <Button colorScheme="blue" flex={{ base: "1 1 45%", sm: 1 }} size="sm" onClick={handleAcceptAll}>Aceptar todas</Button>
            </>
          ) : (
            <Button colorScheme="blue" flex={{ base: "1 1 100%", sm: 2 }} size="sm" onClick={handleSavePreferences}>Guardar preferencias</Button>
          )}
        </Flex>
      </Flex>
    </Box>
  );
}
