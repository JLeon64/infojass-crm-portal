import { useEffect, useState } from "react";
import {
  Box,
  VStack,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Icon,
  useDisclosure,
} from "@chakra-ui/react";
import { useColors } from "../hooks/useColors";
import { FiFileText, FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";

import api from "../services/api";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { IncidentTable } from "../components/dashboard/IncidentTable";
import { NewIncidentModal } from "../components/dashboard/NewIncidentModal";
import { IncidentDetailModal } from "../components/dashboard/IncidentDetailModal";
import UserManagement from "../components/UserManagement";

function Dashboard() {
  const navigate = useNavigate();
  const toast = useToast();

  const {
    isOpen: isNewOpen,
    onOpen: onNewOpen,
    onClose: onNewClose,
  } = useDisclosure();
  const {
    isOpen: isDetailOpen,
    onOpen: onDetailOpen,
    onClose: onDetailClose,
  } = useDisclosure();

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assignableClients, setAssignableClients] = useState([]);
  const [refreshCount, setRefreshCount] = useState(0);
  const [selectedIncident, setSelectedIncident] = useState(null);

  const userRole = localStorage.getItem("userRole") || "PARTICULAR";
  const userName = localStorage.getItem("userName") || "Usuario";
  const userEmpresa = localStorage.getItem("userEmpresa") || null;
  const isSuperOrTecnico = userRole === "SUPERADMIN" || userRole === "TECNICO";
  const isTechnician = isSuperOrTecnico || userRole === "TRABAJADOR";

  const { bgWhite, bgGray50, borderGray100 } = useColors();

  useEffect(() => {
    const fetchData = async () => {
      if (!localStorage.getItem("token")) {
        navigate("/login");
        return;
      }
      setLoading(true);

      if (isSuperOrTecnico) {
        try {
          const res = await api.get("/api/users/clients");
          setAssignableClients(res.data.data || []);
        } catch {
          toast({
            title: "No se pudo cargar la lista de clientes",
            description: "El buscador de clientes podría no estar disponible.",
            status: "warning",
            duration: 4000,
            isClosable: true,
            position: "top-right",
          });
        }
      }

      try {
        const res = await api.get("/api/incidents");
        setIncidents(res.data.data || []);
      } catch {
        toast({
          title: "Error de conexión",
          description: "No se pudieron cargar las incidencias.",
          status: "error",
          duration: 3000,
          position: "top-right",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate, toast, refreshCount, isSuperOrTecnico]);

  const handleLogout = () => {
    ["token", "userName", "userRole", "userEmpresa"].forEach((k) =>
      localStorage.removeItem(k),
    );
    navigate("/login");
  };

  const handleRowClick = (incident) => {
    setSelectedIncident(incident);
    onDetailOpen();
  };

  const refresh = () => setRefreshCount((n) => n + 1);

  return (
    <Box p={{ base: 4, md: 8 }} bg={bgGray50} minH="100vh">
      <VStack spacing={8} align="stretch" maxW="1200px" mx="auto">
        <DashboardHeader
          userName={userName}
          userRole={userRole}
          userEmpresa={userEmpresa}
          onLogout={handleLogout}
        />

        <Box
          bg={bgWhite}
          p={{ base: 4, md: 8 }}
          borderRadius="2xl"
          shadow="md"
          border="1px solid"
          borderColor={borderGray100}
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
                  <IncidentTable
                    incidents={incidents}
                    loading={loading}
                    isSuperOrTecnico={isSuperOrTecnico}
                    isTechnician={isTechnician}
                    onNewIncident={onNewOpen}
                    onRowClick={handleRowClick}
                  />
                </TabPanel>
                <TabPanel p={0} pt={4}>
                  <UserManagement />
                </TabPanel>
              </TabPanels>
            </Tabs>
          ) : (
            <IncidentTable
              incidents={incidents}
              loading={loading}
              isSuperOrTecnico={isSuperOrTecnico}
              isTechnician={isTechnician}
              onNewIncident={onNewOpen}
              onRowClick={handleRowClick}
            />
          )}
        </Box>
      </VStack>

      <NewIncidentModal
        isOpen={isNewOpen}
        onClose={onNewClose}
        isSuperOrTecnico={isSuperOrTecnico}
        assignableClients={assignableClients}
        onSuccess={refresh}
      />

      <IncidentDetailModal
        isOpen={isDetailOpen}
        onClose={onDetailClose}
        incident={selectedIncident}
        isSuperOrTecnico={isSuperOrTecnico}
        onSuccess={refresh}
      />
    </Box>
  );
}

export default Dashboard;
