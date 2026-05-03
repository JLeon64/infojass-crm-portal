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
  Select,
  Divider,
  HStack,
  Alert,
  AlertIcon,
  useColorMode,
} from "@chakra-ui/react";
import { useColors } from "../hooks/useColors";
import {
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiUserPlus,
  FiLogIn,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import api from "../services/api";

function Login() {
  const [view, setView] = useState("login"); // "login" | "register"

  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [loginError, setLoginError] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPasswordConfirm, setRegPasswordConfirm] = useState("");
  const [regTipo, setRegTipo] = useState("PARTICULAR");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const toast = useToast();

  const {
    bgWhite,
    bgGray50,
    bgBlue50,
    textGray700,
    textGray500,
    textGray400,
    textBlue700,
    borderGray100,
    borderBlue100,
    hoverBg,
  } = useColors();

  const navigate = useNavigate();
  const { colorMode, toggleColorMode } = useColorMode();

  const handleTogglePassword = () => setShowPassword(!showPassword);

  const switchView = (newView) => {
    setView(newView);
    setLoginError("");
    // Reset forms
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setRegName("");
    setRegEmail("");
    setRegPassword("");
    setRegPasswordConfirm("");
    setRegTipo("PARTICULAR");
    setShowRegPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setIsLoading(true);
    try {
      const response = await api.post("/login", { email, password });

      const token = response.data.token;
      localStorage.setItem("token", token);

      const userRole = response.data.usuario?.rol || "PARTICULAR";
      const userName = response.data.usuario?.name || "Usuario";
      const empresa = response.data.usuario?.empresa;

      localStorage.setItem("userRole", userRole);
      localStorage.setItem("userName", userName);
      if (empresa?.nombre) {
        localStorage.setItem(
          "userEmpresa",
          empresa.referencia
            ? `${empresa.referencia} — ${empresa.nombre}`
            : empresa.nombre,
        );
      } else {
        localStorage.removeItem("userEmpresa");
      }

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
      setLoginError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (regPassword !== regPasswordConfirm) {
      toast({
        title: "Las contraseñas no coinciden",
        status: "warning",
        position: "top-right",
      });
      return;
    }
    if (regPassword.length < 8) {
      toast({
        title: "La contraseña debe tener al menos 8 caracteres",
        status: "warning",
        position: "top-right",
      });
      return;
    }

    setIsRegistering(true);
    try {
      await api.post("/register", {
        email: regEmail.trim().toLowerCase(),
        password: regPassword,
        name: regName.trim(),
        tipo_solicitado: regTipo,
      });

      toast({
        title: "¡Solicitud enviada!",
        description:
          "Tu cuenta quedará activa una vez que el administrador la apruebe. Recibirás un email con la resolución.",
        status: "success",
        duration: 8000,
        isClosable: true,
        position: "top-right",
      });

      switchView("login");
    } catch (error) {
      const errorMsg =
        error.response?.data?.error || "Error al enviar la solicitud";
      toast({
        title: "Error en el registro",
        description: errorMsg,
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top-right",
      });
    } finally {
      setIsRegistering(false);
    }
  };

  const loginForm = (
    <form onSubmit={handleSubmit}>
      <VStack spacing={5}>
        <FormControl isRequired>
          <FormLabel fontWeight="600" color={textGray700}>
            E-Mail
          </FormLabel>
          <Input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            bg={bgGray50}
            border="none"
            _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
            py={6}
            borderRadius="lg"
          />
        </FormControl>

        <FormControl isRequired>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <FormLabel fontWeight="600" color={textGray700} mb={0}>
              Contraseña
            </FormLabel>
          </Box>
          <InputGroup>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              bg={bgGray50}
              border="none"
              _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
              py={6}
              borderRadius="lg"
            />
            <InputRightElement h="100%">
              <IconButton
                variant="unstyled"
                icon={
                  <Icon
                    as={showPassword ? FiEyeOff : FiEye}
                    color={textGray500}
                  />
                }
                onClick={handleTogglePassword}
                aria-label="Toggle password visibility"
                _focus={{ outline: "none" }}
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>

        {loginError && (
          <Alert status="error" borderRadius="lg" fontSize="sm">
            <AlertIcon />
            {loginError}
          </Alert>
        )}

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
          loadingText="Accediendo..."
          leftIcon={<FiLogIn />}
          boxShadow="0px 8px 15px rgba(66, 153, 225, 0.3)"
          _hover={{
            transform: "translateY(-2px)",
            boxShadow: "0px 12px 20px rgba(66, 153, 225, 0.4)",
          }}
          transition="all 0.2s"
        >
          Entrar al Portal
        </Button>

        <HStack w="full" align="center">
          <Divider />
          <Text fontSize="sm" color={textGray400} whiteSpace="nowrap">
            ¿Eres nuevo?
          </Text>
          <Divider />
        </HStack>

        <Button
          variant="outline"
          colorScheme="blue"
          width="full"
          size="md"
          borderRadius="lg"
          leftIcon={<FiUserPlus />}
          onClick={() => switchView("register")}
          _hover={{ bg: hoverBg }}
        >
          Crear Cuenta
        </Button>
      </VStack>
    </form>
  );

  const registerForm = (
    <form onSubmit={handleRegister}>
      <VStack spacing={4}>
        <FormControl isRequired>
          <FormLabel fontWeight="600" color={textGray700}>
            Nombre completo
          </FormLabel>
          <Input
            placeholder="Juan García López"
            value={regName}
            onChange={(e) => setRegName(e.target.value)}
            bg={bgGray50}
            border="none"
            _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
            py={6}
            borderRadius="lg"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600" color={textGray700}>
            E-Mail
          </FormLabel>
          <Input
            type="email"
            placeholder="tu@email.com"
            value={regEmail}
            onChange={(e) => setRegEmail(e.target.value)}
            bg={bgGray50}
            border="none"
            _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
            py={6}
            borderRadius="lg"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600" color={textGray700}>
            Tipo de cuenta
          </FormLabel>
          <Select
            value={regTipo}
            onChange={(e) => setRegTipo(e.target.value)}
            bg={bgGray50}
            border="none"
            _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
            h="12"
            borderRadius="lg"
          >
            <option value="PARTICULAR">Particular</option>
            <option value="EMPRESA">Empresa</option>
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600" color={textGray700}>
            Contraseña
          </FormLabel>
          <InputGroup>
            <Input
              type={showRegPassword ? "text" : "password"}
              placeholder="Mínimo 8 caracteres"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              bg={bgGray50}
              border="none"
              _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
              py={6}
              borderRadius="lg"
            />
            <InputRightElement h="100%">
              <IconButton
                variant="unstyled"
                icon={
                  <Icon
                    as={showRegPassword ? FiEyeOff : FiEye}
                    color={textGray500}
                  />
                }
                onClick={() => setShowRegPassword(!showRegPassword)}
                aria-label="Toggle password visibility"
                _focus={{ outline: "none" }}
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600" color={textGray700}>
            Confirmar Contraseña
          </FormLabel>
          <Input
            type="password"
            placeholder="Repite la contraseña"
            value={regPasswordConfirm}
            onChange={(e) => setRegPasswordConfirm(e.target.value)}
            bg={bgGray50}
            border="none"
            _focus={{ bg: bgWhite, ring: 2, ringColor: "blue.400" }}
            py={6}
            borderRadius="lg"
          />
        </FormControl>

        <Box
          w="full"
          p={3}
          bg={bgBlue50}
          borderRadius="md"
          border="1px solid"
          borderColor={borderBlue100}
        >
          <Text fontSize="xs" color={textBlue700} textAlign="center">
            Tu solicitud quedará <strong>pendiente de aprobación</strong> por el
            administrador. Recibirás un email cuando sea revisada.
          </Text>
        </Box>

        <Button
          type="submit"
          colorScheme="blue"
          width="full"
          size="lg"
          py={7}
          mt={2}
          borderRadius="lg"
          fontSize="md"
          fontWeight="bold"
          isLoading={isRegistering}
          loadingText="Enviando solicitud..."
          leftIcon={<FiUserPlus />}
          boxShadow="0px 8px 15px rgba(66, 153, 225, 0.3)"
          _hover={{
            transform: "translateY(-2px)",
            boxShadow: "0px 12px 20px rgba(66, 153, 225, 0.4)",
          }}
          transition="all 0.2s"
        >
          Enviar Solicitud
        </Button>

        <Button
          variant="ghost"
          colorScheme="gray"
          width="full"
          onClick={() => switchView("login")}
          leftIcon={<FiArrowLeft />}
        >
          Volver al inicio de sesión
        </Button>
      </VStack>
    </form>
  );

  return (
    <Flex w="100vw" minH="100vh" bg={bgGray50}>
      {/* Botón flotante para volver atrás */}
      <IconButton
        as={Link}
        to="/"
        icon={<FiArrowLeft />}
        variant="solid"
        bg={{ base: bgWhite, lg: "whiteAlpha.300" }}
        color={{ base: "blue.600", lg: "white" }}
        boxShadow={{ base: "md", lg: "none" }}
        position="absolute"
        top={{ base: 4, lg: 10 }}
        left={{ base: 4, lg: 10 }}
        fontSize="2xl"
        borderRadius="full"
        _hover={{
          bg: "blue.500",
          color: "white",
          transform: "translateX(-4px)",
        }}
        transition="all 0.2s"
        zIndex="10"
        aria-label="Volver al inicio"
      />

      {/* Botón flotante para cambiar tema */}
      <IconButton
        icon={colorMode === "dark" ? <FiSun /> : <FiMoon />}
        variant="solid"
        bg={{ base: bgWhite, lg: "whiteAlpha.300" }}
        color={{ base: "blue.600", lg: "white" }}
        boxShadow={{ base: "md", lg: "none" }}
        position="absolute"
        top={{ base: 4, lg: 10 }}
        right={{ base: 4, lg: 10 }}
        fontSize="xl"
        borderRadius="full"
        _hover={{ bg: "blue.500", color: "white" }}
        transition="all 0.2s"
        zIndex="10"
        aria-label="Alternar tema"
        onClick={toggleColorMode}
      />

      {/* MITAD IZQUIERDA */}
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
            Gestión eficiente y resolución rápida de tus incidencias
            informáticas.
          </Text>
        </Box>
      </Box>

      {/* FORMULARIO */}
      <Box
        flex="1"
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={8}
        overflowY="auto"
      >
        <Box
          w="100%"
          maxW="md"
          bg={bgWhite}
          p={10}
          borderRadius="2xl"
          boxShadow="2xl"
          border="1px solid"
          borderColor={borderGray100}
          my={8}
        >
          <VStack spacing={8} align="stretch">
            <Box textAlign="center">
              <Heading size="xl" color={textBlue700} mb={2}>
                {view === "login" ? "Bienvenido" : "Crear Cuenta"}
              </Heading>
              <Text color={textGray500}>
                {view === "login"
                  ? "Accede a tu cuenta de cliente"
                  : "Solicita acceso al portal de clientes"}
              </Text>
            </Box>

            {view === "login" ? loginForm : registerForm}
          </VStack>
        </Box>
      </Box>
    </Flex>
  );
}

export default Login;
