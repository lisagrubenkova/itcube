import { Context } from "../main";
import { Box, Flex, Button, Text } from "@chakra-ui/react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUsers, FiCalendar, FiLogOut } from "react-icons/fi";

const Menu = () => {
  const { store } = useContext(Context);
  const navigate = useNavigate()

  return (
    <Box bg="gray.200" w="100%" p="4">
      <Flex justify="space-between" align="center">
        {store.user === 'admin' && (
          <Flex gap={6}>
            <Link to="/users">
              <Flex align="center" _hover={{ color: "teal.600" }} color="black" spaceX='1'>
                <Text>
                  Участники
                </Text>
                <Box display={{ base: "none", md: "block" }}>
                <FiUsers/>
                </Box>
              </Flex>
            </Link>

            <Link to="/events">
              <Flex align="center" _hover={{ color: "teal.600" }} color="black" spaceX='1'>
                <Text>
                  Мероприятия
                </Text>
                <Box display={{ base: "none", md: "block" }}>
                <FiCalendar/>
                </Box>
              </Flex>
            </Link>
          </Flex>
        )}

          <Flex align="center" >
          <Button 
          fontWeight="medium" 
          _hover={{ bg: "gray.600", color: "white" }}
          colorPalette='black'
          onClick={async () => { await store.logout();
            navigate('/login')}
          }>
             <Text>Выйти</Text>
             <Box display={{ base: "none", md: "block" }}>
             <FiLogOut />
             </Box>
         </Button>
          </Flex>
      </Flex>
    </Box>
  );
};

export default Menu;
