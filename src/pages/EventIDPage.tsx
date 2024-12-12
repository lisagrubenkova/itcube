import { Box, Button, Heading, Input, Separator, VStack, Text, ProgressCircleRoot, Flex} from '@chakra-ui/react'
import EventService from '../services/EventService'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { CreateEvent } from '@/models/CreateEvent'
import { StageResponse } from '@/models/response/StageResponse'
import { ProgressCircleRing } from '../components/ui/progress-circle'
import { useContext } from 'react'
import { Context } from '../main'
import { MdArrowBack } from 'react-icons/md'
import ParticipantCard from '../components/ParticipantCard'
import VisitService from '../services/VisitService'
import { Participant } from '../models/response/VisitList'
import { DialogActionTrigger, DialogBody, DialogCloseTrigger, DialogContent, DialogFooter, DialogHeader, DialogRoot, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import ApplicationService from '../services/ApplicationService'

const EventIDPage = () => {
    const params = useParams()
    const navigate = useNavigate()
    const [event, setEvent] = useState<CreateEvent>()
    const {store} = useContext(Context)
    const [stages, setStages] = useState<StageResponse[]>([])
    const [participants, setParticipants] = useState<Participant[]>([])
    const [showParticipants, setShowParticipants] = useState<boolean>(false)
    const [searchQuery, setSearchQuery] = useState<string>('');
    const participantsSectionRef = useRef<HTMLDivElement | null>(null);
    const [count, setCount] = useState<number>()
    const [participantId, setParticipantId] = useState<string>()
    const [succesMessage, setSuccesMessage] = useState<string>()

    const fetchParticipants = async (status: boolean) => {
      try {
        const response = await VisitService.getVisits(params.id!, status)
        console.log(response.data)
        setParticipants(response.data.participant);
        setCount(response.data.count)
        setShowParticipants(true); 
      } catch (error) {
        console.error('Ошибка загрузки участников:', error);
      }
    };

    const addParticipantToStage = async (stageId:number, eventId:number, participantId:number) => {
      try {
        console.log(eventId, stageId, participantId)
        await ApplicationService.addParticipant(eventId, stageId, participantId);
        setParticipantId(""); // Очистка поля после успешного добавления
        setSuccesMessage('Участник был успешно добавлен!')
      } catch (error) {
        console.log(error);
        
      }
    };

    useEffect(() => {
      if (showParticipants && participantsSectionRef.current) {
        participantsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, [showParticipants]);

    async function fetchEvent(id: string) {
      try {
        const response = await EventService.getEvent(id, true)
        setEvent(response.data.events)
        setStages(response.data.events.stages)
      } catch (e) {
        console.log(e)
      }
    }

    useEffect(() => {
      if (params.id) {
        fetchEvent(params.id);
      } 
    }, [params.id]);
    
    const filteredParticipants = participants.filter((participant) =>
      `${participant.first_name} ${participant.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
    );
  return (
    
       <Box borderWidth="1px" borderRadius="md" p={6} bg="white" shadow="md" maxW="container.md" m='6'>
         <Button mb='4' variant="outline" onClick={() => navigate(-1)}>
          <MdArrowBack />
          Назад
        </Button>
      { event ? (<Heading as="h2" size="lg" mb={4}>
        {event.name || 'Имя отсутствует'}
      </Heading>)
      : (<ProgressCircleRoot value={null} size="sm">
        <ProgressCircleRing cap="round" />
      </ProgressCircleRoot>)}
      { event ? (<Text fontSize="md" mb={6} color="gray.600">
        {event.description || 'Описание отсутствует.'}
      </Text>)
      : (<ProgressCircleRoot value={null} size="sm">
        <ProgressCircleRing cap="round" />
      </ProgressCircleRoot>)}

      <Separator mb={4} />
      <Heading as="h3" size="md" mb={4}>
        Этапы
      </Heading>
      {stages.length > 0 ? (
        <VStack align="stretch" spaceY={4}>
          {stages.map((stage) => (
            !stage.deleted_at &&
            <Box key={stage.id} borderWidth="1px" borderRadius="md" p={4} bg="gray.50">
              <Heading as="h4" size='sm' mb={2}>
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
              <DialogRoot role="alertdialog">
                <DialogTrigger asChild>
                <Button colorPalette="green" variant="surface" onClick={() => {setSuccesMessage('')}}>
                    Добавить пользователя
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Добавить пользователя</DialogTitle>
                  </DialogHeader>
                  <DialogBody>
                  <Input
                    type='number'
                    placeholder="Введите ID участника"
                    value={participantId}
                    onChange={(e) => setParticipantId(e.target.value)}
                    mb={4}
                  />
                  </DialogBody>
                  <DialogFooter>
                    <DialogActionTrigger asChild>
                      <Button variant="outline">Отмена</Button>
                    </DialogActionTrigger>
                    <Button onClick={ () => {
                      if (participantId) {
                        addParticipantToStage(stage.id, Number(params.id!), Number(participantId));
                      } else {
                        alert('Введите ID участника');
                      }
                    }}>Добавить участника</Button>
                    <Text color='green' fontSize='12px'>{succesMessage}</Text>
                  </DialogFooter>
                  <DialogCloseTrigger />
                </DialogContent>
              </DialogRoot>
              
            </Box>
          ))}
        </VStack>
      ) : (
        <Text fontSize="sm" color="gray.500">
          Этапы отсутствуют.
        </Text>
      )}

       <Flex spaceX={{base:'0', md:'2'}} spaceY={{base:'2', md:'0'}} direction={{ base: "column", md: "row" }} justify='end' m={8}>
       { store.user == 'admin' && <Link to={`/editEvent/${params.id}`}>
          <Button colorPalette='blue' variant='surface'>
            Редактировать
          </Button>
        </Link>}
         <Button colorPalette="green" variant="surface" onClick={() => fetchParticipants(true)}>
          Кто уже пришел
        </Button>
        <Button colorPalette="red" variant="surface" onClick={() => fetchParticipants(false)}>
          Кто еще не пришел
        </Button>
      </Flex>
      {showParticipants && <Box ref={participantsSectionRef} minH='80vh' ml={{base:'0', md:'6'}} mr={{base:'0', md:'6'}}>
        <Separator/>
        <Text m='6'><b>Всего: </b> {count}</Text>
        <Separator/>
        <Input
            color='black'
            placeholder="Поиск участников по имени и фамилии"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            mb={4}
            mt={4}
          />
          {filteredParticipants.length > 0 ? (
            filteredParticipants.map((participant) => (
            <ParticipantCard
            key={participant.id}
            participant={participant}
            eventId={String(params.id)}
          />
          ))
        ) : <Text textAlign='center' fontSize="sm" color="gray.500">
        Участники с таким именем не найдены
      </Text>}
        </Box>}
    </Box>

  )
}

export default EventIDPage