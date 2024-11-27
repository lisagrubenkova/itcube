// // import { Box, Button, Flex, Input, Text, VStack } from '@chakra-ui/react'
// // import { Field } from './ui/field';
// // import { SubmitHandler, useForm } from 'react-hook-form';
// // import { CreateEvent } from '../models/CreateEvent';
// // import EventService from '../services/EventService';

// // const CreateEventComponent = () => {
// //   const style = {
// //     display: 'flex',
// //     justifyContent: 'center'
// // }
// // const {
// //   register,
// //   handleSubmit,
// // } = useForm<CreateEvent>()

// // const submit: SubmitHandler<CreateEvent> = (data) => {
// //   EventService.createEvent(data)
// // }
// //   return (
// //     <Flex w='100%' justify='center'>
// //         <Box>
// //           <Text>Создать мероприятие</Text>
// //           <form onSubmit={handleSubmit(submit)} style={style}>
// //             <VStack gap="1">
// //             <Field label='Название'>
// //                 <Input {...register('name', {required: true})}/>
// //             </Field>
// //             <Field label='Описание'>
// //                 <Input {...register('description', {required: true})}/>
// //             </Field>
// //             <Button type="submit">Submit</Button>
// //             </VStack>
// //         </form>
// //         </Box>
// //     </Flex>
// //   )
// // }

// // export default CreateEventComponent

// import { Box, Button, Flex, Input, Text, VStack, Select, HStack } from '@chakra-ui/react';
// import { Field } from './ui/field';
// import { SubmitHandler, useForm } from 'react-hook-form';
// import { CreateEvent } from '../models/CreateEvent';
// import { CreateStage } from '../models/CreateStage';
// import EventService from '../services/EventService';
// import { useState } from 'react';
// import StageService from '../services/StageService';

// const CreateEventComponent = () => {
//   const { register, handleSubmit, reset } = useForm<CreateEvent>();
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
//         data_start: '',
//         event_id: eventId || '', // Используем `event_id`, если он уже существует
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
//       setEventId(response.data.id); // Сохраняем ID события после создания
//     } catch (error) {
//       console.error('Ошибка создания события:', error);
//     }
//   };

//   const submitStages = async () => {
//     if (!eventId) {
//       alert('Сначала создайте событие!');
//       return;
//     }

//     try {
//       for (const stage of stages) {
//         await StageService.createStage({ ...stage, event_id: eventId });
//       }
//       alert('Этапы успешно добавлены!');
//       setStages([]); // Очистить этапы после успешного добавления
//     } catch (error) {
//       console.error('Ошибка добавления этапов:', error);
//     }
//   };

//   return (
//     <Flex w="100%" justify="center">
//       <Box>
//         <Text>Создать мероприятие</Text>
//         <form onSubmit={handleSubmit(submitEvent)} style={{ display: 'flex', justifyContent: 'center' }}>
//           <VStack gap="4" w="80%">
//             <Field label="Название мероприятия">
//               <Input {...register('name', { required: true })} />
//             </Field>
//             <Field label="Описание мероприятия">
//               <Input {...register('description', { required: true })} />
//             </Field>
//             <Button type="submit" colorScheme="green">
//               Создать мероприятие
//             </Button>
//           </VStack>
//         </form>

//         {eventId && (
//           <>
//             <Text fontWeight="bold" mt="8">
//               Этапы мероприятия
//             </Text>
//             {stages.map((stage, index) => (
//               <VStack key={index} gap="2" w="100%" borderWidth="1px" p="4" borderRadius="md">
//                 <Field label="Название этапа">
//                   <Input
//                     value={stage.name}
//                     onChange={(e) => updateStage(index, 'name', e.target.value)}
//                     required
//                   />
//                 </Field>
//                 <Field label="Описание этапа">
//                   <Input
//                     value={stage.description}
//                     onChange={(e) => updateStage(index, 'description', e.target.value)}
//                     required
//                   />
//                 </Field>
//                 <Field label="Тип пользователя">
//                   <input
//                   type="select"
//                     value={stage.user_type}
//                     onChange={(e) => updateStage(index, 'user_type', e.target.value)}
//                     required
//                   >
//                     <option value="">Выберите тип</option>
//                     <option value="schoolboy">Школьник</option>
//                     <option value="student">Студент</option>
//                     <option value="adult">Взрослый</option>
//                   </input>
//                 </Field>
//                 <Field label="Максимум участников">
//                   <Input
//                     type="number"
//                     value={stage.max_participants}
//                     onChange={(e) => updateStage(index, 'max_participants', e.target.value)}
//                     required
//                   />
//                 </Field>
//                 <Field label="Дата начала">
//                   <Input
//                     type="date"
//                     value={stage.data_start}
//                     onChange={(e) => updateStage(index, 'data_start', e.target.value)}
//                     required
//                   />
//                 </Field>
//                 <HStack justify="flex-end" w="100%">
//                   <Button colorScheme="red" size="sm" onClick={() => removeStage(index)}>
//                     Удалить этап
//                   </Button>
//                 </HStack>
//               </VStack>
//             ))}
//             <Button colorScheme="blue" onClick={addStage}>
//               Добавить этап
//             </Button>

