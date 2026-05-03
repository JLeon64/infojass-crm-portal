import { useState } from "react";
import {
  Box,
  Flex,
  Heading,
  Button,
  VStack,
  HStack,
  Text,
  Spinner,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Icon,
  Tooltip,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
} from "@chakra-ui/react";
import { useColors } from "../../hooks/useColors";
import {
  FiPlus,
  FiFileText,
  FiCheckCircle,
  FiSearch,
  FiPaperclip,
} from "react-icons/fi";
import { StatusBadge } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";

export function IncidentTable({
  incidents,
  loading,
  isSuperOrTecnico,
  isTechnician,
  onNewIncident,
  onRowClick,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterState, setFilterState] = useState("PENDING");

  const {
    bgWhite,
    bgGray50,
    textGray400,
    textGray500,
    textGray600,
    textGray700,
    textBlue700,
    borderGray300,
    hoverBg,
  } = useColors();

  const filtered = incidents.filter((inc) => {
    const matchSearch =
      inc.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inc.description &&
        inc.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchStatus =
      filterState === "ALL"
        ? true
        : filterState === "RESOLVED"
          ? inc.stateId === 895000
          : inc.stateId !== 895000;
    return matchSearch && matchStatus;
  });

  return (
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
          color={textGray700}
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
          onClick={onNewIncident}
          leftIcon={<FiPlus />}
          boxShadow="0 4px 10px rgba(66,153,225,0.4)"
          _hover={{ transform: "translateY(-2px)" }}
          transition="all 0.2s"
        >
          Nueva Incidencia
        </Button>
      </Flex>

      <Flex gap={4} mb={6} direction={{ base: "column", md: "row" }}>
        <InputGroup flex={1}>
          <InputLeftElement pointerEvents="none">
            <Icon as={FiSearch} color={textGray400} />
          </InputLeftElement>
          <Input
            placeholder="Buscar por referencia o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            bg={bgWhite}
          />
        </InputGroup>
        <Select
          w={{ base: "full", md: "250px" }}
          value={filterState}
          onChange={(e) => setFilterState(e.target.value)}
          bg={bgWhite}
        >
          <option value="PENDING">Pendientes</option>
          <option value="ALL">Todos los Estados</option>
          <option value="RESOLVED">Resueltas</option>
        </Select>
      </Flex>

      {loading ? (
        <VStack py={20} spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text color={textGray500} fontWeight="medium">
            Sincronizando con STEL Order...
          </Text>
        </VStack>
      ) : filtered.length === 0 ? (
        <VStack
          py={20}
          spacing={4}
          bg={bgGray50}
          borderRadius="xl"
          border="1px dashed"
          borderColor={borderGray300}
        >
          <Icon as={FiCheckCircle} boxSize={12} color="green.400" />
          <Text
            textAlign="center"
            color={textGray600}
            fontSize="lg"
            fontWeight="medium"
          >
            No se encontraron incidencias
          </Text>
        </VStack>
      ) : (
        <Box overflowX="auto">
          <Table variant="simple" size={{ base: "sm", md: "md" }}>
            <Thead bg={bgGray50}>
              <Tr>
                <Th py={4} color={textGray600}>
                  Referencia
                </Th>
                {isSuperOrTecnico && (
                  <Th py={4} color={textGray600}>
                    Originario
                  </Th>
                )}
                <Th py={4} color={textGray600}>
                  Descripción
                </Th>
                {isSuperOrTecnico && (
                  <Th py={4} color={textGray600}>
                    Prioridad
                  </Th>
                )}
                <Th py={4} color={textGray600}>
                  Estado
                </Th>
                <Th py={4} color={textGray600}>
                  Fecha
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {filtered.map((inc) => (
                <Tr
                  key={inc._id}
                  _hover={{ bg: hoverBg }}
                  cursor="pointer"
                  onClick={() => onRowClick(inc)}
                  transition="background-color 0.15s"
                >
                  <Td fontWeight="bold" color={textBlue700}>
                    <HStack spacing={1}>
                      <Text>{inc.reference}</Text>
                      {inc.imagePath && (
                        <Tooltip
                          label="Tiene imagen adjunta"
                          placement="top"
                          hasArrow
                        >
                          <Box as="span" color="gray.400">
                            <Icon as={FiPaperclip} boxSize={3} />
                          </Box>
                        </Tooltip>
                      )}
                    </HStack>
                  </Td>
                  {isSuperOrTecnico && (
                    <Td color={textGray600} fontSize="sm" fontWeight="semibold">
                      {inc.creatorString}
                    </Td>
                  )}
                  <Td color={textGray600}>
                    <Tooltip label={inc.description} placement="top" hasArrow>
                      <Text noOfLines={1} maxW="250px">
                        {inc.description || "Sin descripción"}
                      </Text>
                    </Tooltip>
                  </Td>
                  {isSuperOrTecnico && (
                    <Td>
                      <PriorityBadge priority={inc.priority} />
                    </Td>
                  )}
                  <Td>
                    <StatusBadge stateId={inc.stateId} />
                  </Td>
                  <Td color={textGray500} fontSize="sm">
                    {new Date(inc.createdAt).toLocaleDateString("es-ES", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      timeZone: "Europe/Madrid",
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
}
