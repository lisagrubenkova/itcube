import { useEffect, useState } from 'react';
import { Flex, Box, Text, Heading, VStack } from '@chakra-ui/react';
// import { useNavigate } from 'react-router-dom';
import EventService from '../services/EventService';
import EventItem from '../components/EventItem';

const EventPage = () => {
  const [events, setEvents] = useState([]);
//   const navigate = useNavigate();

  // Функция для получения мероприятий
  const fetchPosts = async () => {
    try {
      const response = await EventService.getEvents();
      setEvents(response.data.events);
    } catch (error) {
      console.error('Ошибка загрузки мероприятий:', error);
    }
  };

  // Вызов fetchPosts при монтировании компонента
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      minH="100vh"
      p={4}
      bg="gray.50"
    >
      {/* Заголовок и кнопка */}
      <Flex
        w="full"
        maxW="container.md"
        justify="space-between"
        align="center"
        bg="white"
        p={4}
        mb={6}
      >
        <Heading as="h1" size="lg">
          Мероприятия
        </Heading>
        {/* <Button
          colorPalette="teal"
          onClick={() => navigate('/createEvent')}
        >
          Создать мероприятие
        </Button> */}
      </Flex>

      {/* Список мероприятий */}
      <VStack
        w="full"
        maxW="container.md"
        spaceY="4"
        align="stretch"
      >
        {events.length > 0 ? (
          events.map((event) => (
            <Box
            >
              <EventItem props={event} /> 
            </Box>
          ))
        ) : (
          <Text
            textAlign="center"
            color="gray.500"
            fontStyle="italic"
          >
            Мероприятий пока нет. Создайте новое мероприятие, нажав на кнопку выше.
          </Text>
        )}
      </VStack>
    </Flex>
  );
};

export default EventPage;