//             <Button colorScheme="green" mt="4" onClick={submitStages}>
//               Сохранить этапы
//             </Button>
//           </>
//         )}
//       </Box>
//     </Flex>
//   );
// };

// export default CreateEventComponent;

import { Box, Button, Flex, Input, VStack, HStack, Separator, Heading } from '@chakra-ui/react';
import { Field } from './ui/field';
import { SubmitHandler, useForm } from 'react-hook-form';
import { CreateEvent } from '../models/CreateEvent';
import { CreateStage } from '../models/CreateStage';
import EventService from '../services/EventService';
import { useState } from 'react';
import StageService from '../services/StageService';

const CreateEventComponent = () => {
  const { register, handleSubmit } = useForm<CreateEvent>();
  const [stages, setStages] = useState<CreateStage[]>([]);
  const [eventId, setEventId] = useState<string | null>(null);

  const addStage = () => {
    setStages([
      ...stages,
      {
        name: '',
        description: '',
        user_type: '',
        max_participants: '',
        date_start: '',
        event_id: eventId || '',
      },
    ]);
  };

  const updateStage = (index: number, field: keyof CreateStage, value: string) => {
    const updatedStages = [...stages];
    updatedStages[index][field] = value;
    setStages(updatedStages);
  };

  const removeStage = (index: number) => {
    setStages(stages.filter((_, i) => i !== index));
  };

  const submitEvent: SubmitHandler<CreateEvent> = async (data) => {
    try {
      const response = await EventService.createEvent(data);
      setEventId(response.data.id);
      console.log("Мероприятие создано")
    } catch (error) {
      console.log(error.message)
    }
  };

  const submitStages = async () => {
    if (!eventId) {
      console.log('create event first')
      return;
    }

    try {
      for (const stage of stages) {
        await StageService.createStage({ ...stage, event_id: eventId });
      }
     console.log('этап создан')
      setStages([]);
    } catch (error) {
      console.log(error.message)
    }
  };

  return (
    <Flex w="100%" justify="center" p={6} bg="gray.50" minH="100vh">
      <Box w="full" maxW="container.md" bg="white" p={6} borderRadius="md" shadow="md">
        <Heading as="h1" size="lg" mb={6} textAlign="center">
          Создать мероприятие
        </Heading>
        <form onSubmit={handleSubmit(submitEvent)}>
          <VStack spaceY='4'>
            <Field label="Название мероприятия">
              <Input {...register('name', { required: true })} placeholder="Введите название" />
            </Field>
            <Field label="Описание мероприятия">
              <Input {...register('description', { required: true })} placeholder="Введите описание" />
            </Field>
            <Button type="submit" colorPalette="green" w="full">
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
            {stages.map((stage, index) => (
              <VStack key={index} spaceY="4" w="full" borderWidth="1px" p={4} borderRadius="md" shadow="sm">
                <Field label="Название этапа">
                  <Input
                    value={stage.name}
                    onChange={(e) => updateStage(index, 'name', e.target.value)}
                    placeholder="Введите название этапа"
                  />
                </Field>
                <Field label="Описание этапа">
                  <Input
                    value={stage.description}
                    onChange={(e) => updateStage(index, 'description', e.target.value)}
                    placeholder="Введите описание этапа"
                  />
                </Field>
                <Field label="Тип пользователя">
                  <Input onChange={(e) => updateStage(index, 'user_type', e.target.value)}
                    placeholder="Введите тип участников"/>
                </Field>
                <Field label="Максимум участников">
                  <Input
                    type="number"
                    value={stage.max_participants}
                    onChange={(e) => updateStage(index, 'max_participants', e.target.value)}
                    placeholder="Введите максимум участников"
                  />
                </Field>
                <Field label="Дата начала">
                  <Input
                    type="date"
                    value={stage.date_start}
                    onChange={(e) => updateStage(index, 'date_start', e.target.value)}
                  />
                </Field>
                <HStack justify="flex-end" w="full">
                  <Button colorScheme="red" size="sm" onClick={() => removeStage(index)}>
                    Удалить этап
                  </Button>
                </HStack>
              </VStack>
            ))}
            <Button colorScheme="blue" w="full" mt={4} onClick={addStage}>
              Добавить этап
            </Button>
            <Button colorScheme="green" w="full" mt={4} onClick={submitStages}>
              Сохранить этапы
            </Button>
          </>
        )}
      </Box>
    </Flex>
  );
};

export default CreateEventComponent;
