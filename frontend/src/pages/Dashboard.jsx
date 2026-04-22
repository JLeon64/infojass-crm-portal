import { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Spinner,
  useToast,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Textarea,
  Flex,
  Icon,
  Tooltip,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Input,
  Select,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import {
  FiPlus,
  FiLogOut,
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiInfo,
  FiSearch,
  FiPaperclip,
} from "react-icons/fi";
import api from "../services/api";
import UserManagement from "../components/UserManagement";

function Dashboard() {
  const navigate = useNavigate();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDetailOpen,
    onOpen: onDetailOpen,
    onClose: onDetailClose,
  } = useDisclosure();

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newDescription, setNewDescription] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);
  const [selectedIncident, setSelectedIncident] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterState, setFilterState] = useState("ALL");

  const userRole = localStorage.getItem("userRole") || "PARTICULAR";
  const userName = localStorage.getItem("userName") || "Usuario";
  const isTechnician =
    userRole === "SUPERADMIN" ||
    userRole === "TRABAJADOR" ||
    userRole === "TECNICO";
  const isSuperOrTecnico = userRole === "SUPERADMIN" || userRole === "TECNICO";

  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("NORMAL");
  const [editStatus, setEditStatus] = useState(895020);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        setLoading(true);
        // Usamos la API centralizada
        const response = await api.get("/api/incidents");

        setIncidents(response.data.data || []);
      } catch (error) {
        console.error("Error cargando incidencias: ", error);
        toast({
          title: "Error de conexión",
          description: "No se pudieron cargar las incidencias.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top-right",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, [navigate, toast, refreshCount]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const handleCreateIncident = async () => {
    if (!newDescription.trim()) {
      toast({
        title: "Descripción vacía",
        description: "Por favor, detalla tu problema antes de enviarlo.",
        status: "warning",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("description", newDescription);
      if (newImage) {
        formData.append("imagen", newImage);
      }

      await api.post("/api/incidents", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast({
        title: "¡Incidencia creada!",
        status: "success",
      });

      setNewDescription("");
      setNewImage(null);
      onClose();
      setRefreshCount((prev) => prev + 1);
    } catch {
      toast({
        title: "Error al crear",
        status: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRowClick = (incident) => {
    setSelectedIncident(incident);
    setEditDescription(incident.description || "");
    setEditPriority(incident.priority || "NORMAL");
    setEditStatus(incident.stateId);
    onDetailOpen();
  };

  const handleUpdateIncident = async () => {
    setIsUpdating(true);
    try {
      const payload = {
        description: editDescription,
      };
      if (isSuperOrTecnico) {
        payload.priority = editPriority;
        payload.stateId = Number(editStatus);
      }

      await api.put(
        `/api/incidents/${selectedIncident._id}`,
        payload,
      );
      toast({ title: "Incidencia actualizada", status: "success" });
      onDetailClose();
      setRefreshCount((prev) => prev + 1);
    } catch {
      toast({
        title: "Error al actualizar",
        description: "Inténtalo de nuevo",
        status: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredIncidents = incidents.filter((inc) => {
    const matchSearch =
      inc.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inc.description &&
        inc.description.toLowerCase().includes(searchTerm.toLowerCase()));

    let matchStatus = true;
    if (filterState === "RESOLVED") matchStatus = inc.stateId === 895000;
    if (filterState === "PENDING") matchStatus = inc.stateId !== 895000;

    return matchSearch && matchStatus;
  });

  const renderStatusBadge = (stateId) => {
    if (stateId === 895000)
      return (
        <Badge
          colorScheme="green"
          px={3}
          py={1}
          borderRadius="full"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <Icon as={FiCheckCircle} /> Resuelta
        </Badge>
      );
    if (stateId === 895020)
      return (
        <Badge
          colorScheme="orange"
          px={3}
          py={1}
          borderRadius="full"
          display="flex"
          alignItems="center"
          gap={1}
        >
          <Icon as={FiClock} /> Pendiente
        </Badge>
      );
    return (
      <Badge
        colorScheme="gray"
        px={3}
        py={1}
        borderRadius="full"
        display="flex"
        alignItems="center"
        gap={1}
      >
        <Icon as={FiInfo} /> Desconocido
      </Badge>
    );
  };

  const renderPriorityBadge = (priority) => {
    const isHigh = priority === "HIGH" || priority === "ALTA";
    return (
      <Badge
        colorScheme={isHigh ? "red" : "blue"}
        variant={isHigh ? "solid" : "subtle"}
        px={2}
        py={0.5}
        borderRadius="md"
      >
        {priority}
      </Badge>
    );
  };

  const renderIncidentsContent = () => (
    <>
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        direction={{ base: "column", sm: "row" }}
        gap={4}
      >
        <Heading
          size="md"
          color="gray.700"
          display="flex"
          alignItems="center"
          gap={2}
        >
          <Icon as={FiFileText} color="blue.500" />
          {isTechnician ? "Gestión de Tickets" : "Mis Tickets de Soporte"}
        </Heading>

        <Button
          colorScheme="blue"
          size="md"
          onClick={onOpen}
          leftIcon={<FiPlus />}
          boxShadow="0 4px 10px rgba(66, 153, 225, 0.4)"
          _hover={{ transform: "translateY(-2px)" }}
          transition="all 0.2s"
        >
          Nueva Incidencia
        </Button>
      </Flex>

      {/* FILTROS Y BUSQUEDA */}
      <Flex gap={4} mb={6} direction={{ base: "column", md: "row" }}>
        <InputGroup flex={1}>
          <InputLeftElement pointerEvents="none">
            <Icon as={FiSearch} color="gray.400" />
          </InputLeftElement>
          <Input
            placeholder="Buscar por referencia o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            bg="white"
          />
        </InputGroup>
        <Select
          w={{ base: "full", md: "250px" }}
          value={filterState}
          onChange={(e) => setFilterState(e.target.value)}
          bg="white"
        >
          <option value="ALL">Todos los Estados</option>
          <option value="PENDING">Pendientes</option>
          <option value="RESOLVED">Resueltas</option>
        </Select>
      </Flex>

      {loading ? (
        <VStack py={20} spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text color="gray.500" fontWeight="medium">
            Sincronizando con STEL Order...
          </Text>
        </VStack>
      ) : filteredIncidents?.length === 0 ? (
        <VStack
          py={20}
          spacing={4}
          bg="gray.50"
          borderRadius="xl"
          border="1px dashed"
          borderColor="gray.300"
        >
          <Icon as={FiCheckCircle} boxSize={12} color="green.400" />
          <Text
            textAlign="center"
            color="gray.600"
            fontSize="lg"
            fontWeight="medium"
          >
            No se encontraron incidencias
          </Text>
        </VStack>
      ) : (
        <Box overflowX="auto">
          <Table variant="simple" size={{ base: "sm", md: "md" }}>
            <Thead bg="gray.50">
              <Tr>
                <Th py={4} color="gray.600">
                  Referencia
                </Th>
                {isSuperOrTecnico && (
                  <Th py={4} color="gray.600">
                    Originario
                  </Th>
                )}
                <Th py={4} color="gray.600">
                  Descripción
                </Th>
                {isSuperOrTecnico && (
                  <Th py={4} color="gray.600">
                    Prioridad
                  </Th>
                )}
                <Th py={4} color="gray.600">
                  Estado
                </Th>
                <Th py={4} color="gray.600">
                  Fecha de creación
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredIncidents.map((inc) => (
                <Tr
                  key={inc._id}
                  _hover={{ bg: "blue.50" }}
                  cursor="pointer"
                  onClick={() => handleRowClick(inc)}
                  transition="background-color 0.15s"
                >
                  <Td fontWeight="bold" color="blue.700">
                    {inc.reference}
                  </Td>
                  {isSuperOrTecnico && (
                    <Td color="gray.600" fontSize="sm" fontWeight="semibold">
                      {inc.creatorString}
                    </Td>
                  )}
                  <Td color="gray.600">
                    <Tooltip label={inc.description} placement="top" hasArrow>
                      <Text noOfLines={1} maxW="250px">
                        {inc.description || "Sin descripción"}
                      </Text>
                    </Tooltip>
                  </Td>
                  {isSuperOrTecnico && (
                    <Td>{renderPriorityBadge(inc.priority)}</Td>
                  )}
                  <Td>{renderStatusBadge(inc.stateId)}</Td>
                  <Td color="gray.500" fontSize="sm">
                    {new Date(inc.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      )}
    </>
  );

  return (
    <Box p={{ base: 4, md: 8 }} bg="gray.50" minH="100vh">
      <VStack spacing={8} align="stretch" maxW="1200px" mx="auto">
        {/* Header del Dashboard */}
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "flex-start", md: "center" }}
          bg="white"
          p={6}
          borderRadius="2xl"
          shadow="sm"
          border="1px solid"
          borderColor="gray.100"
          gap={4}
        >
          <Box>
            <Heading color="blue.800" size="xl" letterSpacing="tight">
              {isTechnician ? "Portal SAT" : "Portal de Cliente"}
            </Heading>
            <HStack mt={2}>
              <Text color="gray.500" fontSize="lg">
                Hola,{" "}
                <Text as="span" fontWeight="bold" color="blue.600">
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
          </Box>
          <Button
            colorScheme="gray"
            variant="outline"
            onClick={handleLogout}
            leftIcon={<FiLogOut />}
            _hover={{ bg: "red.50", color: "red.500", borderColor: "red.200" }}
          >
            Cerrar Sesión
          </Button>
        </Flex>

        {/* Contenedor Principal */}
        <Box
          bg="white"
          p={{ base: 4, md: 8 }}
          borderRadius="2xl"
          shadow="md"
          border="1px solid"
          borderColor="gray.100"
        >
          {userRole === "SUPERADMIN" ? (
            <Tabs colorScheme="blue" variant="enclosed">
              <TabList mb={4}>
                <Tab>
                  <Icon as={FiFileText} mr={2} /> Incidencias
                </Tab>
                <Tab>
                  <Icon as={FiCheckCircle} mr={2} /> Gestión de Usuarios
                </Tab>
              </TabList>
              <TabPanels>
                <TabPanel p={0} pt={4}>
                  {renderIncidentsContent()}
                </TabPanel>
                <TabPanel p={0} pt={4}>
                  <UserManagement />
                </TabPanel>
              </TabPanels>
            </Tabs>
          ) : (
            renderIncidentsContent()
          )}
        </Box>
      </VStack>

      {/* CREAR NUEVA INCIDENCIA */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
        <ModalOverlay backdropFilter="blur(4px)" />
        <ModalContent borderRadius="xl" overflow="hidden">
          <ModalHeader bg="blue.600" color="white" pb={4}>
            Crear Nuevo Ticket de Soporte
          </ModalHeader>
          <ModalCloseButton color="white" top={4} />

          <ModalBody py={6}>
            <Text mb={4} color="gray.600">
              Por favor, descríbenos detalladamente el problema para que nuestro
              equipo técnico pueda ayudarte de manera eficiente.
            </Text>
            <Textarea
              placeholder="Ej: Mi ordenador portatil modelo Inspiron no enciende desde la última actualización de Windows..."
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={6}
              bg="gray.50"
              focusBorderColor="blue.400"
              borderRadius="md"
            />

            <Box
              mt={4}
              border="1px dashed"
              borderColor="gray.300"
              borderRadius="md"
              p={4}
              bg="white"
            >
              <Text
                fontSize="sm"
                fontWeight="medium"
                color="gray.600"
                mb={2}
                display="flex"
                alignItems="center"
                gap={2}
              >
                <Icon as={FiPaperclip} /> Adjuntar Imagen (Opcional)
              </Text>
              <Input
                type="file"
                accept="image/*"
                p={1}
                variant="unstyled"
                onChange={(e) => setNewImage(e.target.files[0])}
              />
              {newImage && (
                <Text fontSize="xs" color="blue.500" mt={1}>
                  Archivo: {newImage.name}
                </Text>
              )}
            </Box>
          </ModalBody>

          <ModalFooter
            bg="gray.50"
            borderTop="1px solid"
            borderColor="gray.100"
          >
            <Button
              variant="ghost"
              mr={3}
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button
              colorScheme="blue"
              onClick={handleCreateIncident}
              isLoading={isSubmitting}
              loadingText="Enviando..."
            >
              Enviar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* DETALLES DE LA INCIDENCIA */}
      <Modal
        isOpen={isDetailOpen}
        onClose={onDetailClose}
        size="xl"
        isCentered
        scrollBehavior="inside"
      >
        <ModalOverlay backdropFilter="blur(4px)" />
        <ModalContent borderRadius="xl">
          <ModalHeader borderBottom="1px solid" borderColor="gray.100" pb={4}>
            <Flex align="center" gap={3}>
              Detalle del Ticket
              {selectedIncident && (
                <Badge
                  colorScheme={
                    selectedIncident.priority === "HIGH" ? "red" : "blue"
                  }
                  variant="solid"
                  px={2}
                  borderRadius="md"
                >
                  {selectedIncident.reference}
                </Badge>
              )}
            </Flex>
          </ModalHeader>
          <ModalCloseButton />

          <ModalBody py={6}>
            {selectedIncident && (
              <VStack align="stretch" spacing={6}>
                {isSuperOrTecnico && (
                  <Box
                    bg="blue.50"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="blue.100"
                  >
                    <Text
                      fontWeight="bold"
                      color="blue.700"
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="wider"
                    >
                      Autor Originario (Local)
                    </Text>
                    <Text mt={1} color="blue.900" fontWeight="medium">
                      {selectedIncident.creatorString}
                    </Text>
                  </Box>
                )}
                <Flex
                  gap={4}
                  bg="gray.50"
                  p={4}
                  borderRadius="lg"
                  border="1px solid"
                  borderColor="gray.100"
                >
                  <Box flex="1">
                    <Text
                      fontWeight="bold"
                      color="gray.500"
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="wider"
                      mb={1}
                    >
                      Estado Actual
                    </Text>
                    {renderStatusBadge(selectedIncident.stateId)}
                  </Box>

                  <Box flex="1">
                    <Text
                      fontWeight="bold"
                      color="gray.500"
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="wider"
                      mb={1}
                    >
                      Fecha de Creación
                    </Text>
                    <Text fontWeight="medium" color="gray.800">
                      {new Date(selectedIncident.createdAt).toLocaleString()}
                    </Text>
                  </Box>
                </Flex>

                <Box
                  bg="white"
                  p={5}
                  borderRadius="lg"
                  border="1px solid"
                  borderColor="gray.200"
                  shadow="sm"
                >
                  <Text
                    fontWeight="bold"
                    color="gray.500"
                    fontSize="xs"
                    textTransform="uppercase"
                    letterSpacing="wider"
                    mb={2}
                  >
                    Descripción del Problema reportado
                  </Text>
                  {selectedIncident.stateId !== 895000 ? (
                    <Textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      minH="150px"
                      focusBorderColor="blue.400"
                    />
                  ) : (
                    <Text
                      mt={1}
                      whiteSpace="pre-wrap"
                      color="gray.700"
                      lineHeight="tall"
                    >
                      {selectedIncident.description}
                    </Text>
                  )}
                </Box>

                {isSuperOrTecnico && selectedIncident.stateId !== 895000 && (
                  <Flex gap={4}>
                    <Box flex="1">
                      <Text
                        fontWeight="bold"
                        color="gray.500"
                        fontSize="xs"
                        textTransform="uppercase"
                        letterSpacing="wider"
                        mb={2}
                      >
                        Prioridad
                      </Text>
                      <Select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                      >
                        <option value="LOW">Baja</option>
                        <option value="NORMAL">Normal</option>
                        <option value="HIGH">Alta</option>
                      </Select>
                    </Box>
                    <Box flex="1">
                      <Text
                        fontWeight="bold"
                        color="gray.500"
                        fontSize="xs"
                        textTransform="uppercase"
                        letterSpacing="wider"
                        mb={2}
                      >
                        Estado
                      </Text>
                      <Select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                      >
                        <option value="895020">Pendiente</option>
                        <option value="895000">Resuelta</option>
                      </Select>
                    </Box>
                  </Flex>
                )}

                {selectedIncident.closedAt && (
                  <Box>
                    <Text
                      fontWeight="bold"
                      color="green.600"
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="wider"
                    >
                      Fecha de Resolución
                    </Text>
                    <Text color="green.700" fontWeight="medium">
                      {new Date(selectedIncident.closedAt).toLocaleString()}
                    </Text>
                  </Box>
                )}

                {/* Si la incidencia incluye una resolución técnica */}
                {selectedIncident.resolution && (
                  <Box
                    bg="green.50"
                    p={5}
                    borderRadius="lg"
                    borderLeft="4px solid"
                    borderColor="green.400"
                  >
                    <Text
                      fontWeight="bold"
                      color="green.700"
                      fontSize="xs"
                      textTransform="uppercase"
                      letterSpacing="wider"
                    >
                      Resolución del Técnico
                    </Text>
                    <Text
                      mt={2}
                      whiteSpace="pre-wrap"
                      color="green.900"
                      lineHeight="tall"
                    >
                      {selectedIncident.resolution}
                    </Text>
                  </Box>
                )}
              </VStack>
            )}
          </ModalBody>

          <ModalFooter
            borderTop="1px solid"
            borderColor="gray.100"
            display="flex"
            justifyContent="space-between"
          >
            <Button colorScheme="gray" variant="ghost" onClick={onDetailClose}>
              Cerrar Detalles
            </Button>
            {selectedIncident?.stateId !== 895000 && (
              <Button
                colorScheme="blue"
                onClick={handleUpdateIncident}
                isLoading={isUpdating}
              >
                Guardar Cambios
              </Button>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default Dashboard;
