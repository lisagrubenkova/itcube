import { Context } from "../main"
import { Box, Flex, Button } from "@chakra-ui/react"
import { useContext } from "react"
import { Link } from "react-router-dom"

const Menu = () => {
    const {store} = useContext(Context)
  return (
    <Box bg="lavender" w="100%" p="4" marginBottom="6">
        <Flex justify="flex-end" spaceX="4">
        <Button onClick={() => store.logout()}>
            <Link to="/user/login">Выйти</Link>
        </Button>
        </Flex>
    </Box>
  )
}

export default Menu