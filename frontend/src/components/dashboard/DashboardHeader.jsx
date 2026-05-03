import {
  Box,
  Flex,
  Heading,
  HStack,
  Text,
  Badge,
  IconButton,
} from "@chakra-ui/react";
import { FiLogOut, FiSun, FiMoon } from "react-icons/fi";
import { useColorMode } from "@chakra-ui/react";
import { useColors } from "../../hooks/useColors";

export function DashboardHeader({ userName, userRole, userEmpresa, onLogout }) {
  const { colorMode, toggleColorMode } = useColorMode();
  const {
    bgWhite,
    textBlue800,
    textBlue600,
    textGray500,
    borderGray100,
    bgRed50,
  } = useColors();
  const isTechnician =
    userRole === "SUPERADMIN" ||
    userRole === "TRABAJADOR" ||
    userRole === "TECNICO";

  return (
    <Flex
      justify="space-between"
      align="center"
      bg={bgWhite}
      p={{ base: 4, md: 6 }}
      borderRadius="2xl"
      shadow="sm"
      border="1px solid"
      borderColor={borderGray100}
      gap={3}
    >
      <Box minW={0}>
        <Heading
          color={textBlue800}
          size={{ base: "md", md: "xl" }}
          letterSpacing="tight"
        >
          Portal Infojass
        </Heading>
        <HStack mt={1} spacing={2} flexWrap="wrap">
          <Text color={textGray500} fontSize={{ base: "sm", md: "lg" }}>
            Hola,{" "}
            <Text as="span" fontWeight="bold" color={textBlue600}>
              {userName}
            </Text>
          </Text>
          <Badge
            colorScheme={isTechnician ? "purple" : "cyan"}
            variant="subtle"
            borderRadius="full"
            px={2}
          >
            {userRole}
          </Badge>
        </HStack>
        {userEmpresa && (
          <Text fontSize="xs" color={textGray500} mt={0.5} noOfLines={1}>
            {userEmpresa}
          </Text>
        )}
      </Box>

      <HStack spacing={1} flexShrink={0}>
        <IconButton
          size="sm"
          variant="ghost"
          aria-label="Cambiar tema"
          icon={colorMode === "dark" ? <FiSun /> : <FiMoon />}
          onClick={toggleColorMode}
        />
        <IconButton
          size="sm"
          colorScheme="red"
          variant="ghost"
          aria-label="Cerrar sesión"
          icon={<FiLogOut />}
          onClick={onLogout}
          _hover={{ bg: bgRed50 }}
        />
      </HStack>
    </Flex>
  );
}
