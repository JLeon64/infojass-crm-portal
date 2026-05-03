import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  useToast,
  Spinner,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  useDisclosure,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  VStack,
  Flex,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Icon,
  HStack,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import {
  FiEdit,
  FiPlus,
  FiTrash2,
  FiCheck,
  FiX,
  FiClock,
  FiUsers,
  FiRefreshCw,
  FiLink,
  FiSearch,
} from "react-icons/fi";
import api from "../services/api";
import { useColors } from "../hooks/useColors";

// Combobox reutilizable de búsqueda de empresa
function EmpresaSearch({ empresas, selectedId, onSelect, onClear }) {
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(false);

  const {
    bgWhite: bg,
    hoverBg: hover,
    borderGray200: border,
    borderGray100: borderSm,
    textGray700: textMain,
    textGray500: textMute,
    bgBlue50: selBg,
    borderBlue100: selBor,
    textBlue700: selLabel,
    textBlue900: selText,
  } = useColors();

  // Cuando el padre limpia el ID, limpiamos también el texto
  useEffect(() => {
    if (!selectedId) setSearch("");
  }, [selectedId]);

  // Al montar con un ID ya asignado (modo edición), pre-rellenar el texto
  useEffect(() => {
    if (selectedId) {
      const emp = empresas.find((e) => e._id === selectedId);
      if (emp)
        setSearch(
          emp.referencia ? `${emp.referencia} — ${emp.nombre}` : emp.nombre,
        );
    }
    // Solo en el montaje inicial
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = empresas.filter(
    (e) =>
      e.nombre.toLowerCase().includes(search.toLowerCase()) ||
      (e.referencia &&
        e.referencia.toLowerCase().includes(search.toLowerCase())),
  );

  const handleSelect = (emp) => {
    onSelect(emp);
    setSearch(
      emp.referencia ? `${emp.referencia} — ${emp.nombre}` : emp.nombre,
    );
    setShow(false);
  };

  const handleClear = () => {
    onClear();
    setSearch("");
  };

  const selectedEmp = empresas.find((e) => e._id === selectedId);

  return (
    <Box position="relative">
      <InputGroup>
        <InputLeftElement pointerEvents="none">
          <Icon as={FiSearch} color="gray.400" />
        </InputLeftElement>
        <Input
          placeholder="Buscar por nombre o referencia (CLI...)..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setShow(true);
            if (!e.target.value) onClear();
          }}
          onFocus={() => setShow(true)}
          onBlur={() => setTimeout(() => setShow(false), 150)}
          pr={selectedId ? "2.5rem" : undefined}
        />
        {selectedId && (
          <Box
            position="absolute"
            right={3}
            top="50%"
            transform="translateY(-50%)"
            zIndex={1}
            cursor="pointer"
            color="gray.400"
            _hover={{ color: "gray.600" }}
            onClick={handleClear}
          >
            <Icon as={FiX} />
          </Box>
        )}
      </InputGroup>

      {show && (
        <Box
          position="absolute"
          zIndex={10}
          bg={bg}
          border="1px solid"
          borderColor={border}
          borderRadius="md"
          w="100%"
          maxH="200px"
          overflowY="auto"
          shadow="md"
          mt={1}
        >
          {filtered.length === 0 ? (
            <Box px={4} py={3}>
              <Text fontSize="sm" color={textMute}>
                Sin resultados
              </Text>
            </Box>
          ) : (
            filtered.map((emp) => (
              <Box
                key={emp._id}
                px={4}
                py={3}
                cursor="pointer"
                _hover={{ bg: hover }}
                borderBottom="1px solid"
                borderColor={borderSm}
                _last={{ borderBottom: "none" }}
                onMouseDown={() => handleSelect(emp)}
              >
                <HStack spacing={2}>
                  {emp.referencia && (
                    <Badge colorScheme="blue" fontSize="xs">
                      {emp.referencia}
                    </Badge>
                  )}
                  <Text fontSize="sm" fontWeight="medium" color={textMain}>
                    {emp.nombre}
                  </Text>
                </HStack>
              </Box>
            ))
          )}
        </Box>
      )}

      {selectedId && selectedEmp && (
        <Box
          mt={2}
          px={3}
          py={2}
          bg={selBg}
          borderRadius="md"
          border="1px solid"
          borderColor={selBor}
        >
          <Text fontSize="xs" color={selLabel} fontWeight="semibold">
            Empresa seleccionada
          </Text>
          <Text fontSize="sm" color={selText} fontWeight="medium">
            {selectedEmp.referencia
              ? `${selectedEmp.referencia} — ${selectedEmp.nombre}`
              : selectedEmp.nombre}
          </Text>
        </Box>
      )}
    </Box>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
function UserManagement() {
  // Estado
  const [users, setUsers] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingPending, setLoadingPending] = useState(true);
  const [loadingEmpresas, setLoadingEmpresas] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const toast = useToast();

  const {
    bgWhite,
    bgGray50,
    bgBlue50,
    bgOrange50,
    textGray700,
    textGray600,
    textGray500,
    textBlue900,
    textBlue700,
    textOrange700,
    borderGray100,
    borderBlue100,
  } = useColors();

  // Modal crear/editar usuario
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [modalMode, setModalMode] = useState("create");
  const [editingUserId, setEditingUserId] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [rol, setRol] = useState("PARTICULAR");
  const [selectedEmpresaId, setSelectedEmpresaId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modal aprobación
  const {
    isOpen: isApproveOpen,
    onOpen: onApproveOpen,
    onClose: onApproveClose,
  } = useDisclosure();
  const [approveTarget, setApproveTarget] = useState(null);
  const [approveRol, setApproveRol] = useState("PARTICULAR");
  const [approveEmpresaId, setApproveEmpresaId] = useState("");
  const [isResolving, setIsResolving] = useState(false);

  // Fetchers
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/users");
      setUsers(res.data.data);
    } catch {
      toast({ title: "Error cargando usuarios", status: "error" });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const fetchPending = useCallback(async () => {
    try {
      setLoadingPending(true);
      const res = await api.get("/api/users/pending");
      setPendingUsers(res.data.data);
    } catch {
      toast({
        title: "Error cargando solicitudes pendientes",
        status: "error",
      });
    } finally {
      setLoadingPending(false);
    }
  }, [toast]);

  const fetchEmpresas = useCallback(async () => {
    try {
      setLoadingEmpresas(true);
      const res = await api.get("/api/empresas");
      setEmpresas(res.data.data || []);
    } catch {
      // no crítico
    } finally {
      setLoadingEmpresas(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
    fetchPending();
    fetchEmpresas();
  }, [fetchUsers, fetchPending, fetchEmpresas]);

  // Sincronizar empresas
  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const res = await api.post("/api/empresas/sync");
      const { creados, actualizados, total } = res.data;
      toast({
        title: "Sincronización completada",
        description: `${total} clientes · ${creados} nuevos · ${actualizados} actualizados`,
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      fetchEmpresas();
    } catch (err) {
      toast({
        title: "Error al sincronizar",
        description:
          err.response?.data?.error || "No se pudo conectar con STEL Order",
        status: "error",
      });
    } finally {
      setIsSyncing(false);
    }
  };

  // CRUD usuarios
  const openCreateModal = () => {
    setModalMode("create");
    setEditingUserId(null);
    setEmail("");
    setPassword("");
    setName("");
    setRol("PARTICULAR");
    setSelectedEmpresaId("");
    onOpen();
  };

  const openEditModal = (user) => {
    setModalMode("edit");
    setEditingUserId(user._id);
    setName(user.name);
    setEmail(user.email);
    setRol(user.rol || "PARTICULAR");
    setPassword("");
    setSelectedEmpresaId(user.id_empresa?._id || "");
    onOpen();
  };

  const handleDelete = async () => {
    if (!window.confirm("¿Eliminar este usuario?")) return;
    try {
      await api.delete(`/api/users/${editingUserId}`);
      toast({ title: "Usuario eliminado", status: "success" });
      onClose();
      fetchUsers();
    } catch (err) {
      toast({
        title: "Error al eliminar",
        description: err.response?.data?.error,
        status: "error",
      });
    }
  };

  const rolNeedsEmpresa = (r) => r === "PARTICULAR" || r === "TRABAJADOR";

  const handleSave = async () => {
    if (!email || !name) {
      toast({ title: "Faltan datos obligatorios", status: "warning" });
      return;
    }
    if (modalMode === "create" && !password) {
      toast({
        title: "La contraseña es obligatoria para nuevos usuarios",
        status: "warning",
      });
      return;
    }
    if (rolNeedsEmpresa(rol) && !selectedEmpresaId) {
      toast({
        title: "La empresa es obligatoria para este rol",
        status: "warning",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { email, password, name, rol };
      payload.id_empresa = selectedEmpresaId || null;

      if (modalMode === "create") {
        await api.post("/api/users", payload);
        toast({ title: "Usuario creado", status: "success" });
      } else {
        await api.put(`/api/users/${editingUserId}`, payload);
        toast({ title: "Usuario actualizado", status: "success" });
      }
      onClose();
      fetchUsers();
    } catch (err) {
      toast({
        title: "Error al guardar el usuario",
        description: err.response?.data?.error || "Error desconocido",
        status: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Aprobación / Rechazo
  const openApproveModal = (user) => {
    setApproveTarget(user);
    setApproveRol(
      user.tipo_solicitado === "EMPRESA" ? "TRABAJADOR" : "PARTICULAR",
    );
    setApproveEmpresaId("");
    onApproveOpen();
  };

  const handleResolve = async (action) => {
    if (
      action === "APPROVE" &&
      rolNeedsEmpresa(approveRol) &&
      !approveEmpresaId
    ) {
      toast({
        title: "La empresa es obligatoria para este rol",
        status: "warning",
      });
      return;
    }
    setIsResolving(true);
    try {
      const payload = { action };
      if (action === "APPROVE") {
        payload.rol = approveRol;
        if (approveEmpresaId) payload.id_empresa = approveEmpresaId;
      }
      await api.put(`/api/users/${approveTarget._id}/resolve`, payload);
      toast({
        title:
          action === "APPROVE" ? "Solicitud aprobada" : "Solicitud rechazada",
        description: "Se ha enviado un email al usuario con la resolución.",
        status: action === "APPROVE" ? "success" : "warning",
      });
      onApproveClose();
      fetchPending();
      if (action === "APPROVE") fetchUsers();
    } catch (err) {
      toast({
        title: "Error al procesar",
        description: err.response?.data?.error,
        status: "error",
      });
    } finally {
      setIsResolving(false);
    }
  };

  const handleReject = async (user) => {
    if (!window.confirm(`¿Rechazar la solicitud de ${user.name}?`)) return;
    setIsResolving(true);
    try {
      await api.put(`/api/users/${user._id}/resolve`, { action: "REJECT" });
      toast({ title: "Solicitud rechazada", status: "warning" });
      fetchPending();
    } catch (err) {
      toast({
        title: "Error al rechazar",
        description: err.response?.data?.error,
        status: "error",
      });
    } finally {
      setIsResolving(false);
    }
  };

  // Render
  return (
    <Box>
      <Tabs colorScheme="blue" variant="soft-rounded">
        <TabList mb={4} gap={2} flexWrap="wrap">
          <Tab>
            <HStack spacing={2}>
              <Icon as={FiUsers} />
              <Text>Usuarios Activos</Text>
            </HStack>
          </Tab>
          <Tab>
            <HStack spacing={2}>
              <Icon as={FiClock} />
              <Text>Solicitudes Pendientes</Text>
              {pendingUsers.length > 0 && (
                <Badge colorScheme="orange" borderRadius="full" px={2}>
                  {pendingUsers.length}
                </Badge>
              )}
            </HStack>
          </Tab>
          <Tab>
            <HStack spacing={2}>
              <Icon as={FiLink} />
              <Text>Empresas</Text>
            </HStack>
          </Tab>
        </TabList>

        <TabPanels>
          {/* USUARIOS ACTIVOS */}
          <TabPanel p={0} pt={4}>
            <Button
              mb={4}
              colorScheme="blue"
              leftIcon={<FiPlus />}
              onClick={openCreateModal}
            >
              Crear Usuario
            </Button>
            {loading ? (
              <Spinner />
            ) : (
              <Box
                overflowX="auto"
                bg={bgWhite}
                borderRadius="lg"
                border="1px solid"
                borderColor={borderGray100}
                shadow="sm"
              >
                <Table variant="simple">
                  <Thead bg={bgGray50}>
                    <Tr>
                      <Th>Nombre</Th>
                      <Th>Email</Th>
                      <Th>Rol</Th>
                      <Th>Empresa</Th>
                      <Th>Acciones</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {[...users]
                      .sort((a, b) => a.name.localeCompare(b.name, "es"))
                      .map((u) => (
                        <Tr key={u._id}>
                          <Td fontWeight="bold" color={textGray700}>
                            {u.name}
                          </Td>
                          <Td color={textGray600}>{u.email}</Td>
                          <Td>
                            <Badge colorScheme="purple">{u.rol}</Badge>
                          </Td>
                          <Td color={textGray500} fontSize="sm">
                            {u.id_empresa?.referencia
                              ? `${u.id_empresa.referencia} — ${u.id_empresa.nombre}`
                              : u.id_empresa?.nombre || "—"}
                          </Td>
                          <Td>
                            <Button
                              size="sm"
                              leftIcon={<FiEdit />}
                              colorScheme="blue"
                              variant="ghost"
                              onClick={() => openEditModal(u)}
                            >
                              Modificar
                            </Button>
                          </Td>
                        </Tr>
                      ))}
                  </Tbody>
                </Table>
              </Box>
            )}
          </TabPanel>

          {/* SOLICITUDES PENDIENTES */}
          <TabPanel p={0} pt={4}>
            {loadingPending ? (
              <Spinner />
            ) : pendingUsers.length === 0 ? (
              <Alert status="info" borderRadius="lg">
                <AlertIcon />
                No hay solicitudes pendientes.
              </Alert>
            ) : (
              <Box
                overflowX="auto"
                bg={bgWhite}
                borderRadius="lg"
                border="1px solid"
                borderColor={borderGray100}
                shadow="sm"
              >
                <Table variant="simple">
                  <Thead bg={bgOrange50}>
                    <Tr>
                      <Th color={textOrange700}>Nombre</Th>
                      <Th color={textOrange700}>Email</Th>
                      <Th color={textOrange700}>Tipo</Th>
                      <Th color={textOrange700}>Fecha</Th>
                      <Th color={textOrange700}>Acciones</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {pendingUsers.map((u) => (
                      <Tr key={u._id}>
                        <Td fontWeight="bold" color={textGray700}>
                          {u.name}
                        </Td>
                        <Td color={textGray600}>{u.email}</Td>
                        <Td>
                          <Badge
                            colorScheme={
                              u.tipo_solicitado === "EMPRESA" ? "blue" : "cyan"
                            }
                          >
                            {u.tipo_solicitado}
                          </Badge>
                        </Td>
                        <Td color={textGray500} fontSize="sm">
                          {new Date(u.createdAt).toLocaleDateString("es-ES", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            timeZone: "Europe/Madrid",
                          })}
                        </Td>
                        <Td>
                          <HStack spacing={2}>
                            <Button
                              size="sm"
                              colorScheme="green"
                              leftIcon={<FiCheck />}
                              onClick={() => openApproveModal(u)}
                            >
                              Aprobar
                            </Button>
                            <Button
                              size="sm"
                              colorScheme="red"
                              variant="outline"
                              leftIcon={<FiX />}
                              onClick={() => handleReject(u)}
                              isLoading={isResolving}
                            >
                              Rechazar
                            </Button>
                          </HStack>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Box>
            )}
          </TabPanel>

          {/* EMPRESAS */}
          <TabPanel p={0} pt={4}>
            <Flex
              justify="space-between"
              align="center"
              mb={4}
              gap={4}
              wrap="wrap"
            >
              <Text fontSize="sm" color={textGray500}>
                Clientes de STEL Order disponibles en la plataforma. Sincroniza
                al añadir nuevos clientes en el ERP.
              </Text>
              <Button
                colorScheme="blue"
                leftIcon={<FiRefreshCw />}
                size="sm"
                onClick={handleSync}
                isLoading={isSyncing}
                loadingText="Sincronizando..."
              >
                Sincronizar con STEL Order
              </Button>
            </Flex>

            {loadingEmpresas ? (
              <Spinner />
            ) : empresas.length === 0 ? (
              <Alert status="info" borderRadius="lg">
                <AlertIcon />
                No hay empresas. Pulsa "Sincronizar con STEL Order" para
                importarlas.
              </Alert>
            ) : (
              <Box
                overflowX="auto"
                bg={bgWhite}
                borderRadius="lg"
                border="1px solid"
                borderColor={borderGray100}
                shadow="sm"
              >
                <Table variant="simple">
                  <Thead bg={bgBlue50}>
                    <Tr>
                      <Th color={textBlue700}>Referencia</Th>
                      <Th color={textBlue700}>Nombre / Razón Social</Th>
                      <Th color={textBlue700}>ID STEL</Th>
                      <Th color={textBlue700}>Acción</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {empresas.map((emp) => (
                      <Tr key={emp._id}>
                        <Td>
                          <Badge colorScheme="blue" fontSize="sm" px={2} py={1}>
                            {emp.referencia || "—"}
                          </Badge>
                        </Td>
                        <Td fontWeight="semibold" color={textGray700}>
                          {emp.nombre}
                        </Td>
                        <Td fontFamily="mono" fontSize="sm" color={textGray500}>
                          {emp.id_stelorder}
                        </Td>
                        <Td>
                          <Button
                            size="sm"
                            colorScheme="red"
                            variant="ghost"
                            leftIcon={<FiTrash2 />}
                            onClick={async () => {
                              if (
                                !window.confirm(
                                  `¿Eliminar "${emp.nombre}"? No se borra de STEL Order.`,
                                )
                              )
                                return;
                              try {
                                await api.delete(`/api/empresas/${emp._id}`);
                                toast({
                                  title: "Empresa eliminada",
                                  status: "success",
                                });
                                fetchEmpresas();
                              } catch {
                                toast({
                                  title: "Error al eliminar",
                                  status: "error",
                                });
                              }
                            }}
                          >
                            Eliminar
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Box>
            )}
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* MODAL CREAR / EDITAR USUARIO */}
      <Modal isOpen={isOpen} onClose={onClose} size="md">
        <ModalOverlay />
        <ModalContent bg={bgWhite}>
          <ModalHeader color={textGray700}>
            {modalMode === "create" ? "Nuevo Usuario" : "Modificar Usuario"}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel color={textGray600}>Nombre</FormLabel>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </FormControl>
              <FormControl isRequired>
                <FormLabel color={textGray600}>Email</FormLabel>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired={modalMode === "create"}>
                <FormLabel color={textGray600}>
                  Contraseña provisional
                </FormLabel>
                <Input
                  type="password"
                  placeholder={
                    modalMode === "edit"
                      ? "Déjalo en blanco para no cambiarla"
                      : ""
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel color={textGray600}>Rol</FormLabel>
                <Select
                  value={rol}
                  onChange={(e) => {
                    setRol(e.target.value);
                    if (!rolNeedsEmpresa(e.target.value))
                      setSelectedEmpresaId("");
                  }}
                >
                  <option value="PARTICULAR">PARTICULAR</option>
                  <option value="TRABAJADOR">TRABAJADOR</option>
                  <option value="TECNICO">TECNICO</option>
                  <option value="SUPERADMIN">SUPERADMIN</option>
                </Select>
              </FormControl>

              {/* Empresa — obligatoria para PARTICULAR/TRABAJADOR, opcional para roles técnicos */}
              <FormControl isRequired={rolNeedsEmpresa(rol)}>
                <FormLabel color={textGray600}>
                  Empresa
                  {!rolNeedsEmpresa(rol) && (
                    <Text
                      as="span"
                      fontWeight="normal"
                      fontSize="xs"
                      color={textGray500}
                    >
                      {" "}
                      (opcional)
                    </Text>
                  )}
                </FormLabel>
                <EmpresaSearch
                  key={`create-${isOpen}`}
                  empresas={empresas}
                  selectedId={selectedEmpresaId}
                  onSelect={(emp) => setSelectedEmpresaId(emp._id)}
                  onClear={() => setSelectedEmpresaId("")}
                />
              </FormControl>

              {modalMode === "edit" && (
                <Box
                  w="100%"
                  pt={4}
                  borderTop="1px dashed"
                  borderColor="red.200"
                >
                  <Button
                    w="full"
                    colorScheme="red"
                    variant="outline"
                    leftIcon={<FiTrash2 />}
                    onClick={handleDelete}
                  >
                    Eliminar Usuario
                  </Button>
                </Box>
              )}
            </VStack>
          </ModalBody>
          <ModalFooter>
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
              onClick={handleSave}
              isLoading={isSubmitting}
            >
              {modalMode === "create" ? "Crear" : "Guardar"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* MODAL APROBACIÓN */}
      <Modal isOpen={isApproveOpen} onClose={onApproveClose} isCentered>
        <ModalOverlay backdropFilter="blur(4px)" />
        <ModalContent borderRadius="xl" bg={bgWhite}>
          <ModalHeader borderBottom="1px solid" borderColor={borderGray100}>
            <Flex align="center" gap={2}>
              <Icon as={FiCheck} color="green.500" /> Aprobar Solicitud
            </Flex>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody py={6}>
            {approveTarget && (
              <VStack spacing={5} align="stretch">
                <Box
                  bg={bgBlue50}
                  p={4}
                  borderRadius="lg"
                  border="1px solid"
                  borderColor={borderBlue100}
                >
                  <Text fontSize="sm" color={textBlue700} fontWeight="semibold">
                    Solicitante
                  </Text>
                  <Text fontWeight="bold" color={textBlue900}>
                    {approveTarget.name}
                  </Text>
                  <Text fontSize="sm" color={textGray500}>
                    {approveTarget.email}
                  </Text>
                  <Badge
                    mt={1}
                    colorScheme={
                      approveTarget.tipo_solicitado === "EMPRESA"
                        ? "blue"
                        : "cyan"
                    }
                  >
                    {approveTarget.tipo_solicitado}
                  </Badge>
                </Box>

                <FormControl isRequired>
                  <FormLabel fontWeight="semibold" color={textGray700}>
                    Asignar Rol
                  </FormLabel>
                  <Select
                    value={approveRol}
                    onChange={(e) => {
                      setApproveRol(e.target.value);
                      if (!rolNeedsEmpresa(e.target.value))
                        setApproveEmpresaId("");
                    }}
                  >
                    <option value="PARTICULAR">PARTICULAR</option>
                    <option value="TRABAJADOR">TRABAJADOR</option>
                    <option value="TECNICO">TECNICO</option>
                    <option value="SUPERADMIN">SUPERADMIN</option>
                  </Select>
                </FormControl>

                {/* Empresa — obligatoria para PARTICULAR/TRABAJADOR, opcional para roles técnicos */}
                <FormControl isRequired={rolNeedsEmpresa(approveRol)}>
                  <FormLabel fontWeight="semibold" color={textGray700}>
                    Asignar Empresa
                    {!rolNeedsEmpresa(approveRol) && (
                      <Text
                        as="span"
                        fontWeight="normal"
                        fontSize="xs"
                        color={textGray500}
                      >
                        {" "}
                        (opcional)
                      </Text>
                    )}
                  </FormLabel>
                  <EmpresaSearch
                    key={`approve-${isApproveOpen}`}
                    empresas={empresas}
                    selectedId={approveEmpresaId}
                    onSelect={(emp) => setApproveEmpresaId(emp._id)}
                    onClear={() => setApproveEmpresaId("")}
                  />
                </FormControl>

                <Alert status="info" borderRadius="md" fontSize="sm">
                  <AlertIcon />
                  Se enviará un email de confirmación al usuario al aprobar.
                </Alert>
              </VStack>
            )}
          </ModalBody>
          <ModalFooter gap={3}>
            <Button
              variant="ghost"
              onClick={onApproveClose}
              disabled={isResolving}
            >
              Cancelar
            </Button>
            <Button
              colorScheme="green"
              leftIcon={<FiCheck />}
              onClick={() => handleResolve("APPROVE")}
              isLoading={isResolving}
              loadingText="Aprobando..."
            >
              Confirmar Aprobación
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default UserManagement;
