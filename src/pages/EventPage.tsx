import { useContext, useEffect, useState } from 'react';
import { Flex, Button, Text, Heading, VStack, ProgressCircleRoot } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import EventService from '../services/EventService';
import EventItem from '../components/EventItem';
import { ProgressCircleRing } from '../components/ui/progress-circle';
import { EventResponse } from '@/models/response/EventResponse';
import { Context } from '../main';

const EventPage = () => {
  const [events, setEvents] = useState<EventResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate();
  const {store} = useContext(Context)
  
  const fetchEvents = async () => {
    try {
      setIsLoading(true)
      const response = await EventService.getEvents();
      setEvents(response.data.events);
    } catch (error) {
      console.error('Ошибка загрузки мероприятий:', error);
    } finally {
      setIsLoading(false)
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return ( isLoading ? 
    <Flex h='100vh' alignItems='center' justifyContent="center">
  <ProgressCircleRoot alignSelf='center' value={null} size="sm">
    <ProgressCircleRing cap="round" />
  </ProgressCircleRoot>
  </Flex> :
    <Flex
      direction="column"
      align="center"
      justify="flex-start"
      minH="100vh"
      p={6}
      bg="gray.50"
    >
      <Flex
        w="full"
        maxW="container.md"
        justify="space-between"
        align="center"
        bg="white"
        p={4}
        mb={6}
        alignSelf='flex-start'
      >
        <Heading color='black' as="h1" size={{base:'md', md:"lg"}}>
          Мероприятия
        </Heading>
        { store.user == 'admin' && <Button
          colorPalette="teal"
          onClick={() => navigate('/createEvent')}
        >
          Создать мероприятие
        </Button>}
      </Flex>

      <VStack
        w="full"
        maxW="container.md"
        spaceY="4"
        align="stretch"
      >
        {events.length > 0 && !isLoading ? (
          events.map((event) => (
              <EventItem key={event.id} props={event} /> 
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
