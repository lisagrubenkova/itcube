import { Box, Heading, Text, Button, Flex } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const EventItem = (props: any) => {
  const { id, name, description } = props.props;

  return (
    <Box
      borderWidth="1px"
      borderRadius="md"
      p={4}
      bg="white"
      shadow="sm"
      _hover={{ shadow: 'md' }}
      transition="box-shadow 0.2s"
      key={id}
    >
      {/* Заголовок мероприятия */}
      <Heading as="h3" size="md" mb={2}>
        <Link to={`/events/${id}`}>{name}</Link>
      </Heading>

      {/* Описание мероприятия */}
      <Text mb={4} color="gray.600">
        {description || 'Описание отсутствует.'}
      </Text>

      {/* Кнопки */}
      <Flex justify="space-between" mt={4}>
      <Link to={`/editEvent/${id}`}>
        <Button
          colorPalette="blue"
          variant="outline"
          size="sm"
          onClick={() => console.log(`Редактировать событие с ID: ${id}`)}
        >
          Редактировать
        </Button>
        </Link>
        <Button
          colorPalette="teal"
          size="sm"
          onClick={() => console.log(`Просмотр заявок для события с ID: ${id}`)}
        >
          Заявки
        </Button>
      </Flex>
    </Box>
  );
};

export default EventItem;
