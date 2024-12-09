import { Badge, Box, Button, Flex, Input, Separator, Stack, Text, VStack } from "@chakra-ui/react"
import { useState } from "react"
import UserService from "../services/UserService"
import { UserInfo } from "../models/response/UserInfo"
import { DialogContent, DialogRoot, DialogTrigger, DialogActionTrigger, DialogBody, DialogCloseTrigger, DialogFooter, DialogHeader, DialogTitle,} from "../components/ui/dialog";
import { UpdateUser } from "../models/UpdateUser";
import { SubmitHandler, useForm } from "react-hook-form";
import { Field } from "../components/ui/field";
import { MdModeEdit } from "react-icons/md";
import { Checkbox } from "../components/ui/checkbox"
import { NativeSelectField, NativeSelectRoot } from "../components/ui/native-select";
import UsersList from "./UsersList";

const UserPage = () => {
  const [lastName, setLastName] = useState('')
  const [user, setUser] = useState({} as UserInfo)
  const [showUser, setShowUser] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [showError, setShowError] = useState(false)
  const [updateMessage, setUpdateMessage] = useState<string>()
  const { register, handleSubmit, reset } = useForm<UpdateUser>({
    defaultValues: {
    phone_number: user.phone_number,
    type: user.type,
    second_name: user.second_name,
    first_name: user.first_name,
    last_name: user.last_name,
    place_of_study_or_work: user.place_of_study_or_work,
    date_of_birth: user.date_of_birth,
    is_vip: user.is_vip,
    admin_comment: user.admin_comment
    }
  });

  async function getUser(lastName: string) {
    try {
        const response = await UserService.searchUser(lastName)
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

  const onEditSubmit: SubmitHandler<UpdateUser> = async (data) => {
    try {
      const response = await UserService.updateUser(user.id, data);
      await getUser(String(user.id))
      if (response.status == 200) {
        setUpdateMessage('Данные о пользователе обновлены!')
      }
    } catch (e) {
      console.log(e.message)
    }
  };


return (
  <Flex direction="column" p="6" borderRadius="lg" boxShadow="md" ml="10" mr="10" mt='6'>
    <VStack gap="4" align="start">
      <Flex gap="4" align="end">
        <Field label='Введите фамилию'>
        <Input
          placeholder="Введите фамилию"
          maxW="200px"
          value={lastName || ''}
          onChange={(e) => setLastName(e.target.value)}
        />
        </Field>
        <Button colorPalette="blue" variant="surface" onClick={() => getUser(lastName)}>
          Найти пользователя
        </Button>
        {showUser && (<DialogRoot scrollBehavior='inside'>
          <DialogTrigger asChild> 
            <Button colorPalette="blue" variant="surface" onClick={() => {
              setUpdateMessage('')
                reset({phone_number: user.phone_number,
                  type: user.type,
                  second_name: user.second_name,
                  first_name: user.first_name,
                  last_name: user.last_name,
                  place_of_study_or_work: user.place_of_study_or_work,
                  date_of_birth: user.date_of_birth,
                  is_vip: user.is_vip,
                  admin_comment: user.admin_comment
                })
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
                  <Input {...register("first_name", { required: true })} />
                  </Field>
                  <Field label='Фамилия'>
                  <Input {...register("last_name", { required: true })} />
                  </Field>
                  <Field label='Отчество'>
                  <Input {...register("second_name", { required: false })} />
                  </Field>
                  <Field label='Номер телефона'>
                  <Input {...register("phone_number", { required: true })} />
                  </Field>
                  <Field
                    label="Тип"
                  >
                    <NativeSelectRoot size="sm" width="240px">
                      <NativeSelectField
                        {...register("type", {required: true})}
                      >
                      <option value="student">Студент</option>
                      <option value="schoolboy">Школьник</option>
                      <option value="adult">Взрослый</option>
                      </NativeSelectField>
                    </NativeSelectRoot>
                  </Field>
                  <Field label='Дата рождения'>
                  <Input type='date' {...register("date_of_birth", { required: true })} />
                  </Field>
                  <Field label='Место учебы или работы'>
                  <Input {...register("place_of_study_or_work", { required: false })} />
                  </Field>
                  <Field label='Комментарий'>
                  <Input {...register("admin_comment", { required: false })} />
                  </Field>
                  <Field label='VIP'>
                  <Checkbox defaultChecked={user.is_vip}  {...register("is_vip")}>VIP</Checkbox>
                  </Field>
              </VStack>
            </form>
            <Text pt='2' color='green' fontSize='12px'>{updateMessage}</Text>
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
    </DialogRoot>)}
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
          <Button colorPalette="red" variant="surface" onClick={() => deleteUser(lastName)}>
          Удалить
        </Button>
        </DialogFooter>
        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot>}
    { showUser &&
    <Button justifySelf="flex-end" onClick={() => setShowUser(false)}>Закрыть</Button>
  } 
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
                <b>Тип:</b> {user.type == 'adult' ? 'Взрослый' : user.type == 'schoolboy' ? 'Школьник' : user.type == 'student' ? 'Студент' : 'Не указано'}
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
            <Text>
                <b>Комментарий:</b>{' '}
                {user.admin_comment || 'Не указано'}
              </Text>
            <Separator />
            <Text>
              <b>Дата создания:</b> {new Date(user.created_at).toLocaleDateString()}
            </Text>
            <Text>
              <b>Дата обновления:</b> {new Date(user.updated_at).toLocaleDateString()}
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
    {!showUser && <UsersList/>}
  </Flex>
);
};

export default UserPage