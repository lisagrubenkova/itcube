import { Box, Button, Heading, HStack, Separator, VStack, Text, ProgressCircleRoot} from '@chakra-ui/react'
import EventService from '../services/EventService'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { CreateEvent } from '@/models/CreateEvent'
import { StageResponse } from '@/models/response/StageResponse'
import { ProgressCircleRing } from '../components/ui/progress-circle'
import { useContext } from 'react'
import { Context } from '../main'
import { UserInfo } from '../models/response/UserInfo'
import { MdArrowBack } from 'react-icons/md'
// import VisitService from '../services/VisitService'
import ParticipantCard from '../components/ParticipantCard'

const EventIDPage = () => {
    const params = useParams()
    const navigate = useNavigate()
    const [event, setEvent] = useState<CreateEvent>()
    const {store} = useContext(Context)
    const [stages, setStages] = useState<StageResponse[]>([])
    const [participants, setParticipants] = useState<UserInfo[]>([])
    const [showParticipants, setShowParticipants] = useState<boolean>()
    async function fetchEvent(id: string) {
      try {
        const response = await EventService.getEvent(id, true)
        setEvent(response.data.events)
        setStages(response.data.events.stages)
        setParticipants(response.data.users)
      } catch (e) {
        console.log(e)
      }
    }

    useEffect(() => {
      if (params.id) {
        fetchEvent(params.id);
      } 
    }, [params.id]);
    
  return (
    
       <Box borderWidth="1px" borderRadius="md" p={6} bg="white" shadow="md" maxW="container.md" ml='4' mr='4'>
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
            </Box>
          ))}
        </VStack>
      ) : (
        <Text fontSize="sm" color="gray.500">
          Этапы отсутствуют.
        </Text>
      )}

       <HStack justify="end" spaceX="2" m={8}>
       { store.user == 'admin' && <Link to={`/editEvent/${params.id}`}>
          <Button colorPalette='blue' variant='surface'>
            Редактировать
          </Button>
        </Link>}
        <Button colorPalette='green' variant='surface' onClick={() => setShowParticipants(true)}>
          Посмотреть участников
        </Button>
      </HStack>
      {showParticipants && <Box spaceX='4' ml='6' mr='6'>
        <Separator/>
        {participants.length > 0 ? (
          participants.map((participant) => (
            <ParticipantCard
            key={participant.participant_identification_number}
            participant={participant}
            eventId={String(params.id)}
          />
          ))
        ) : <Text fontSize="sm" color="gray.500">
        Участников пока нет
      </Text>}
        </Box>}
    </Box>

  )
}

export default EventIDPage