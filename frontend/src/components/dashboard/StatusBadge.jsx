import { Badge, Icon } from "@chakra-ui/react";
import { FiCheckCircle, FiClock, FiInfo } from "react-icons/fi";

export function StatusBadge({ stateId }) {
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
}
