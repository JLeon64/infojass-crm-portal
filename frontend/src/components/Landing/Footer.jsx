import {
  Box,
  Container,
  Grid,
  Heading,
  Text,
  Link,
  Flex,
  Image,
} from "@chakra-ui/react";
import { FiMail, FiPhone } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { useLandingColors } from "../../hooks/useLandingColors";

const FooterLink = ({ href, children }) => {
  const { mutedColor } = useLandingColors();
  return (
    <Link
      href={href}
      fontSize="sm"
      color={mutedColor}
      _hover={{ color: "blue.500", textDecoration: "none" }}
      transition="color 0.2s"
    >
      {children}
    </Link>
  );
};

export default function Footer() {
  const {
    cardBg: bg,
    borderDefault: borderColor,
    mutedColor,
    iconBg,
    headingColor,
    dimColor,
  } = useLandingColors();

  return (
    <Box
      as="footer"
      bg={bg}
      borderTop="1px"
      borderColor={borderColor}
      pt={{ base: 12, md: 20 }}
    >
      <Container maxW="7xl">
        <Grid
          templateColumns={{ base: "1fr", md: "1.5fr 1fr 1fr 1fr" }}
          gap={{ base: 10, md: 10 }}
          pb={12}
          borderBottom="1px"
          borderColor={borderColor}
        >
          <Box>
            <Link href="#inicio" display="inline-block" mb={4}>
              <Image src="/assets/full-logo.webp" alt="Infojass" h="64px" />
            </Link>
            <Text
              fontSize="sm"
              color={mutedColor}
              lineHeight="1.65"
              mb={5}
              maxW={{ base: "100%", md: "85%" }}
            >
              Soluciones informáticas profesionales para empresas en Sevilla y
              Andalucía.
            </Text>
            <Flex gap={2}>
              <Link
                href="tel:+34954583613"
                display="flex"
                alignItems="center"
                justifyContent="center"
                w={10}
                h={10}
                border="1px"
                borderColor={borderColor}
                rounded="md"
                color={mutedColor}
                _hover={{
                  bg: iconBg,
                  color: "blue.500",
                  borderColor: "blue.500",
                }}
                transition="all 0.2s"
              >
                <FiPhone />
              </Link>
              <Link
                href="mailto:info@infojass.com"
                display="flex"
                alignItems="center"
                justifyContent="center"
                w={10}
                h={10}
                border="1px"
                borderColor={borderColor}
                rounded="md"
                color={mutedColor}
                _hover={{
                  bg: iconBg,
                  color: "blue.500",
                  borderColor: "blue.500",
                }}
                transition="all 0.2s"
              >
                <FiMail />
              </Link>
            </Flex>
          </Box>

          <Box>
            <Heading
              as="h4"
              fontSize="sm"
              fontWeight="700"
              color={headingColor}
              letterSpacing="0.03em"
              mb={5}
            >
              Servicios
            </Heading>
            <Flex flexDir="column" gap={3}>
              <FooterLink href="#servicios">Mantenimiento IT</FooterLink>
              <FooterLink href="#servicios">Redes y comunicaciones</FooterLink>
              <FooterLink href="#servicios">
                Servidores y virtualización
              </FooterLink>
              <FooterLink href="#servicios">Microsoft 365</FooterLink>
              <FooterLink href="#servicios">Backup y recuperación</FooterLink>
              <FooterLink href="#servicios">Cámaras de vigilancia</FooterLink>
            </Flex>
          </Box>

          <Box>
            <Heading
              as="h4"
              fontSize="sm"
              fontWeight="700"
              color={headingColor}
              letterSpacing="0.03em"
              mb={5}
            >
              Empresa
            </Heading>
            <Flex flexDir="column" gap={3}>
              <FooterLink href="#clientes">Clientes</FooterLink>
              <FooterLink href="#nosotros">Quiénes somos</FooterLink>
              <FooterLink href="#sectores">Sectores</FooterLink>
              <FooterLink href="#contacto">Contacto</FooterLink>
              <FooterLink href="https://anydesk.com/es/downloads/thank-you?dv=win_exe">
                Soporte remoto
              </FooterLink>
            </Flex>
          </Box>

          <Box>
            <Heading
              as="h4"
              fontSize="sm"
              fontWeight="700"
              color={headingColor}
              letterSpacing="0.03em"
              mb={5}
            >
              Contacto
            </Heading>
            <Flex flexDir="column" gap={2}>
              <FooterLink href="mailto:info@infojass.com">
                info@infojass.com
              </FooterLink>
              <FooterLink href="tel:+34954583613">954 58 36 13</FooterLink>
            </Flex>
          </Box>
        </Grid>

        <Flex
          py={5}
          flexWrap="wrap"
          justifyContent="space-between"
          alignItems="center"
          gap={4}
        >
          <Text fontSize="xs" color={dimColor}>
            © {new Date().getFullYear()} Infojass — Todos los derechos
            reservados.
          </Text>
          <Flex gap={4}>
            <Link
              as={RouterLink}
              to="/aviso-legal"
              fontSize="sm"
              color={mutedColor}
              _hover={{ color: "blue.500" }}
            >
              Aviso Legal
            </Link>
            <Link
              as={RouterLink}
              to="/privacidad"
              fontSize="sm"
              color={mutedColor}
              _hover={{ color: "blue.500" }}
            >
              Privacidad
            </Link>
            <Link
              as={RouterLink}
              to="/cookies"
              fontSize="sm"
              color={mutedColor}
              _hover={{ color: "blue.500" }}
            >
              Cookies
            </Link>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
