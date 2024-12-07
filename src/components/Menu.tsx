// import { Context } from "../main"
// import { Box, Flex, Button } from "@chakra-ui/react"
// import { useContext } from "react"
// import { Link } from "react-router-dom"

// const Menu = () => {
//     const {store} = useContext(Context)
//   return (
//     <Box bg="lavender" w="100%" p="4" marginBottom="6">
//         <Flex justify="space-between">
//         { store.user == 'admin' && <Flex justify="space-between">
//         <Button variant="ghost">
//             <Link to="/users">Участники</Link>
//         </Button>
//         <Button variant="ghost">
//         <Link to="/events">Мероприятия</Link>
//         </Button>
//         </Flex>}
//         <Button onClick={() => store.logout()}>
//             <Link to="/login">Выйти</Link>
//         </Button>
//         </Flex>
//     </Box>
//   )
// }

// export default Menu

import { Context } from "../main";
import { Box, Flex, Button, Text } from "@chakra-ui/react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiCalendar, FiLogOut } from "react-icons/fi";

const Menu = () => {
  const { store } = useContext(Context);

  return (
    <Box bg="gray.200" w="100%" p="4" marginBottom="6">
      <Flex justify="space-between" align="center">
        {store.user === 'admin' && (
          <Flex gap={6}>
            <Link to="/users">
              <Flex align="center" _hover={{ color: "teal.600" }} color="black" spaceX='1'>
                <Text ml={2} fontWeight="medium">
                  Участники
                </Text>
                <FiUsers/>
              </Flex>
            </Link>

            <Link to="/events">
              <Flex align="center" _hover={{ color: "teal.600" }} color="black" spaceX='1'>
                <Text ml={2} fontWeight="medium">
                  Мероприятия
                </Text>
                <FiCalendar/>
              </Flex>
            </Link>
          </Flex>
        )}

        <Link to="/login" onClick={() => store.logout()}>
          <Flex align="center" >
          <Button size="lg"
          fontWeight="medium" 
          _hover={{ bg: "gray.600", color: "white" }}
          onClick={() => store.logout()} colorPalette='black'>
             <Text>Выйти</Text>
             <FiLogOut />
         </Button>
          </Flex>
        </Link>
      </Flex>
    </Box>
  );
};

export default Menu;
