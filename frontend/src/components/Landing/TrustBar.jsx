import { Box, Container, Text, Flex, useColorModeValue } from "@chakra-ui/react";

export default function TrustBar() {
  const bg = useColorModeValue("white", "gray.900");
  const borderColor = useColorModeValue("gray.200", "gray.800");
  const pillBg = useColorModeValue("gray.50", "gray.800");
  const pillHoverBg = useColorModeValue("blue.50", "blue.900");
  const pillColor = useColorModeValue("gray.600", "gray.400");
  const pillHoverColor = useColorModeValue("blue.600", "blue.300");
  const pillHoverBorder = useColorModeValue("blue.300", "blue.500");
  const headerTextColor = useColorModeValue("gray.500", "gray.500");

  const techs = [
    "Microsoft 365", "QNAP", "Dahua", 
    "Ubiquiti", "Windows Server", "Nakivo", "HP"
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
                  color: pillHoverColor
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
