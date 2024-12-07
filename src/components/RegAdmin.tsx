// /* eslint-disable react-refresh/only-export-components */
// import { Box, Button, Input, VStack, Text } from '@chakra-ui/react'
// import { Field } from './ui/field';
// import {SubmitHandler, useForm} from 'react-hook-form' 
// import {useContext, useState } from 'react';
// import { observer } from 'mobx-react-lite'
// import { Context } from '../main'
// import { CreateAdmin } from '@/models/CreateAdmin';
// import { useNavigate } from 'react-router-dom';
// import { PasswordInput } from './ui/password-input';
// import NavBar from './NavBar';

// const style = {
//     display: 'flex',
//     justifyContent: 'center'
// }



// const RegAdmin = () => {
//     const [showError, setShowError] = useState(false)
//     const {store} = useContext(Context)
//     const navigate = useNavigate()
//     const {
//         register,
//         handleSubmit,
//       } = useForm<CreateAdmin>()
    
//       const submit: SubmitHandler<CreateAdmin> = async (data) => {
//             const response = await store.registrationAdmin(data)
//             if (response.status == 200) {
//                 navigate('/login')
//             } else {
//                 setShowError(true)
//             }
//       }
//   return (
//     <Box>
//         <NavBar/>
//         <form onSubmit={handleSubmit(submit)} style={style}>
//             <VStack gap="2" w="45%">
//             <Field label='Имя'>
//                 <Input {...register('username', {required: true})}/>
//             </Field>
//             <Field label='Пароль'>
//                 <PasswordInput {...register('password', {required: true})}/>
//             </Field>
//             <Field label='Секретный ключ'>
//             <PasswordInput {...register('auth_key', {required: true})}/>
//             { showError && <Text fontSize='12px' color='tomato'> Неправильный ключ</Text>} 
//             </Field>
//             <Button type="submit">Зарегистрироваться</Button>
//             </VStack>
//         </form>
//     </Box>
//   )
// }

// export default observer(RegAdmin)

/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack, Text, Heading } from '@chakra-ui/react';
import { Field } from './ui/field';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useContext, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Context } from '../main';
import { CreateAdmin } from '@/models/CreateAdmin';
import { useNavigate } from 'react-router-dom';
import { PasswordInput } from './ui/password-input';
import NavBar from './NavBar';

const RegAdmin = () => {
  const [showError, setShowError] = useState(false);
  const { store } = useContext(Context);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
  } = useForm<CreateAdmin>();

  const submit: SubmitHandler<CreateAdmin> = async (data) => {
    const response = await store.registrationAdmin(data);
    if (response.status === 200) {
      navigate('/login');
    } else {
      setShowError(true);
    }
  };

  return (
    <Box bg='gray.50' minH='100vh'>
      <NavBar />
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        p={{ base: 4, md: 8 }}
        h="full"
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
              Регистрация администратора
            </Heading>

            <Field color='black' label='Имя'>
              <Input
                {...register('username', { required: true })}
                placeholder="Введите имя пользователя"
                size="lg"
                bg='gray.100'
                color='black'
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </Field>

            <Field color='black' label='Пароль'>
              <PasswordInput
                {...register('password', { required: true })}
                placeholder="Введите пароль"
                size="lg"
                bg='gray.100'
                color='black'
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </Field>

            <Field color='black' label='Секретный ключ'>
              <PasswordInput
                {...register('auth_key', { required: true })}
                placeholder="Введите секретный ключ"
                size="lg"
                bg='gray.100'
                color='black'
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
              {showError && (
                <Text fontSize="sm" color="tomato" textAlign="center">
                  Неправильный ключ
                </Text>
              )}
            </Field>

            <Button
              type="submit"
              colorPalette="black"
              size="lg"
              w="full"
              _hover={{ bg: 'teal.500' }}
            >
              Зарегистрироваться
            </Button>
          </VStack>
        </form>
      </Box>
    </Box>
  );
};

export default observer(RegAdmin);
