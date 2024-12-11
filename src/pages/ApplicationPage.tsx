import { Flex, Text, VStack, Box, Heading, Button } from '@chakra-ui/react';
import ApplicationService from '../services/ApplicationService';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Checkbox } from '../components/ui/checkbox';
import { AppResponse } from '@/models/response/AppResponse';
import { MdArrowBack } from 'react-icons/md';
import { ProgressCircleRing, ProgressCircleRoot } from '../components/ui/progress-circle';

const ApplicationPage = () => {
  const params = useParams();
  const navigate = useNavigate()
  const [apps, setApps] = useState<AppResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false)
  const [selectedApps, setSelectedApps] = useState<number[]>([]);

  async function setApplications(ids:number[]) {
    try {
        await ApplicationService.confirmApplication(ids)
        setApps((prevApps) => prevApps.filter((app) => !ids.includes(app.id)));
        setSelectedApps([])
    } catch (e) {
        console.log(e.message)
    }
  }

  async function fetchApps(id: string) {
    try {
      setIsLoading(true)
      const response = await ApplicationService.getApplications(id);
      setApps(response.data.applications);
    } catch (e) {
      console.log('Ошибка загрузки заявок', e);
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (params.id) {
      fetchApps(params.id);
    }
  }, [params.id]);

  const handleCheckboxChange = (id: number) => {
    setSelectedApps((prev) =>
      prev.includes(id) ? prev.filter((appId) => appId !== id) : [...prev, id]
    );
  };

  async function AppToReserve(id: number) {
    try {
      await ApplicationService.appToReserve(id)
      if (params.id) {
        fetchApps(params.id);
      }
      
  } catch (e) {
      console.log(e.message)
  }
  }
  return (
    isLoading ? 
    <Flex h='100vh' alignItems='center' justifyContent="center">
  <ProgressCircleRoot alignSelf='center' value={null} size="sm">
    <ProgressCircleRing cap="round" />
  </ProgressCircleRoot>
  </Flex> :
    <Flex direction="column" align="center" w="100%" p="6">
      <Button alignSelf='flex-start' variant="outline" onClick={() => navigate(-1)}>
          <MdArrowBack />
          Назад
        </Button>
      <VStack spaceY="6" w="80%">
        <Heading size="lg" textAlign="center" color="teal.600">
          Заявки на мероприятие
        </Heading>

        {apps.length > 0 ? (
          apps.map((app) => (
            <Box
              key={app.id}
              w="100%"
              p="4"
              borderWidth="1px"
              borderRadius="lg"
              boxShadow="sm"
              _hover={{ boxShadow: 'md', bg: 'gray.50' }}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
            >
              <VStack align="start" spaceY="1">
              <Link to={`/user/${app.participant.id}`}>
                <Text fontWeight="bold" color="teal.700">
                  ID: {app.participant.id}
                </Text>
            </Link>
                <Text color="gray.700">
                  {app.participant.first_name} {app.participant?.second_name}{' '}
                  {app.participant.last_name}
                </Text>
                <Text>
            <b>Этап: </b>{app.event.stage.name} 
        </Text>
        <Button colorPalette='red' variant='surface' onClick={() => {AppToReserve(app.id)}}>В резерв</Button>
              </VStack>
              <Checkbox
                value={String(app.id)}
                checked={selectedApps.includes(app.id)}
                onChange={() => handleCheckboxChange(app.id)}
                size="lg"
                colorScheme="teal"
              />
            </Box>
          ))
        ) : (
          <Text textAlign="center" color="gray.500" fontStyle="italic">
            Заявок пока нет.
          </Text>
        )}
        <Button disabled={selectedApps.length === 0}
        colorPalette='teal'
        onClick={() => setApplications(selectedApps)}>Принять заявки</Button>
      </VStack>
    </Flex>
  );
};

export default ApplicationPage;
