import { useState, useRef } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  Textarea,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  Box,
  Text,
  Icon,
  useToast,
} from "@chakra-ui/react";
import { FiSearch, FiX, FiPaperclip } from "react-icons/fi";
import api from "../../services/api";
import { useColors } from "../../hooks/useColors";

export function NewIncidentModal({
  isOpen,
  onClose,
  isSuperOrTecnico,
  assignableClients,
  onSuccess,
}) {
  const toast = useToast();

  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [clientSearch, setClientSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const searchRef = useRef(null);

  const {
    bgWhite,
    bgGray50,
    bgBlue50,
    bgBlue600,
    textGray400,
    textGray500,
    textGray600,
    textBlue700,
    textBlue900,
    borderGray100,
    borderGray200,
    borderGray300,
    borderBlue100,
    hoverBg,
  } = useColors();

  const filteredClients = assignableClients.filter(
    (c) =>
      c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(clientSearch.toLowerCase()) ||
      (c.empresa &&
        c.empresa.toLowerCase().includes(clientSearch.toLowerCase())),
  );

  const resetForm = () => {
    setDescription("");
    setImage(null);
    setSelectedClient(null);
    setClientSearch("");
    setShowDropdown(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async () => {
    if (!description.trim()) {
      toast({
        title: "Descripción vacía",
        description: "Por favor, detalla el problema.",
        status: "warning",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("description", description);
      if (image) formData.append("imagen", image);
      if (isSuperOrTecnico && selectedClient)
        formData.append("selected_user_id", selectedClient._id);

      await api.post("/api/incidents", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast({ title: "¡Incidencia creada!", status: "success" });
      resetForm();
      onClose();
      onSuccess();
    } catch (error) {
      toast({
        title: "Error al crear",
        description: error.response?.data?.error || "Error desconocido",
        status: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg" isCentered>
      <ModalOverlay backdropFilter="blur(4px)" />
      <ModalContent borderRadius="xl" overflow="hidden">
        <ModalHeader bg={bgBlue600} color="white" pb={4}>
          Crear Nuevo Ticket de Soporte
        </ModalHeader>
        <ModalCloseButton color="white" top={4} />

        <ModalBody py={6}>
          <Text mb={4} color={textGray600}>
            Por favor, descríbenos detalladamente el problema para que nuestro
            equipo técnico pueda ayudarte.
          </Text>

          <Textarea
            placeholder="Ej: Mi ordenador portátil modelo Inspiron no enciende desde la última actualización de Windows..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            bg={bgGray50}
            focusBorderColor="blue.400"
            borderRadius="md"
          />

          {/* Buscador de cliente — solo TECNICO / SUPERADMIN */}
          {isSuperOrTecnico && (
            <FormControl mt={4}>
              <FormLabel fontSize="sm" fontWeight="medium" color={textGray600}>
                Asignar a Cliente
              </FormLabel>
              <Box position="relative" ref={searchRef}>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <Icon as={FiSearch} color={textGray400} />
                  </InputLeftElement>
                  <Input
                    placeholder="Buscar por nombre, email o empresa..."
                    value={clientSearch}
                    onChange={(e) => {
                      setClientSearch(e.target.value);
                      setShowDropdown(true);
                      if (!e.target.value) setSelectedClient(null);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                    bg={bgGray50}
                    focusBorderColor="blue.400"
                    pr={selectedClient ? "2.5rem" : undefined}
                  />
                  {selectedClient && (
                    <Box
                      position="absolute"
                      right={3}
                      top="50%"
                      transform="translateY(-50%)"
                      zIndex={1}
                      cursor="pointer"
                      color={textGray400}
                      _hover={{ color: "gray.600" }}
                      onClick={() => {
                        setSelectedClient(null);
                        setClientSearch("");
                      }}
                    >
                      <Icon as={FiX} />
                    </Box>
                  )}
                </InputGroup>

                {showDropdown && filteredClients.length > 0 && (
                  <Box
                    position="absolute"
                    zIndex={10}
                    bg={bgWhite}
                    border="1px solid"
                    borderColor={borderGray200}
                    borderRadius="md"
                    w="100%"
                    maxH="200px"
                    overflowY="auto"
                    shadow="md"
                    mt={1}
                  >
                    {filteredClients.map((client) => (
                      <Box
                        key={client._id}
                        px={4}
                        py={3}
                        cursor="pointer"
                        _hover={{ bg: hoverBg }}
                        borderBottom="1px solid"
                        borderColor={borderGray100}
                        _last={{ borderBottom: "none" }}
                        onMouseDown={() => {
                          setSelectedClient(client);
                          setClientSearch(client.name);
                          setShowDropdown(false);
                        }}
                      >
                        <Text
                          fontWeight="semibold"
                          fontSize="sm"
                          color="gray.800"
                        >
                          {client.name}
                        </Text>
                        <Text fontSize="xs" color={textGray500}>
                          {client.rol}
                          {client.empresa ? ` · ${client.empresa}` : ""}
                          {client.email ? ` · ${client.email}` : ""}
                        </Text>
                      </Box>
                    ))}
                  </Box>
                )}

                {showDropdown &&
                  clientSearch &&
                  filteredClients.length === 0 && (
                    <Box
                      position="absolute"
                      zIndex={10}
                      bg={bgWhite}
                      border="1px solid"
                      borderColor={borderGray200}
                      borderRadius="md"
                      w="100%"
                      px={4}
                      py={3}
                      shadow="md"
                      mt={1}
                    >
                      <Text fontSize="sm" color={textGray400}>
                        No se encontraron clientes
                      </Text>
                    </Box>
                  )}
              </Box>

              {selectedClient && (
                <Box
                  mt={2}
                  px={3}
                  py={2}
                  bg={bgBlue50}
                  borderRadius="md"
                  border="1px solid"
                  borderColor={borderBlue100}
                >
                  <Text fontSize="xs" color={textBlue700} fontWeight="semibold">
                    Cliente seleccionado
                  </Text>
                  <Text fontSize="sm" color={textBlue900} fontWeight="medium">
                    {selectedClient.name}
                    {selectedClient.empresa
                      ? ` — ${selectedClient.empresa}`
                      : ""}
                  </Text>
                </Box>
              )}
            </FormControl>
          )}

          {/* Adjunto */}
          <Box
            mt={4}
            border="1px dashed"
            borderColor={borderGray300}
            borderRadius="md"
            p={4}
            bg={bgWhite}
          >
            <Text
              fontSize="sm"
              fontWeight="medium"
              color={textGray600}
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
              onChange={(e) => setImage(e.target.files[0])}
            />
            {image && (
              <Text fontSize="xs" color="blue.500" mt={1}>
                Archivo: {image.name}
              </Text>
            )}
          </Box>
        </ModalBody>

        <ModalFooter
          bg={bgGray50}
          borderTop="1px solid"
          borderColor={borderGray100}
        >
          <Button
            variant="ghost"
            mr={3}
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button
            colorScheme="blue"
            onClick={handleSubmit}
            isLoading={isSubmitting}
            loadingText="Enviando..."
          >
            Enviar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
