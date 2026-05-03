import {
  Box,
  Container,
  Text,
  Flex,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";

export default function TrustBar() {
  const {
    cardBg: bg, borderDefault: borderColor, formBg: pillBg,
    iconBg: pillHoverBg, bodyColor: pillColor, iconColor: pillHoverColor,
    pillHoverBorder,
  } = useLandingColors();
  const headerTextColor = "gray.500"; // idéntico en claro y oscuro

  const techs = [
    "Microsoft 365",
    "QNAP",
    "Dahua",
    "Ubiquiti",
    "Windows Server",
    "Nakivo",
    "HP",
  ];

  return (
    <Box as="section" py={8} bg={bg} borderY="1px" borderColor={borderColor}>
      <Container maxW="7xl">
        <Flex alignItems="center" gap={8} flexWrap="wrap">
          <Text
            fontSize="sm"
            fontWeight="600"
            letterSpacing="wider"
            textTransform="uppercase"
            color={headerTextColor}
            whiteSpace="nowrap"
          >
            Tecnologías y partners
          </Text>
          <Flex flexWrap="wrap" gap={3}>
            {techs.map((tech) => (
              <Box
                key={tech}
                px={4}
                py={1.5}
                fontSize="sm"
                fontWeight="500"
                color={pillColor}
                bg={pillBg}
                border="1px"
                borderColor={borderColor}
                rounded="full"
                transition="all 0.2s"
                cursor="default"
                _hover={{
                  bg: pillHoverBg,
                  borderColor: pillHoverBorder,
                  color: pillHoverColor,
                }}
              >
                {tech}
              </Box>
            ))}
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
