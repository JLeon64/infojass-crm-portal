import { useState, useEffect } from "react";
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
  Select,
  Flex,
  Box,
  Text,
  Badge,
  VStack,
  Image,
  Icon,
  useToast,
} from "@chakra-ui/react";
import { StatusBadge } from "./StatusBadge";
import api from "../../services/api";
import { useColors } from "../../hooks/useColors";

export function IncidentDetailModal({
  isOpen,
  onClose,
  incident,
  isSuperOrTecnico,
  onSuccess,
}) {
  const toast = useToast();

  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("NORMAL");
  const [editStatus, setEditStatus] = useState(895020);
  const [isUpdating, setIsUpdating] = useState(false);

  // Sincronizar estado local con la incidencia seleccionada
  useEffect(() => {
    if (incident) {
      setEditDescription(incident.description || "");
      setEditPriority(incident.priority || "NORMAL");
      setEditStatus(incident.stateId);
    }
  }, [incident]);

  const {
    bgWhite,
    bgGray50,
    bgBlue50,
    textGray500,
    textGray700,
    textBlue700,
    textBlue900,
    borderGray100,
    borderGray200,
    borderBlue100,
  } = useColors();

  const isClosed = incident?.stateId === 895000;

  const handleUpdate = async () => {
    setIsUpdating(true);
    try {
      const payload = { description: editDescription };
      if (isSuperOrTecnico) {
        payload.priority = editPriority;
        payload.stateId = Number(editStatus);
      }
      await api.put(`/api/incidents/${incident._id}`, payload);
      toast({ title: "Incidencia actualizada", status: "success" });
      onClose();
      onSuccess();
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

  if (!incident) return null;

  const imageUrl = incident.imagePath
    ? `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/uploads/incidents/${incident.imagePath}`
    : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      isCentered
      scrollBehavior="inside"
    >
      <ModalOverlay backdropFilter="blur(4px)" />
      <ModalContent borderRadius="xl">
        <ModalHeader
          borderBottom="1px solid"
          borderColor={borderGray100}
          pb={4}
        >
          <Flex align="center" gap={3}>
            Detalle del Ticket
            <Badge
              colorScheme={incident.priority === "HIGH" ? "red" : "blue"}
              variant="solid"
              px={2}
              borderRadius="md"
            >
              {incident.reference}
            </Badge>
          </Flex>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody py={6}>
          <VStack align="stretch" spacing={6}>
            {/* Solo técnicos */}
            {isSuperOrTecnico && (
              <Box
                bg={bgBlue50}
                p={4}
                borderRadius="lg"
                border="1px solid"
                borderColor={borderBlue100}
              >
                <Text
                  fontWeight="bold"
                  color={textBlue700}
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="wider"
                >
                  Autor / Originario
                </Text>
                <Text mt={1} color={textBlue900} fontWeight="medium">
                  {incident.creatorString}
                </Text>
              </Box>
            )}

            {/* Estado y fecha */}
            <Flex
              gap={4}
              bg={bgGray50}
              p={4}
              borderRadius="lg"
              border="1px solid"
              borderColor={borderGray100}
            >
              <Box flex="1">
                <Text
                  fontWeight="bold"
                  color={textGray500}
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  mb={1}
                >
                  Estado Actual
                </Text>
                <StatusBadge stateId={incident.stateId} />
              </Box>
              <Box flex="1">
                <Text
                  fontWeight="bold"
                  color={textGray500}
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  mb={1}
                >
                  Fecha de Creación
                </Text>
                <Text fontWeight="medium" color={textGray700}>
                  {new Date(incident.createdAt).toLocaleString("es-ES", {
                    timeZone: "Europe/Madrid",
                  })}
                </Text>
              </Box>
            </Flex>

            {/* Descripción */}
            <Box
              bg={bgWhite}
              p={5}
              borderRadius="lg"
              border="1px solid"
              borderColor={borderGray200}
              shadow="sm"
            >
              <Text
                fontWeight="bold"
                color={textGray500}
                fontSize="xs"
                textTransform="uppercase"
                letterSpacing="wider"
                mb={2}
              >
                Descripción del Problema
              </Text>
              {!isClosed ? (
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
                  color={textGray700}
                  lineHeight="tall"
                >
                  {incident.description}
                </Text>
              )}
            </Box>

            {/* Prioridad y estado — edición para técnicos en tickets abiertos */}
            {isSuperOrTecnico && !isClosed && (
              <Flex gap={4}>
                <Box flex="1">
                  <Text
                    fontWeight="bold"
                    color={textGray500}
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
                    <option value="VERYHIGH">Muy Alta</option>
                  </Select>
                </Box>
                <Box flex="1">
                  <Text
                    fontWeight="bold"
                    color={textGray500}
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

            {/* Fecha de resolución */}
            {incident.closedAt && (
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
                  {new Date(incident.closedAt).toLocaleString("es-ES", {
                    timeZone: "Europe/Madrid",
                  })}
                </Text>
              </Box>
            )}

            {/* Resolución técnica */}
            {incident.resolution && (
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
                  {incident.resolution}
                </Text>
              </Box>
            )}

            {/* Imagen adjunta */}
            {imageUrl && (
              <Box
                border="1px solid"
                borderColor={borderGray200}
                borderRadius="lg"
                overflow="hidden"
              >
                <Text
                  fontWeight="bold"
                  color={textGray500}
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="wider"
                  px={4}
                  pt={3}
                  pb={2}
                >
                  Imagen adjunta
                </Text>
                <Image
                  src={imageUrl}
                  alt="Imagen adjunta a la incidencia"
                  w="100%"
                  maxH="400px"
                  objectFit="contain"
                  bg={bgGray50}
                  cursor="pointer"
                  onClick={() => window.open(imageUrl, "_blank")}
                />
                <Text fontSize="xs" color={textGray500} px={4} py={2}>
                  Haz clic en la imagen para abrirla a tamaño completo
                </Text>
              </Box>
            )}
          </VStack>
        </ModalBody>

        <ModalFooter
          borderTop="1px solid"
          borderColor={borderGray100}
          display="flex"
          justifyContent="space-between"
        >
          <Button colorScheme="gray" variant="ghost" onClick={onClose}>
            Cerrar
          </Button>
          {!isClosed && (
            <Button
              colorScheme="blue"
              onClick={handleUpdate}
              isLoading={isUpdating}
            >
              Guardar Cambios
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
