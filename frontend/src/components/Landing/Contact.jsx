import { useState } from "react";
import { Container, Grid, Box, Heading, Text, Flex, FormControl, FormLabel, Input, Select, Textarea, Button, Checkbox, useColorModeValue } from "@chakra-ui/react";
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiCheckCircle } from "react-icons/fi";

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: "", empresa: "", email: "", telefono: "", servicio: "", mensaje: "", newsletter: false,
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setFormData({ nombre: "", empresa: "", email: "", telefono: "", servicio: "", mensaje: "", newsletter: false });
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  const bg = useColorModeValue("white", "gray.900");
  const formBg = useColorModeValue("gray.50", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");

  const ContactItem = ({ icon: IconComponent, label, value, isLink }) => {
    const iconBg = useColorModeValue("blue.50", "blue.900");
    const labelColor = useColorModeValue("gray.500", "gray.400");
    const valueColor = useColorModeValue("gray.900", "white");
    
    return (
      <Flex gap={4} mb={8} alignItems="flex-start">
        <Flex w={10} h={10} rounded="md" alignItems="center" justifyContent="center" shrink={0} bg={iconBg} color="blue.500">
          <IconComponent size={20} />
        </Flex>
        <Box>
          <Text fontSize="xs" fontWeight="600" textTransform="uppercase" letterSpacing="wider" color={labelColor} mb={1}>{label}</Text>
          {isLink ? (
            <Text as="a" href={isLink} fontSize="md" color={valueColor} _hover={{ color: "blue.500" }}>{value}</Text>
          ) : (
            <Text fontSize="md" color={valueColor} css={{ whiteSpace: "pre-line" }}>{value}</Text>
          )}
        </Box>
      </Flex>
    );
  };

  return (
    <Box id="contacto" as="section" py={{ base: 16, md: 32 }} bg={bg}>
      <Container maxW="7xl">
        <Box textAlign="center" maxW="2xl" mx="auto" mb={{ base: 12, md: 16 }}>
          <Box as="span" display="inline-flex" px={3} py={1} mb={4} rounded="full" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="wider" color="blue.600" bg="blue.50" border="1px" borderColor="blue.100" _dark={{ color: "blue.300", bg: "blue.900", borderColor: "blue.800" }}>
            Contacto
          </Box>
          <Heading as="h2" fontSize={{ base: "3xl", md: "4xl" }} mb={4} fontFamily="'Plus Jakarta Sans', sans-serif">
            Hablemos de tus necesidades
          </Heading>
          <Text fontSize="lg" color={useColorModeValue("gray.600", "gray.400")}>
            Cuéntanos qué necesitas y te preparamos una propuesta sin compromiso.
          </Text>
        </Box>

        <Grid templateColumns={{ base: "1fr", lg: "1fr 1.4fr" }} gap={{ base: 10, md: 16 }}>
          
          <Box>
            <ContactItem icon={FiPhone} label="Teléfono" value="954 58 36 13" isLink="tel:+34954583613"/>
            <ContactItem icon={FiMail} label="Email" value="info@infojass.com" isLink="mailto:info@infojass.com"/>
            <ContactItem icon={FiMapPin} label="Dirección" value={"Calle Hidrología, 12\n41015 Sevilla, España"} />
            <ContactItem icon={FiClock} label="Horario de atención" value={"Lunes a Viernes: 8:00 a 18:00\nUrgencias para clientes 24/7"} />
            
            <Box mt={4} rounded="xl" overflow="hidden" border="1px" borderColor={borderColor} h="260px" position="relative">
              <iframe
                src="https://maps.google.com/maps?width=100%25&height=100%25&hl=es&q=Calle%20Hidrolog%C3%ADa,%2012,%2041015%20Sevilla,%20Espa%C3%B1a&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Infojass en Google Maps"
              ></iframe>
            </Box>
          </Box>

          <Box as="form" onSubmit={handleSubmit} noValidate bg={formBg} border="1px" borderColor={borderColor} rounded="2xl" p={{ base: 6, md: 10 }}>
            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4} mb={4}>
              <FormControl isRequired>
                <FormLabel fontSize="sm" fontWeight="600" mb={1}>Nombre</FormLabel>
                <Input name="nombre" value={formData.nombre} onChange={handleChange} bg="transparent" borderColor={borderColor} _focus={{ borderColor: "blue.500" }} placeholder="Tu nombre" />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600" mb={1}>Empresa</FormLabel>
                <Input name="empresa" value={formData.empresa} onChange={handleChange} bg="transparent" borderColor={borderColor} _focus={{ borderColor: "blue.500" }} placeholder="Nombre de tu empresa" />
              </FormControl>
            </Grid>

            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4} mb={4}>
              <FormControl isRequired>
                <FormLabel fontSize="sm" fontWeight="600" mb={1}>Email</FormLabel>
                <Input type="email" name="email" value={formData.email} onChange={handleChange} bg="transparent" borderColor={borderColor} _focus={{ borderColor: "blue.500" }} placeholder="correo@empresa.com" />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600" mb={1}>Teléfono</FormLabel>
                <Input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} bg="transparent" borderColor={borderColor} _focus={{ borderColor: "blue.500" }} placeholder="6XX XXX XXX" />
              </FormControl>
            </Grid>

            <FormControl mb={4}>
              <FormLabel fontSize="sm" fontWeight="600" mb={1}>¿En qué podemos ayudarte?</FormLabel>
              <Select name="servicio" value={formData.servicio} onChange={handleChange} bg="transparent" borderColor={borderColor} _focus={{ borderColor: "blue.500" }}>
                <option value="">Selecciona un servicio</option>
                <option value="mantenimiento">Mantenimiento IT</option>
                <option value="redes">Redes y comunicaciones</option>
                <option value="servidores">Servidores y virtualización</option>
                <option value="m365">Microsoft 365</option>
                <option value="backup">Backup y recuperación</option>
                <option value="camaras">Cámaras de vigilancia</option>
                <option value="hardware">Hardware y consumibles</option>
                <option value="otro">Otro / No sé por dónde empezar</option>
              </Select>
            </FormControl>

            <FormControl isRequired mb={4}>
              <FormLabel fontSize="sm" fontWeight="600" mb={1}>Mensaje</FormLabel>
              <Textarea name="mensaje" value={formData.mensaje} onChange={handleChange} bg="transparent" borderColor={borderColor} _focus={{ borderColor: "blue.500" }} placeholder="Cuéntanos brevemente tu situación o lo que necesitas..." rows={5} resize="vertical" />
            </FormControl>

            {/* <FormControl mb={4}>
              <Checkbox name="newsletter" isChecked={formData.newsletter} onChange={handleChange} colorScheme="blue">
                <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
                  Acepto recibir información comercial sobre servicios y novedades.
                </Text>
              </Checkbox>
            </FormControl> 
            
              CHECKBOX PARA NEWSLETTER QUE AUN NO TENEMOS 

            */}

            <Text fontSize="xs" color={useColorModeValue("gray.500", "gray.500")} mb={6}>
              Al enviar este formulario, acepta que sus datos sean tratados por Infojass Informática S.L.
            </Text>

            <Button type="submit" size="lg" w="100%" colorScheme="blue" isLoading={status === "submitting"} rightIcon={<FiSend />} loadingText="Enviando...">
              Enviar consulta
            </Button>

            {status === "success" && (
              <Flex mt={4} p={4} bg="green.50" _dark={{ bg: "green.900", border: "1px solid", borderColor: "green.700" }} color="green.700" rounded="md" alignItems="center" gap={3}>
                <FiCheckCircle size={20} />
                <Text fontSize="sm" fontWeight="500">¡Mensaje enviado! Te contactaremos en menos de 24 horas.</Text>
              </Flex>
            )}
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}
