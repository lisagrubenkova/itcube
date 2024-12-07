// import { Box, Button, Flex } from "@chakra-ui/react"
// import { Link } from "react-router-dom"

// const NavBar = () => {
//   return (
//     <Box bg="lavender" w="100%" p="4" marginBottom="6">
//         <Flex justify="flex-end" spaceX="4">
//         <Button>
//             <Link to="/login">Войти</Link>
//         </Button>
//         <Button>
//             <Link to="/admin">Зарегистрироваться</Link>
//         </Button>       
//         </Flex>
//     </Box>
//   )
// }

// export default NavBar
import { Box, Button, Flex } from "@chakra-ui/react";
import { Link  } from "react-router-dom";

const NavBar = () => {
  return (
    <Box bg="gray.200" w="100%" p={4} marginBottom={6}>
      <Flex justify="flex-end" align="center" wrap="wrap">
        <Flex gap={4}>
          <Link to="/login">
            <Button
              colorPalette="gray"
              size="lg"
              fontWeight="medium"
              _hover={{ bg: "gray.600", color: "white" }}
            >
              Войти
            </Button>
          </Link>
          
          <Link  to="/admin">
            <Button
              colorPalette="teal"
              size="lg"
              fontWeight="medium"
              _hover={{ bg: "teal.400", color: "white" }}
            >
              Зарегистрироваться
            </Button>
          </Link>
        </Flex>
      </Flex>
    </Box>
  );
};

export default NavBar;

