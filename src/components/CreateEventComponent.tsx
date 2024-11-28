// import { Box, Button, Flex, Input, VStack, HStack, Separator, Heading } from '@chakra-ui/react';
// import { Field } from './ui/field';
// import { SubmitHandler, useForm } from 'react-hook-form';
// import { CreateEvent } from '../models/CreateEvent';
// import { CreateStage } from '../models/CreateStage';
// import EventService from '../services/EventService';
// import { useState } from 'react';
// import StageService from '../services/StageService';

// const CreateEventComponent = () => {
//   const { register, handleSubmit } = useForm<CreateEvent>();
//   const [stages, setStages] = useState<CreateStage[]>([]);
//   const [eventId, setEventId] = useState<string | null>(null);

//   const addStage = () => {
//     setStages([
//       ...stages,
//       {
//         name: '',
//         description: '',
//         user_type: '',
//         max_participants: '',
//         date_start: '',
//         event_id: eventId || '',
//       },
//     ]);
//   };

//   const updateStage = (index: number, field: keyof CreateStage, value: string) => {
//     const updatedStages = [...stages];
//     updatedStages[index][field] = value;
//     setStages(updatedStages);
//   };

//   const removeStage = (index: number) => {
//     setStages(stages.filter((_, i) => i !== index));
//   };

//   const submitEvent: SubmitHandler<CreateEvent> = async (data) => {
//     try {
//       const response = await EventService.createEvent(data);
//       setEventId(response.data.id);
//       console.log("Мероприятие создано")
//     } catch (error) {
//       console.log(error.message)
//     }
//   };

//   const submitStages = async () => {
//     if (!eventId) {
//       console.log('create event first')
//       return;
//     }

//     try {
//       for (const stage of stages) {
//         await StageService.createStage({ ...stage, event_id: eventId });
//       }
//      console.log('этап создан')
//       setStages([]);
//     } catch (error) {
//       console.log(error.message)
//     }
//   };

//   return (
//     <Flex w="100%" justify="center" p={6} bg="gray.50" minH="100vh">
//       <Box w="full" maxW="container.md" bg="white" p={6} borderRadius="md" shadow="md">
//         <Heading as="h1" size="lg" mb={6} textAlign="center">
//           Создать мероприятие
//         </Heading>
//         <form onSubmit={handleSubmit(submitEvent)}>
//           <VStack spaceY='4'>
//             <Field label="Название мероприятия">
//               <Input {...register('name', { required: true })} placeholder="Введите название" />
//             </Field>
//             <Field label="Описание мероприятия">
//               <Input {...register('description', { required: true })} placeholder="Введите описание" />
//             </Field>
//             <Button type="submit" colorPalette="green" w="full">
//               Создать мероприятие
//             </Button>
//           </VStack>
//         </form>

//         {eventId && (
//           <>
//             <Separator my={6} />
//             <Heading as="h2" size="md" mb={4}>
//               Этапы мероприятия
//             </Heading>
//             {stages.map((stage, index) => (
//               <VStack key={index} spaceY="4" w="full" borderWidth="1px" p={4} borderRadius="md" shadow="sm">
//                 <Field label="Название этапа">
//                   <Input
//                     value={stage.name}
//                     onChange={(e) => updateStage(index, 'name', e.target.value)}
//                     placeholder="Введите название этапа"
//                   />
//                 </Field>
//                 <Field label="Описание этапа">
//                   <Input
//                     value={stage.description}
//                     onChange={(e) => updateStage(index, 'description', e.target.value)}
//                     placeholder="Введите описание этапа"
//                   />
//                 </Field>
//                 <Field label="Тип пользователя">
//                   <Input onChange={(e) => updateStage(index, 'user_type', e.target.value)}
//                     placeholder="Введите тип участников"/>
//                 </Field>
//                 <Field label="Максимум участников">
//                   <Input
//                     type="number"
//                     value={stage.max_participants}
//                     onChange={(e) => updateStage(index, 'max_participants', e.target.value)}
//                     placeholder="Введите максимум участников"
//                   />
//                 </Field>
//                 <Field label="Дата начала">
//                   <Input
//                     type="date"
//                     value={stage.date_start}
//                     onChange={(e) => updateStage(index, 'date_start', e.target.value)}
//                   />
//                 </Field>
//                 <HStack justify="flex-end" w="full">
//                   <Button colorScheme="red" size="sm" onClick={() => removeStage(index)}>
//                     Удалить этап
//                   </Button>
//                 </HStack>
//               </VStack>
//             ))}
//             <Button colorScheme="blue" w="full" mt={4} onClick={addStage}>
//               Добавить этап
//             </Button>
//             <Button colorScheme="green" w="full" mt={4} onClick={submitStages}>
//               Сохранить этапы
//             </Button>
//           </>
//         )}
//       </Box>
//     </Flex>
//   );
// };

// export default CreateEventComponent;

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

const CreateEventComponent = () => {
  const { register, handleSubmit } = useForm<CreateEvent>();
  const [stages, setStages] = useState<CreateStage[]>([]);
  const [eventId, setEventId] = useState<string | null>(null);

  // Load stages for the created event
  useEffect(() => {
    const fetchStages = async () => {
      if (!eventId) return;
      try {
        const response = await EventService.getEvent(eventId);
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
    <Flex w="100%" justify="center" p={6} bg="gray.50" minH="100vh">
      <Box w="full" maxW="container.md" bg="white" p={6} borderRadius="md" shadow="md">
        <Heading as="h1" size="lg" mb={6} textAlign="center">
          Создать мероприятие
        </Heading>
        <form onSubmit={handleSubmit(submitEvent)}>
          <VStack spaceY={4}>
            <Field label="Название мероприятия">
              <Input {...register('name', { required: true })} placeholder="Введите название" />
            </Field>
            <Field label="Описание мероприятия">
              <Input {...register('description', { required: true })} placeholder="Введите описание" />
            </Field>
            <Button type="submit" colorScheme="green" w="full">
              Создать мероприятие
            </Button>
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
