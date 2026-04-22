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
  IconButton,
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
  Select,
  VStack,
  Flex,
} from "@chakra-ui/react";
import { FiEdit, FiPlus, FiTrash2 } from "react-icons/fi";
import api from "../services/api";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Tipo de modal
  const [modalMode, setModalMode] = useState("create");
  const [editingUserId, setEditingUserId] = useState(null);

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [rol, setRol] = useState("PARTICULAR");
  const [id_stelorder, setIdStelorder] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const openCreateModal = () => {
    setModalMode("create");
    setEditingUserId(null);
    setEmail("");
    setPassword("");
    setName("");
    setRol("PARTICULAR");
    setIdStelorder("");
    onOpen();
  };

  const openEditModal = (user) => {
    setModalMode("edit");
    setEditingUserId(user._id);
    setName(user.name);
    setEmail(user.email);
    setRol(user.rol);
    setIdStelorder(user.id_stelorder || "");
    setPassword(""); // Vacio sino se modifica
    onOpen();
  };

  const handleDelete = async () => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este usuario?"))
      return;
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

  const handleSave = async () => {
    if (!email || !name) {
      toast({ title: "Faltan datos", status: "warning" });
      return;
    }
    if (modalMode === "create" && !password) {
      toast({
        title: "La contraseña es obligatoria para nuevos usuarios",
        status: "warning",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payloadData = { email, password, name, rol };
      if (rol === "PARTICULAR" && id_stelorder) {
        payloadData.id_stelorder = Number(id_stelorder);
      }
      if (modalMode === "create") {
        await api.post("/api/users", payloadData);
        toast({ title: "Usuario creado", status: "success" });
      } else {
        await api.put(`/api/users/${editingUserId}`, payloadData);
        toast({ title: "Usuario actualizado", status: "success" });
      }
      onClose();
      fetchUsers();
    } catch {
      toast({ title: "Error al guardar el usuario", status: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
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
          bg="white"
          borderRadius="lg"
          border="1px solid"
          borderColor="gray.100"
          shadow="sm"
        >
          <Table variant="simple">
            <Thead bg="gray.50">
              <Tr>
                <Th>Nombre</Th>
                <Th>Email</Th>
                <Th>Rol</Th>
                <Th>Acciones</Th>
              </Tr>
            </Thead>
            <Tbody>
              {users.map((u) => (
                <Tr key={u._id}>
                  <Td fontWeight="bold">{u.name}</Td>
                  <Td>{u.email}</Td>
                  <Td>
                    <Badge colorScheme="purple">{u.rol}</Badge>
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

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {modalMode === "create" ? "Nuevo Usuario" : "Modificar Usuario"}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Nombre Físico</FormLabel>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired={modalMode === "create"}>
                <FormLabel>Contraseña provisional</FormLabel>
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
                <FormLabel>Rol</FormLabel>
                <Select value={rol} onChange={(e) => setRol(e.target.value)}>
                  <option value="PARTICULAR">PARTICULAR</option>
                  <option value="TRABAJADOR">TRABAJADOR</option>
                  <option value="TECNICO">TECNICO</option>
                  <option value="SUPERADMIN">SUPERADMIN</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel>
                  ID STEL Order (Requerido para tickets reales si es Particular)
                </FormLabel>
                <Input
                  type="number"
                  value={id_stelorder}
                  onChange={(e) => setIdStelorder(e.target.value)}
                  placeholder="Ej: 123456"
                />
              </FormControl>

              {modalMode === "edit" && (
                <Box
                  w="100%"
                  mt={4}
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
    </Box>
  );
}

export default UserManagement;
