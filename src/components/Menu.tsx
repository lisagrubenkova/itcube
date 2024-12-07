import { Context } from "../main"
import { Box, Flex, Button } from "@chakra-ui/react"
import { useContext } from "react"
import { Link } from "react-router-dom"

const Menu = () => {
    const {store} = useContext(Context)
  return (
    <Box bg="lavender" w="100%" p="4" marginBottom="6">
        <Flex justify="space-between">
        { store.user == 'admin' && <Flex justify="space-between">
        <Button variant="ghost">
            <Link to="/users">Участники</Link>
        </Button>
        <Button variant="ghost">
        <Link to="/events">Мероприятия</Link>
        </Button>
        </Flex>}
        <Button onClick={() => store.logout()}>
            <Link to="/login">Выйти</Link>
        </Button>
        </Flex>
    </Box>
  )
}

export default Menu