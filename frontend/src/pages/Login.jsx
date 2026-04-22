import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Heading,
  VStack,
  useToast,
  Text,
  Flex,
  Image,
  InputGroup,
  InputRightElement,
  IconButton,
  Icon,
} from "@chakra-ui/react";
import { FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const handleTogglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.post("/login", {
        email: email,
        password: password,
      });

      const token = response.data.token;
      localStorage.setItem("token", token);

      const userRole =
        response.data.usuario?.rol || response.data?.rol || "PARTICULAR";
      const userName =
        response.data.usuario?.name || response.data?.name || "Usuario";

      localStorage.setItem("userRole", userRole);
      localStorage.setItem("userName", userName);

      toast({
        title: "¡Bienvenido/a!",
        description: "Sesión iniciada correctamente.",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });

      navigate("/dashboard");
    } catch (error) {
      const errorMsg =
        error.response?.data?.error || "Error al conectar con el servidor";

      toast({
        title: "Fallo de Acceso",
        description: errorMsg,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex w="100vw" minH="100vh" bg="gray.50">
      {/* Botón flotante para volver atrás */}
      <IconButton
        as={Link}
        to="/"
        icon={<FiArrowLeft />}
        variant="solid"
        colorScheme="white"
        position="absolute"
        top={10}
        left={10}
        fontSize="2xl"
        borderRadius="full"
        _hover={{ bg: "blue.500", transform: "translateX(-4px)" }}
        transition="all 0.2s"
        zIndex="10"
        aria-label="Volver al inicio"
      />

      {/* MITAD IZQUIERDA - IMAGEN O PATRÓN */}
      <Box
        flex="1"
        display={{ base: "none", lg: "block" }}
        position="relative"
        bg="blue.600"
      >
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80"
          alt="Servicios IT"
          objectFit="cover"
          w="100%"
          h="100%"
          opacity={0.8}
        />
        <Box
          position="absolute"
          top="0"
          left="0"
          w="100%"
          h="100%"
          bgGradient="linear(to-br, blue.800, transparent)"
          opacity={0.7}
        />
        <Box position="absolute" bottom="20%" left="10%" maxW="400px">
          <Heading color="white" size="2xl" mb={4}>
            Infojass
          </Heading>
          <Text color="blue.100" fontSize="lg">
            Gestión eficiente y resolución rápida de tus incidencias informáticas.
          </Text>
        </Box>
      </Box>

      {/* MITAD DERECHA - FORMULARIO LOGIN */}
      <Box
        flex="1"
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={8}
      >
        <Box
          w="100%"
          maxW="md"
          bg="white"
          p={10}
          borderRadius="2xl"
          boxShadow="2xl"
          border="1px solid"
          borderColor="gray.100"
        >
          <VStack spacing={8} align="stretch">
            <Box textAlign="center">
              <Heading size="xl" color="blue.700" mb={2}>
                Bienvenido
              </Heading>
              <Text color="gray.500">Accede a tu cuenta de cliente</Text>
            </Box>

            <form onSubmit={handleSubmit}>
              <VStack spacing={5}>
                <FormControl isRequired>
                  <FormLabel fontWeight="600" color="gray.700">
                    E-Mail
                  </FormLabel>
                  <Input
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    bg="gray.50"
                    border="none"
                    _focus={{ bg: "white", ring: 2, ringColor: "blue.400" }}
                    py={6}
                    borderRadius="lg"
                  />
                </FormControl>

                <FormControl isRequired>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <FormLabel fontWeight="600" color="gray.700" mb={0}>
                      Contraseña
                    </FormLabel>
                    <Text as="a" href="#" fontSize="sm" color="blue.500" _hover={{ textDecoration: "underline" }}>
                      ¿Olvidaste tu contraseña?
                    </Text>
                  </Box>
                  <InputGroup>
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      bg="gray.50"
                      border="none"
                      _focus={{ bg: "white", ring: 2, ringColor: "blue.400" }}
                      py={6}
                      borderRadius="lg"
                    />
                    <InputRightElement h="100%">
                      <IconButton
                        variant="unstyled"
                        icon={<Icon as={showPassword ? FiEyeOff : FiEye} color="gray.500" />}
                        onClick={handleTogglePassword}
                        aria-label="Toggle password visibility"
                        _focus={{ outline: "none" }}
                      />
                    </InputRightElement>
                  </InputGroup>
                </FormControl>

                <Button
                  type="submit"
                  colorScheme="blue"
                  width="full"
                  size="lg"
                  py={7}
                  mt={4}
                  borderRadius="lg"
                  fontSize="md"
                  fontWeight="bold"
                  isLoading={isLoading}
                  boxShadow="0px 8px 15px rgba(66, 153, 225, 0.3)"
                  _hover={{ transform: "translateY(-2px)", boxShadow: "0px 12px 20px rgba(66, 153, 225, 0.4)" }}
                  transition="all 0.2s"
                >
                  Entrar al Portal
                </Button>

                {/* Developer Note */}
                <Box mt={4} width="100%" p={4} bg="blue.50" borderRadius="md" border="1px dashed" borderColor="blue.200">
                  <Text fontSize="xs" color="blue.700" textAlign="center" fontWeight="medium">
                    Datos de la plantilla:<br/>
                    <strong>Email:</strong> superadmin@infojass.net<br/>
                    <strong>Pass:</strong> password
                  </Text>
                </Box>
              </VStack>
            </form>
          </VStack>
        </Box>
      </Box>
    </Flex>
  );
}

export default Login;
