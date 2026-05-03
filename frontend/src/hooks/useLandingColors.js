import { useColorModeValue } from "@chakra-ui/react";

export function useLandingColors() {
  return {
    // Fondos de página y tarjeta
    pageBackground: useColorModeValue("gray.50", "gray.900"),
    cardBg: useColorModeValue("white", "gray.900"),
    cardBgElevated: useColorModeValue("white", "gray.800"),
    cardBgAccent: useColorModeValue("blue.100", "blue.900"),
    formBg: useColorModeValue("gray.50", "gray.800"),

    // Textos
    headingColor: useColorModeValue("gray.900", "white"),
    bodyColor: useColorModeValue("gray.600", "gray.400"),
    mutedColor: useColorModeValue("gray.500", "gray.400"),
    dimColor: useColorModeValue("gray.400", "gray.500"),

    // Bordes
    borderDefault: useColorModeValue("gray.200", "gray.800"),
    borderLight: useColorModeValue("gray.100", "gray.800"),
    borderSubtle: useColorModeValue("gray.200", "gray.700"),
    borderAccent: useColorModeValue("blue.200", "blue.800"),

    // Acentos / Iconos
    iconBg: useColorModeValue("blue.50", "blue.900"),
    iconBgStrong: useColorModeValue("blue.100", "blue.800"),
    iconColor: useColorModeValue("blue.600", "blue.300"),
    pillHoverBorder: useColorModeValue("blue.300", "blue.500"),

    // Navegación (Header)
    navLinkColor: useColorModeValue("gray.600", "gray.400"),
    navHoverColor: useColorModeValue("gray.900", "white"),
    navHoverBg: useColorModeValue("gray.200", "whiteAlpha.200"),
    mobileMenuBg: useColorModeValue("white", "gray.900"),

    // Tarjetas de servicios (usan whiteAlpha en modo oscuro para efecto glass)
    serviceCardBg: useColorModeValue("white", "whiteAlpha.100"),
    serviceCardHoverBg: useColorModeValue("gray.50", "whiteAlpha.200"),
    serviceCardBorder: useColorModeValue("gray.100", "whiteAlpha.200"),
    serviceIconBg: useColorModeValue("blue.50", "whiteAlpha.200"),
    serviceFeatureBg: useColorModeValue("blue.100", "whiteAlpha.300"),
    serviceFeatureText: useColorModeValue("gray.700", "gray.300"),
    serviceAccent: useColorModeValue("blue.500", "blue.400"),
  };
}
