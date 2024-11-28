import { Badge, Box, Button, Flex, Input, Separator, Stack, Text, VStack } from "@chakra-ui/react"
import { useState } from "react"
import UserService from "../services/UserService"
import { UserInfo } from "../models/response/UserInfo"
import { DialogContent, DialogRoot, DialogTrigger, DialogActionTrigger, DialogBody, DialogCloseTrigger, DialogFooter, DialogHeader, DialogTitle,} from "../components/ui/dialog";
import { UpdateUser } from "../models/UpdateUser";
import { SubmitHandler, useForm } from "react-hook-form";
import { Field } from "../components/ui/field";
import { MdModeEdit } from "react-icons/md";

const UserPage = () => {
  const [id, setId] = useState('0')
  const [user, setUser] = useState({} as UserInfo)
  const [showUser, setShowUser] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [showError, setShowError] = useState(false)
  const { register, handleSubmit, reset } = useForm<UpdateUser>({
    defaultValues: {
    phone_number: user.phone_number,
    type: user.type,
    second_name: user.second_name,
    first_name: user.first_name,
    last_name: user.last_name,
    place_of_study_or_work: user.place_of_study_or_work
    }
  });

  async function getUser(id: string) {
    try {
        const response = await UserService.getUserInfo(id)
        console.log(response)
        setUser(response.data)
        setShowUser(true)
        setShowError(false)
    } catch (e) {
        setShowUser(false)
        setShowError(true)
        console.log(e.response.status)
        if (e.response.status == 404) { 
            setErrorMessage('Пользователь не найден')
        }
    }
  }

  async function deleteUser(id: string) {
    try {
        await UserService.deleteUser(id) 
        setUser({} as UserInfo)
        setShowUser(false)
    } catch (e) {
        console.log(e)
    }
  }

  const onEditSubmit: SubmitHandler<UpdateUser> = (data) => {
    try {
      console.log(data)
      UserService.updateUser(user.id, data);
      // setUser(data); // Обновляем данные на клиенте
    } catch (e) {
      console.log(e.message)
    }
  };


return (
  <Flex direction="column" p="6" borderRadius="lg" boxShadow="md" ml="10" mr="10">
    <VStack gap="4" align="start">
      <Flex gap="4" align="end">
        <Field label='Введите ID'>
        <Input
          placeholder="Введите ID"
          maxW="200px"
          value={id || ''}
          onChange={(e) => setId(e.target.value)}
        />
        </Field>
        <Button colorPalette="blue" variant="surface" onClick={() => getUser(id)}>
          Найти пользователя
        </Button>
        {showUser && <DialogRoot role="alertdialog">
          <DialogTrigger asChild> 
            <Button colorPalette="blue" variant="surface" onClick={() => {
                reset({phone_number: user.phone_number,
                  type: user.type,
                  second_name: user.second_name,
                  first_name: user.first_name,
                  last_name: user.last_name,
                  place_of_study_or_work: user.place_of_study_or_work})
            }}>
          Редактировать <MdModeEdit />
        </Button> 
        </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Редактировать пользователя</DialogTitle>
        </DialogHeader>
        <DialogBody>
        <form id="edit-user-form" onSubmit={handleSubmit(onEditSubmit)}>
              <VStack spaceY="1">
                  <Field label='Имя'>
                  <Input {...register("first_name", { required: false })} />
                  </Field>
                  <Field label='Фамилия'>
                  <Input {...register("last_name", { required: false })} />
                  </Field>
                  <Field label='Отчество'>
                  <Input {...register("second_name", { required: false })} />
                  </Field>
                  <Field label='Номер телефона'>
                  <Input {...register("phone_number", { required: false })} />
                  </Field>
                  <Field label='Тип'>
                  <Input  {...register("type", { required: false })} />
                  </Field>
                  <Field label='Дата рождения'>
                  <input type='date' {...register("date_of_birth", { required: true })} />
                  </Field>
                  <Field label='Место учебы или работы'>
                  <Input {...register("place_of_study_or_work", { required: false })} />
                  </Field>
                  <Field label='Комментарий'>
                  <Input {...register("admin_comment", { required: false })} />
                  </Field>
                  <Field label='VIP'>
                  <Input {...register("is_vip", { required: false })} />
                  </Field>
              </VStack>
            </form>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
          <Button variant="outline">
              Отмена
            </Button>
          </DialogActionTrigger>
          <Button
              colorPalette="green"
              variant="surface"
              form="edit-user-form"
              type="submit"
            >
              Сохранить
            </Button>
        </DialogFooter>
        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot>}
        { showUser && <DialogRoot role="alertdialog">
      <DialogTrigger asChild>
      <Button colorPalette="red" variant="surface">
          Удалить
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Удалить пользователя</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p>
            Вы действительно хотите удалить пользователя {user.first_name} {user.last_name}?
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="outline">Отмена</Button>
          </DialogActionTrigger>
          <Button colorPalette="red" variant="surface" onClick={() => deleteUser(id)}>
          Удалить
        </Button>
        </DialogFooter>
        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot> }
      </Flex>

      {showError && <Text color="red.500">{errorMessage}</Text>}

      {showUser && (
        <Box w="100%" p="6" borderWidth="1px" borderRadius="lg" bg="white" boxShadow="sm">
          <VStack align="start" spaceY="4" spaceX="4">
            <Flex align="center" justify="space-between" w="100%">
              <Text fontSize="xl" fontWeight="bold">
              {user.last_name} {user.first_name} 
                {user.second_name && ` ${user.second_name}`}
              </Text>
              {user.is_vip && <Badge colorPalette="yellow">VIP</Badge>}
            </Flex>
            <Separator />
            <Stack spaceY="2" spaceX="2">
              <Text>
                <b>ID:</b> {user.id}
              </Text>
              <Text>
                <b>Уникальный номер участника:</b> {user.participant_identification_number}
              </Text>
              <Text>
                <b>Телефон:</b> {user.phone_number}
              </Text>
              <Text>
                <b>Тип:</b> {user.type}
              </Text>
              <Text>
                <b>Проверен:</b> {user.is_verified ? 'Да' : 'Нет'}
              </Text>
              <Text>
                <b>Telegram ID:</b> {user.tg_id || 'Нет данных'}
              </Text>
              <Text>
                <b>Место учёбы или работы:</b>{' '}
                {user.place_of_study_or_work || 'Не указано'}
              </Text>
            </Stack>
            <Separator />
            <Text>
              <b>Дата создания:</b> {new Date(user.created_at).toLocaleDateString()}
            </Text>
            <Text>
              <b>Дата обновления:</b> {new Date(user.updated_at).toLocaleDateString()}
            </Text>
            <Separator />
            <Text>
                <b>Комментарий:</b>{' '}
                {user.admin_comment || 'Не указано'}
              </Text>
            {user.deleted_at && (
              <Text color="red.500">
                <b>Дата удаления:</b> {new Date(user.deleted_at).toLocaleDateString()}
              </Text>
            )}
          </VStack>
        </Box>
      )}
    </VStack>
  </Flex>
);
};

export default UserPage