import { Flex, Text, VStack, Box, Heading, Button } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Checkbox } from '../components/ui/checkbox';
import { ReserveResponse } from '../models/response/ReserveResponse';
import ReserveService from '../services/ReserveService';
import { MdArrowBack } from 'react-icons/md';
import { ProgressCircleRing, ProgressCircleRoot } from '../components/ui/progress-circle';

const ReservePage = () => {
  const params = useParams();
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [apps, setApps] = useState<ReserveResponse[]>([]);
  const [selectedApps, setSelectedApps] = useState<number[]>([]);

  async function setApplications(ids:number[]) {
    try {
        await ReserveService.reserveToApp(ids)
        setApps((prevApps) => prevApps.filter((app) => !ids.includes(app.reserve_id)));
        setSelectedApps([])
    } catch (e) {
        console.log(e.message)
    }
  }

  async function fetchApps(id: string) {
    try {
      setIsLoading(true)
      const response = await ReserveService.getReserve(id);
      console.log(response.data)
      setApps(response.data);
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
          Резерв заявок на мероприятие
        </Heading>

        {apps.length > 0 ? (
          apps.map((app) => (
            <Box
              key={app.reserve_id}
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
              <Link to={`/user/${app.participant_id}`}>
                <Text fontWeight="bold" color="teal.700">
                  ID: {app.participant_id}
                </Text>
            </Link>
                <Text color="gray.700">
                  {app.first_name} {' '}
                  {app.last_name}
                </Text>
              </VStack>
              <Checkbox
                value={String(app.reserve_id)}
                checked={selectedApps.includes(app.reserve_id)}
                onChange={() => handleCheckboxChange(app.reserve_id)}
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
        onClick={() => setApplications(selectedApps)}>Пригласить</Button>
      </VStack>
    </Flex>
  );
};

export default ReservePage;
