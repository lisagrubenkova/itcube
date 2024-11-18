import { Context } from "../main"
import { Button, NumberInputRoot } from "@chakra-ui/react"
import { useContext, useState } from "react"
import { NumberInputField } from "./ui/number-input"

const Me = () => {
  const {store} = useContext(Context)
  const [id, setId] = useState<string>('0')
  
  return (
    <>
     <NumberInputRoot maxW="200px" value={id}
      onValueChange={(e) => setId(e.value)}>
      <NumberInputField />
    </NumberInputRoot>
    <Button onClick={() => store.getUserInfo(id, false)}>Найти пользователя</Button>
    <Button onClick={() => store.deleteUser(id)}>УДАЛИТЬ</Button>
    </>
  )
}

export default Me