import { useColorModeValue } from "@chakra-ui/react";

export function useColors() {
  return {
    // Fondos
    bgWhite: useColorModeValue("white", "gray.800"),
    bgGray50: useColorModeValue("gray.50", "gray.900"),
    bgBlue50: useColorModeValue("blue.50", "rgba(49,130,206,0.1)"),
    bgBlue600: useColorModeValue("blue.600", "blue.800"),
    bgOrange50: useColorModeValue("orange.50", "rgba(221,107,32,0.1)"),
    bgRed50: useColorModeValue("red.50", "red.900"),

    // Textos
    textGray400: useColorModeValue("gray.400", "gray.500"),
    textGray500: useColorModeValue("gray.500", "gray.400"),
    textGray600: useColorModeValue("gray.600", "gray.300"),
    textGray700: useColorModeValue("gray.700", "gray.200"),
    textBlue600: useColorModeValue("blue.600", "blue.400"),
    textBlue700: useColorModeValue("blue.700", "blue.300"),
    textBlue800: useColorModeValue("blue.800", "blue.200"),
    textBlue900: useColorModeValue("blue.900", "blue.100"),
    textOrange700: useColorModeValue("orange.700", "orange.300"),

    // Bordes
    borderGray100: useColorModeValue("gray.100", "gray.700"),
    borderGray200: useColorModeValue("gray.200", "gray.700"),
    borderGray300: useColorModeValue("gray.300", "gray.600"),
    borderBlue100: useColorModeValue("blue.100", "blue.800"),

    // Interacción
    hoverBg: useColorModeValue("blue.50", "whiteAlpha.100"),
  };
}
