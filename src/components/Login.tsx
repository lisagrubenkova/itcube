// /* eslint-disable react-refresh/only-export-components */
// import { Box, Button, Input, VStack, Text } from '@chakra-ui/react'
// import { Field } from './ui/field';
// import {SubmitHandler, useForm} from 'react-hook-form' 
// import {  useContext, useState } from 'react';
// import { observer } from 'mobx-react-lite'
// import { Context } from '../main'
// import { CreateAdmin } from '@/models/CreateAdmin';
// import { PasswordInput } from './ui/password-input';
// import { useNavigate } from 'react-router-dom';
// import NavBar from './NavBar';


// const style = {
//     display: 'flex',
//     justifyContent: 'center'
// }



// const Login = () => {
//     const [showError, setShowError] = useState(false)
//     const {store} = useContext(Context)
//     const navigate = useNavigate()
//     const {
//         register,
//         handleSubmit,
//       } = useForm<CreateAdmin>()
    
//       const submit: SubmitHandler<CreateAdmin> = async (data) => {
//         const response = await store.login(data.username, data.password)
//         if (response.status == 200) {
//             navigate('/events')
//         } else {
//             setShowError(true)
//     }
//     }
//   return (
//     <Box h='100vh'>
//     <NavBar/>
//         <form onSubmit={handleSubmit(submit)} style={style}>
//             <VStack gap="1" w="50%">
//             <Field label='Имя'>
//                 <Input {...register('username', {required: true})}/>
//             </Field>
//             <Field label='Пароль'>
//                 <PasswordInput {...register('password', {required: true})}/>
//             </Field>
//             {showError && <Text fontSize='12px' color='tomato'>Неправильный логин или пароль</Text>}
//             <Button type="submit">Войти</Button>
//             </VStack>
//         </form>
//     </Box>
//   )
// }

// export default observer(Login)
/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack, Text,  Heading } from '@chakra-ui/react';
import { Field } from './ui/field';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useContext, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Context } from '../main';
import { CreateAdmin } from '@/models/CreateAdmin';
import { PasswordInput } from './ui/password-input';
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';

const Login = () => {
  const [showError, setShowError] = useState(false);
  const { store } = useContext(Context);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
  } = useForm<CreateAdmin>();

  const submit: SubmitHandler<CreateAdmin> = async (data) => {
    const response = await store.login(data.username, data.password);
    if (response.status === 200) {
      navigate('/events');
    } else {
      setShowError(true);
    }
  };

  return (
    <Box h='100vh' bg='gray.50'>
      <NavBar />
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        p={{ base: 4, md: 8 }}
      >
        <form onSubmit={handleSubmit(submit)} style={{ width: '100%', maxWidth: '400px' }}>
          <VStack
            spaceY={6}
            bg='white'
            p={8}
            borderRadius="md"
            boxShadow="lg"
            alignItems="stretch"
            w="full"
            border="1px solid #e2e8f0"
          >
            <Heading as="h1" size="lg" color="teal.600" textAlign="center">
              Вход в систему
            </Heading>

            <Field color='black' label='Имя'>
              <Input
                {...register('username', { required: true })}
                placeholder="Введите имя пользователя"
                color='black'
                size="lg"
                bg='gray.100'
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </Field>

            <Field color='black' label='Пароль'>
              <PasswordInput
                {...register('password', { required: true })}
                placeholder="Введите пароль"
                size="lg"
                color='black'
                bg='gray.100'
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </Field>

            {showError && (
              <Text fontSize="sm" color="tomato" textAlign="center">
                Неправильный логин или пароль
              </Text>
            )}

            <Button
              type="submit"
              colorPalette="black"
              size="lg"
              w="full"
              _hover={{ bg: 'teal.500' }}
            >
              Войти
            </Button>
          </VStack>
        </form>
      </Box>
    </Box>
  );
};

export default observer(Login);
