import { Box, Button, Flex } from "@chakra-ui/react"
import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <Box bg="lavender" w="100%" p="4" marginBottom="6">
        <Flex justify="flex-end" spaceX="4">
        <Button>
            <Link to="/login">Войти</Link>
        </Button>
        <Button>
            <Link to="/admin">Зарегистрироваться</Link>
        </Button>       
        </Flex>
    </Box>
  )
}

export default NavBar