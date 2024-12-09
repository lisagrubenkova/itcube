import { useEffect, useState } from 'react'
import EventService from '../services/EventService'
import { useNavigate, useParams } from 'react-router-dom'
import { CreateEvent } from '../models/CreateEvent'
import { StageResponse } from '../models/response/StageResponse'
import { Box, Button, CheckboxGroup, Fieldset, Flex, Heading, Input, Separator, Text, VStack } from '@chakra-ui/react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { CreateStage } from '../models/CreateStage'
import { Field } from '../components/ui/field'
import StageService from '../services/StageService'
import { DialogActionTrigger, DialogBody, DialogCloseTrigger, DialogContent, DialogFooter, DialogHeader, DialogRoot, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { UpdateStage } from '@/models/UpdateStage'
import { Checkbox } from '../components/ui/checkbox'
import { MdArrowBack, MdModeEdit } from 'react-icons/md'

const EditEventPage = () => {
  const params = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState<CreateEvent>()
  const [stages, setStages] = useState<StageResponse[]>([])
  const [edited, setEdited] = useState<number>()
  const [updateMessage, setUpdateMessage] = useState('')
  // const [eventName, setEventName] = useState('')
  // const [eventDesc, setEventDesc] = useState('')
 async function fetchEvent(id: string) {
    try {
      const response = await EventService.getEvent(id, false)
      setEvent(response.data.events)
      setStages(response.data.events.stages)
    } catch (e) {
      console.log(e)
    }
  }

  const { register, handleSubmit, reset, watch } = useForm<UpdateStage>();
  useEffect(() => {
    if (params.id) {
      fetchEvent(params.id);
    } else {
      console.warn("ID параметр отсутствует");
    }
  }, [params.id]);

  async function deleteStage(id: number) {
    try {
      const response = await StageService.deleteStage(id)
      if ((response.status == 200) && (params.id)) {
        fetchEvent(params.id);
      }
    } catch (e) {
      console.log(e)
    }
  }

 const updateStage: SubmitHandler<UpdateStage> = async (data:UpdateStage) => {
    if (edited && params.id) { try {
      const updatedStage = { ...data, event_id: Number(params.id) };
      const response = await StageService.updateStage(edited, updatedStage)
  
      if ((response.status == 200) && (params.id)) {
        fetchEvent(params.id);
        setUpdateMessage('Этап успешно изменен!')
      }
    } catch (e) {
      console.log(e)
    }
  }
  }

  const submitNewStage = async (data: CreateStage) => {
    if (!params.id) {
      console.log('Сначала создайте мероприятие!');
      return;
    }
    try {
      const newStage = { ...data, event_id: params.id };
      const response = await StageService.createStage(newStage);
      setStages((prevStages) => [...prevStages, response.data]);
      return response.status
    } catch (error) {
      console.error('Ошибка создания этапа:', error);
    }
  };
  return (
       <Box borderWidth="1px" borderRadius="md" p={6} bg="white" shadow="md" maxW="container.md" m="6">
        <Button mb='4' variant="outline" onClick={() => navigate(-1)}>
          <MdArrowBack />
          Назад
        </Button>
      { event ? (<Heading as="h2" size="lg" mb={4}>
        {event.name || 'Имя отсутствует'}
      </Heading>)
      : (<p>Загрузка...</p>)}
      { event ? (<Text fontSize="md" mb={6} color="gray.600">
        {event.description || 'Описание отсутствует.'}
      </Text>)
      : (<p>Загрузка...</p>)}

      <Separator mb={4} />
      <Heading as="h3" size="md" mb={4}>
        Этапы
      </Heading>
      {stages.length > 0 ? (
        <VStack align="stretch" spaceY={4}>
          {stages.map((stage:StageResponse) => (
            !stage.deleted_at && 
            <Box key={stage.id} borderWidth="1px" borderRadius="md" p={4} bg="gray.50">
              <Heading as="h4" size="sm" mb={2}>
                {stage.name}
              </Heading>
              <Text fontSize="sm" color="gray.600" mb={2}>
                {stage.description || 'Описание этапа отсутствует.'}
              </Text>
              <Text fontSize="sm" color="gray.600" mb={2}>
                <b>Дата начала:</b> {new Date(stage.date_start).toLocaleDateString()}
              </Text>
              <Text fontSize="sm" color="gray.600" mb={2}>
                <b>Максимальное количество участников:</b> {stage.max_participants}
              </Text>
              <Flex direction='row-reverse' gap='4'>
              <DialogRoot role="alertdialog">
              <DialogTrigger asChild>
              <Button colorPalette='red' variant='surface'>Удалить</Button>
              </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Удалить этап</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p>
            Вы действительно хотите удалить этап {stage.name}?
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="outline">Отмена</Button>
          </DialogActionTrigger>
          <Button colorPalette="red" variant="surface" onClick={() => deleteStage(stage.id)}>
          Удалить
        </Button>
        </DialogFooter>
        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot>
              <DialogRoot size='full'>
              <DialogTrigger asChild>
              <Button colorPalette='blue' variant='surface' onClick={() => {setEdited(stage.id)
              setUpdateMessage('')
                reset({
                  name: stage.name,
                  description: stage.description,
                  max_participants: stage.max_participants,
                  user_type: stage.user_type,
                  date_start: stage.date_start
                })
              }}>Редактировать этап <MdModeEdit /></Button>
              </DialogTrigger>
              <DialogContent padding='8'>
                <DialogHeader>
                  <DialogTitle>Изменить этап </DialogTitle>
                </DialogHeader>
                <DialogBody>
                <form onSubmit={handleSubmit(updateStage)}>
                    <VStack spaceY={4}>
                      <Field label="Название этапа">
                        <Input {...register('name', { required: true })} placeholder="Введите название" />
                    </Field>
                    <Field label="Описание этапа">
                      <Input {...register('description', { required: true })} placeholder="Введите описание" />
                    </Field>
                     <Fieldset.Root>
          <CheckboxGroup value={watch('user_type') || []}>
          <Fieldset.Legend fontSize="sm" mb="2">
          Тип участников
        </Fieldset.Legend>
        <Fieldset.Content>
              <Checkbox {...register('user_type')} value="student">Студенты</Checkbox>
              <Checkbox {...register('user_type')} value="schoolboy">Школьники</Checkbox>
              <Checkbox {...register('user_type')} value="adult">Взрослые</Checkbox>
            </Fieldset.Content>
          </CheckboxGroup>
          </Fieldset.Root>
                    <Field label="Максимум участников">
                      <Input
                        type="number"
                        {...register('max_participants', { required: true })}
                        placeholder="Введите максимум участников"
                      />
                    </Field>
                    <Field label="Дата и время начала">
                      <Input
                        type="datetime-local"
                        {...register('date_start', { required: true })}
                        placeholder="Выберите дату начала"
                      />
                    </Field>
                  <Flex direction='row' gapX='4'>
                    <Button type="submit" colorPalette="green">
                      Изменить
                    </Button>
                  <DialogActionTrigger asChild>
                    <Button variant="outline">Отмена</Button>
                  </DialogActionTrigger>
                </Flex>
                </VStack>
              </form>
              <Text mt='4' color='green' textAlign='center' fontSize='12px'>{updateMessage}</Text>
                </DialogBody>
                <DialogFooter>
                  <DialogCloseTrigger/>
                </DialogFooter>
              </DialogContent>
            </DialogRoot>
              </Flex>
            </Box>
          ))}
        </VStack>
      ) : (
        <Text fontSize="sm" color="gray.500">
          Этапы отсутствуют.
        </Text>
      )}
      <DialogRoot size='full'>
              <DialogTrigger asChild>
                <Button colorPalette="blue" variant='outline' w="full" mt={4}>
                  Добавить этап
                </Button>
              </DialogTrigger>
              <DialogContent padding='8'>
                <DialogHeader>
                  <DialogTitle>Добавить этап</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <NewStageForm
                    onSubmit={(data) => {
                      submitNewStage(data);
                    }}
                  />
                </DialogBody>
                <DialogFooter>
                  <DialogCloseTrigger/>
                </DialogFooter>
              </DialogContent>
            </DialogRoot>
    </Box>
  )
}



const NewStageForm = ({ onSubmit }: { onSubmit: (data: CreateStage) => void }) => {

  const { register, handleSubmit } = useForm<CreateStage>();
  const [createMessage, setCreateMessage] = useState('')
  const handleFormSubmit: SubmitHandler<CreateStage> = (data) => {
    onSubmit(data);
    setCreateMessage('Этап создан успешно!')
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <VStack spaceY={4}>
        <Field label="Название этапа">
          <Input {...register('name', { required: true })} placeholder="Введите название" />
        </Field>
        <Field label="Описание этапа">
          <Input {...register('description', { required: true })} placeholder="Введите описание" />
        </Field>
        <Fieldset.Root>
          <CheckboxGroup>
          <Fieldset.Legend fontSize="sm" mb="2">
          Тип участников
        </Fieldset.Legend>
        <Fieldset.Content>
              <Checkbox {...register('user_type')} value="student">Студенты</Checkbox>
              <Checkbox {...register('user_type')} value="schoolboy">Школьники</Checkbox>
              <Checkbox {...register('user_type')} value="adult">Взрослые</Checkbox>
            </Fieldset.Content>
          </CheckboxGroup>
          </Fieldset.Root>
        <Field label="Максимум участников">
          <Input
            type="number"
            {...register('max_participants', { required: true })}
            placeholder="Введите максимум участников"
          />
        </Field>
        <Field label="Дата и время начала">
          <Input
            type="datetime-local"
            {...register('date_start', { required: true })}
            placeholder="Выберите дату начала"
          />
        </Field>
        {createMessage && <Text color='green' fontSize='12px'>{createMessage}</Text>}
        <Flex direction='row' gapX='4'>
        <Button type="submit" colorPalette="green">
          Добавить
        </Button>
        <DialogActionTrigger asChild>
                    <Button variant="outline">Отмена</Button>
                  </DialogActionTrigger>
                  </Flex>
      </VStack>
    </form>
  );
};
export default EditEventPage