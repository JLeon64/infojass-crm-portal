import { Badge } from "@chakra-ui/react";

const COLOR = { HIGH: "red", VERYHIGH: "red", NORMAL: "blue", LOW: "gray" };

export function PriorityBadge({ priority }) {
  const isHigh = priority === "HIGH" || priority === "VERYHIGH";
  return (
    <Badge
      colorScheme={COLOR[priority] || "blue"}
      variant={isHigh ? "solid" : "subtle"}
      px={2}
      py={0.5}
      borderRadius="md"
    >
      {priority}
    </Badge>
  );
}
