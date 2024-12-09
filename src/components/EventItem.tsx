import { Box, Heading, Text, Button, Flex } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react'
import { Context } from '../main'
import { DialogRoot, DialogTrigger, DialogActionTrigger, DialogBody, DialogCloseTrigger, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import EventService from '../services/EventService';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const EventItem = (props: any) => {
  const { id, name, description } = props.props;
  const {store} = useContext(Context)
  const [closeMessage, setCloseMessage] = useState('')

  async function closeEvent(id: string) {
    try {
      const response = await EventService.closeEvent(id)
      if (response.status == 200) {
        setCloseMessage('Мероприятие окончено!')
      }
    } catch (e) {
      console.log(e.message)
    }
  }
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
      <Link to={`/events/${id}`}>
      <Heading as="h3" size="md" mb={2} color='black'>
        {name}
      </Heading>

      <Text mb={4} color="gray.600">
        {description || 'Описание отсутствует.'}
      </Text>
      </Link>
      {store.user == 'admin' &&
      <Flex justify="end" mt={4} spaceX={{base:'0', md:'2'}} spaceY={{base:'2', md:'0'}} direction={{ base: "column", md: "row" }}>
       <Link to={`/reserveEvent/${id}`}>
        <Button
          variant="surface"
          colorPalette='green'
          onClick={() => console.log(`Редактировать событие с ID: ${id}`)}
        >
          Резерв
        </Button>
        </Link>
        <Link to={`/applicationsEvent/${id}`}>
        <Button
          colorPalette="green"
          variant='surface'
          onClick={() => console.log(`Просмотр заявок для события с ID: ${id}`)}
        >
          Заявки
        </Button>
        </Link>
        <DialogRoot role="alertdialog">
          <DialogTrigger asChild>
            <Button colorPalette="red" variant="surface" >
              Закрыть мероприятие
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Закрыть мероприятие</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <p>
                Вы действительно хотите закрыть мероприятие {name}?
              </p>
            </DialogBody>
            <DialogFooter>
              <DialogActionTrigger asChild>
                <Button variant="outline">Отмена</Button>
              </DialogActionTrigger>
              <Button colorPalette="red" variant="surface" onClick={() => closeEvent(id)}>
                Закрыть
              </Button>
            </DialogFooter>
            <Text pb='4' textAlign='center'>{closeMessage}</Text>
            <DialogCloseTrigger />
          </DialogContent>
        </DialogRoot>
      </Flex>}
    </Box>
  );
};

export default EventItem;
