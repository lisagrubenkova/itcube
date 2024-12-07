import {
  Box,
  Button,
  Flex,
  Input,
  VStack,
  Heading,
  Text,
  Separator,
} from '@chakra-ui/react';
import { Field } from './ui/field';
import { SubmitHandler, useForm } from 'react-hook-form';
import { CreateEvent } from '../models/CreateEvent';
import { CreateStage } from '../models/CreateStage';
import EventService from '../services/EventService';
import { useState, useEffect } from 'react';
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import StageService from '../services/StageService';
import { useNavigate } from 'react-router-dom';

const CreateEventComponent = () => {
  const { register, handleSubmit } = useForm<CreateEvent>();
  const [stages, setStages] = useState<CreateStage[]>([]);
  const [eventId, setEventId] = useState<string | null>(null);


  const navigate = useNavigate();
  // Load stages for the created event
  useEffect(() => {
    const fetchStages = async () => {
      if (!eventId) return;
      try {
        const response = await EventService.getEvent(eventId, false);
        setStages(response.data.stages || []);
      } catch (error) {
        console.error('Ошибка загрузки этапов:', error);
      }
    };

    fetchStages();
  }, [eventId]);

  const submitEvent: SubmitHandler<CreateEvent> = async (data) => {
    try {
      const response = await EventService.createEvent(data);
      setEventId(response.data.id);
      console.log('Мероприятие создано');
      navigate(`/editEvent/${response.data.id}`)
      
    } catch (error) {
      console.error('Ошибка создания мероприятия:', error);
    }
  };

  const submitNewStage = async (data: CreateStage) => {
    if (!eventId) {
      console.log('Сначала создайте мероприятие!');
      return;
    }
    try {
      const newStage = { ...data, event_id: eventId };
      const response = await StageService.createStage(newStage);
      setStages((prevStages) => [...prevStages, response.data]);
      console.log('Этап создан');
    } catch (error) {
      console.error('Ошибка создания этапа:', error);
    }
  };

  return (
    <Flex w="100%" justify="center" p={6} bg="gray.50">
      <Box w="full" bg="white" p={6} borderRadius="md" shadow="md">
        <Heading as="h1" size="lg" mb={6} textAlign="center">
          Создать мероприятие
        </Heading>
        <Text textAlign='center' fontSize='12px'><i>Для перехода к созданию и редактированию этапов создайте мероприятие</i></Text>
        <Text color='red' textAlign='center' fontSize='12px'>Название и описание нельзя будет изменить позже!</Text>
        <form onSubmit={handleSubmit(submitEvent)}>
          <VStack spaceY={4}>
            <Field label="Название мероприятия">
              <Input {...register('name', { required: true })} placeholder="Введите название" />
            </Field>
            <Field label="Описание мероприятия">
              <Input {...register('description', { required: true })} placeholder="Введите описание" />
            </Field>
            {!eventId && <Button type="submit" colorPalette="teal" w="full">
              Создать мероприятие
            </Button>}
          </VStack>
        </form>

        {eventId && (
          <>
            <Separator my={6} />
            <Heading as="h2" size="md" mb={4}>
              Этапы мероприятия
            </Heading>
            {stages.length === 0 ? (
              <Text>Этапы пока не добавлены.</Text>
            ) : (
              stages.map((stage, index) => (
                <VStack
                  key={index}
                  spaceY={4}
                  w="full"
                  borderWidth="1px"
                  p={4}
                  borderRadius="md"
                  shadow="sm"
                >
                  <Text fontWeight="bold">{stage.name}</Text>
                  <Text>{stage.description}</Text>
                </VStack>
              ))
            )}
            <DialogRoot>
              <DialogTrigger asChild>
                <Button colorScheme="blue" w="full" mt={4}>
                  Добавить этап
                </Button>
              </DialogTrigger>
              <DialogContent>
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
                  <DialogCloseTrigger asChild>
                    <Button variant="outline">Отмена</Button>
                  </DialogCloseTrigger>
                </DialogFooter>
              </DialogContent>
            </DialogRoot>
          </>
        )}
      </Box>
    </Flex>
  );
};

const NewStageForm = ({ onSubmit }: { onSubmit: (data: CreateStage) => void }) => {
  const { register, handleSubmit } = useForm<CreateStage>();

  const handleFormSubmit: SubmitHandler<CreateStage> = (data) => {
    onSubmit(data);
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
        <Field label="Тип участников">
          <Input {...register('user_type', { required: true })} placeholder="Введите тип участников" />
        </Field>
        <Field label="Максимум участников">
          <Input
            type="number"
            {...register('max_participants', { required: true })}
            placeholder="Введите максимум участников"
          />
        </Field>
        <Field label="Дата начала">
          <Input
            type="date"
            {...register('date_start', { required: true })}
            placeholder="Выберите дату начала"
          />
        </Field>
        <Button type="submit" colorScheme="green" w="full">
          Добавить
        </Button>
      </VStack>
    </form>
  );
};

export default CreateEventComponent;
