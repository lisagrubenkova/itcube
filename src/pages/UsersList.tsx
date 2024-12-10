import { ProgressCircleRing } from '../components/ui/progress-circle';
import { UserInfo } from '../models/response/UserInfo';
import UserService from '../services/UserService';
import { Flex, ProgressCircleRoot, Heading, VStack, Text, Box, Badge, Input } from '@chakra-ui/react';
import {useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const UsersList = () => {
    const [users, setUsers] = useState<UserInfo[]>([]);
    const [isLoading, setIsLoading] = useState(false)
    const [searchTerm, setSearchTerm] = useState('');
    
    const fetchUsers = async () => {
      try {
        setIsLoading(true)
        const response = await UserService.getUsers();
        setUsers(response.data.users);
        console.log(response.data)
      } catch (error) {
        console.error('Ошибка загрузки мероприятий:', error);
      } finally {
        setIsLoading(false)
      }
    };
  
    useEffect(() => {
      fetchUsers();
    }, []);
  

    const filteredUsers = users.filter(user =>
        `${user.first_name} ${user.last_name}`.toLowerCase().includes(searchTerm.toLowerCase())
    );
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
          <Heading color='black' as="h1" size="lg">
            Зарегистрированные участники
          </Heading>
        </Flex>
  
        <Flex w="full" maxW="container.md" mb={6}>
                    <Input
                        placeholder="Поиск по имени и фамилии"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        bg="white"
                        borderColor="gray.300"
                        size="md"
                    />
                </Flex>
                
        <VStack
          w="full"
          maxW="container.md"
          spaceY="4"
          align="stretch"
        >
          {filteredUsers.length > 0 && !isLoading ? (
            filteredUsers.map((user) => ( !user.deleted_at &&
                <Box
                    borderWidth="1px"
                    borderRadius="md"
                    p={4}
                    bg="white"
                    shadow="sm"
                    _hover={{ shadow: 'md' }}
                    transition="box-shadow 0.2s"
                    key={user.id}
    >
      <Link to={`/user/${user.id}`}>
      <Flex align="center" justify="space-between" w="100%">
      <Heading as="h3" size="md" mb={2} color='black'>
        {user.first_name } {user.last_name}
      </Heading>
      {user.is_vip && <Badge colorPalette="yellow">VIP</Badge>}
      </Flex>
      <Text mb={2} color="gray.600">
        <b>Номер телефона: </b> {user.phone_number}
      </Text>
      <Text mb={2} color="gray.600">
        <b>Тип: </b> {user.type == 'adult' ? 'Взрослый' : user.type == 'schoolboy' ? 'Школьник' : user.type == 'student' ? 'Студент' : 'Не указано'}
      </Text>
      </Link>
    </Box>
            ))
          ) : (
            <Text
              textAlign="center"
              color="gray.500"
              fontStyle="italic"
            >
              Никто пока не зарегистрировался
            </Text>
          )}
        </VStack>
      </Flex>
    );
}

export default UsersList