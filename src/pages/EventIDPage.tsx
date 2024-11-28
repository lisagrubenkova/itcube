import { Box, Button, Heading, HStack, Separator, VStack, Text, ProgressCircleRoot } from '@chakra-ui/react'
import EventService from '../services/EventService'
import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { CreateEvent } from '@/models/CreateEvent'
import { StageResponse } from '@/models/response/StageResponse'
import { ProgressCircleRing } from '../components/ui/progress-circle'

const EventIDPage = () => {
    const params = useParams()
    const [event, setEvent] = useState<CreateEvent>()
    const [stages, setStages] = useState<StageResponse[]>([])
    async function fetchEvent(id: string) {
      try {
        const response = await EventService.getEvent(id)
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
    
  return (
    <>
       <Box borderWidth="1px" borderRadius="md" p={6} bg="white" shadow="md" maxW="container.md">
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
            <Box key={stage.id} borderWidth="1px" borderRadius="md" p={4} bg="gray.50">
              <Heading as="h4" size="sm" mb={2}>
                {stage.name}
              </Heading>
              <Text fontSize="sm" color="gray.600">
                {stage.description || 'Описание этапа отсутствует.'}
              </Text>
            </Box>
          ))}
        </VStack>
      ) : (
        <Text fontSize="sm" color="gray.500">
          Этапы отсутствуют.
        </Text>
      )}

      <HStack justify="end" spaceX="2" mt={8}>
        <Link to={`/editEvent/${params.id}`}>
          <Button>
            Редактировать
          </Button>
        </Link>
        <Link to={`/applicationsEvent/${params.id}`}>
        <Button onClick={() => console.log('')}>
          Заявки
        </Button>
        </Link>
        <Link to={`/reserveEvent/${params.id}`}>
        <Button onClick={() => console.log('')}>
          Резерв
        </Button>
        </Link>
        <Button colorPalette="red" onClick={() => console.log('')}>
          Закрыть
        </Button>
      </HStack>
    </Box>
    </>
  )
}

export default EventIDPage