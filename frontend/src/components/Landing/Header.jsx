import { Link as ReactRouterLink } from "react-router-dom";
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Link as ChakraLink,
  useColorMode,
  useColorModeValue,
  Container,
  Image,
} from "@chakra-ui/react";
import { useLandingColors } from "../../hooks/useLandingColors";
import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiMenu, FiX, FiMonitor, FiBox } from "react-icons/fi";

const NavLink = ({ href, children, onClick }) => {
  const {
    navHoverBg: hoverBg,
    navLinkColor: color,
    navHoverColor: hoverColor,
  } = useLandingColors();

  return (
    <ChakraLink
      href={href}
      px={3}
      py={2}
      rounded="md"
      fontSize="sm"
      fontWeight="500"
      color={color}
      fontFamily="'Inter', sans-serif"
      _hover={{ textDecoration: "none", bg: hoverBg, color: hoverColor }}
      onClick={onClick}
    >
      {children}
    </ChakraLink>
  );
};

export default function Header() {
  const { colorMode, toggleColorMode } = useColorMode();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const bg = useColorModeValue("rgba(255,255,255,0.85)", "rgba(17,24,39,0.85)"); // efecto cristal único
  const supportBorderColor = useColorModeValue("gray.300", "gray.600"); // único del header
  const supportHoverBg = useColorModeValue("gray.100", "whiteAlpha.200"); // único del header
  const { borderDefault: borderColor, mobileMenuBg } = useLandingColors();
  const shadow = isScrolled ? "sm" : "none";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={100}
      bg={bg}
      backdropFilter="blur(16px)"
      borderBottom="1px"
      borderColor={borderColor}
      boxShadow={shadow}
      transition="all 0.2s"
    >
      <Container maxW="7xl" px={{ base: 4, md: 8 }}>
        <Flex h="80px" alignItems="center" justifyContent="space-between">
          <ChakraLink
            href="#inicio"
            display="flex"
            alignItems="center"
            _hover={{ textDecoration: "none" }}
          >
            <Image
              src="/assets/full-logo.webp"
              alt="Infojass logo"
              h={{ base: "40px", md: "50px" }}
              w="auto"
              objectFit="contain"
            />
          </ChakraLink>

          <HStack as="nav" spacing={1} display={{ base: "none", lg: "flex" }}>
            <NavLink href="#inicio">Inicio</NavLink>
            <NavLink href="#servicios">Servicios</NavLink>
            <NavLink href="#clientes">Clientes</NavLink>
            <NavLink href="#portfolio">Portfolio</NavLink>
            <NavLink href="#nosotros">Nosotros</NavLink>
            <NavLink href="#sectores">Sectores</NavLink>
            <NavLink href="#contacto">Contacto</NavLink>
          </HStack>

          <HStack spacing={3}>
            <ChakraLink
              href="https://anydesk.com/es/downloads/thank-you?dv=win_exe"
              isExternal
              display={{ base: "none", md: "flex" }}
              alignItems="center"
              gap={2}
              px={3}
              py={2}
              rounded="md"
              fontSize="sm"
              fontWeight="600"
              border="1px solid"
              borderColor={supportBorderColor}
              _hover={{ bg: supportHoverBg }}
            >
              <FiMonitor /> Soporte remoto
            </ChakraLink>

            <ChakraLink
              as={ReactRouterLink}
              to="/login"
              display="flex"
              alignItems="center"
              gap={2}
              px={4}
              py={2}
              rounded="md"
              fontSize="sm"
              fontWeight="600"
              bg="blue.600"
              color="white"
              _hover={{
                bg: "blue.700",
                transform: "translateY(-1px)",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
              }}
              transition="all 0.2s"
            >
              <FiBox />{" "}
              <Box as="span" display={{ base: "none", sm: "inline" }}>
                Portal de Clientes
              </Box>
            </ChakraLink>

            <IconButton
              size="md"
              variant="ghost"
              aria-label="Toggle theme"
              icon={colorMode === "dark" ? <FiSun /> : <FiMoon />}
              onClick={toggleColorMode}
            />

            <IconButton
              display={{ base: "flex", lg: "none" }}
              variant="ghost"
              aria-label="Open menu"
              icon={isOpen ? <FiX /> : <FiMenu />}
              onClick={() => setIsOpen(!isOpen)}
            />
          </HStack>
        </Flex>
      </Container>

      {/* Menu Mobile */}
      {isOpen && (
        <Box
          pb={4}
          display={{ lg: "none" }}
          bg={mobileMenuBg}
          borderBottom="1px"
          borderColor={borderColor}
        >
          <Flex flexDir="column" px={4} gap={1}>
            <NavLink href="#inicio" onClick={() => setIsOpen(false)}>
              Inicio
            </NavLink>
            <NavLink href="#servicios" onClick={() => setIsOpen(false)}>
              Servicios
            </NavLink>
            <NavLink href="#clientes" onClick={() => setIsOpen(false)}>
              Clientes
            </NavLink>
            <NavLink href="#portfolio" onClick={() => setIsOpen(false)}>
              Portfolio
            </NavLink>
            <NavLink href="#nosotros" onClick={() => setIsOpen(false)}>
              Nosotros
            </NavLink>
            <NavLink href="#sectores" onClick={() => setIsOpen(false)}>
              Sectores
            </NavLink>
            <NavLink href="#contacto" onClick={() => setIsOpen(false)}>
              Contacto
            </NavLink>
          </Flex>
        </Box>
      )}
    </Box>
  );
}
